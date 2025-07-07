import * as dotenv from 'dotenv';
dotenv.config();
import * as apiResponse from '../helpers/apiResponse.js';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { logger } from '../helpers/logger.js';
import { CustomerModel } from '../models/Customer.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const idVerifier = () => {
	return async (req, res, next) => {
		const { documentFront, documentBack } = req.body;
		const { id } = req.params;
		if (documentFront || documentBack) {
			let documentFrontBase64Image, documentBackBase64Image;
			const s3 = new S3Client({
				credentials: {
					accessKeyId: process.env.AWS_ACCESS_KEY,
					secretAccessKey: process.env.AWS_SECRET_KEY
				},
				region: process.env.AWS_REGION,
				ACL: 'public-read'
			});
			if (documentFront) {
				const documentFrontFromS3 = await s3.send(
					new GetObjectCommand({
						Bucket: process.env.AWS_S3_BUCKET,
						Key: documentFront
					})
				);
				const documentFrontChunks = [];
				for await (let chunk of documentFrontFromS3.Body) {
					documentFrontChunks.push(chunk);
				}
				const documentFrontBuffer = Buffer.concat(documentFrontChunks);
				documentFrontBase64Image = documentFrontBuffer.toString('base64');
			}
			if (documentBack) {
				const documentBackFromS3 = await s3.send(
					new GetObjectCommand({
						Bucket: process.env.AWS_S3_BUCKET,
						Key: documentBack
					})
				);
				const documentBackChunks = [];
				for await (let chunk of documentBackFromS3.Body) {
					documentBackChunks.push(chunk);
				}
				const documentBackBuffer = Buffer.concat(documentBackChunks);
				documentBackBase64Image = documentBackBuffer.toString('base64');
			}

			const options = {
				method: 'POST',
				headers: {
					'accept': 'application/json',
					'content-type': 'application/json',
					'X-API-KEY': process.env.ID_ANALYZER_API_KEY
				},
				body: JSON.stringify({ document: documentFrontBase64Image, saveFile: false, documentBack: documentBackBase64Image })
			};

			fetch('https://api2.idanalyzer.com/quickscan', options)
				.then((response) => response.json())
				.then(async (response) => {
					const data = response.data;
					if (!response?.success) {
						logger.error(response);
						return apiResponse.ErrorResponse(res, 'Something went wrong while uploading your document. Please wait a moment and try again.');
					}
					if (!data || !data?.age || !data?.daysToExpiry || !data?.documentNumber[0]?.value || !data?.dob[0]?.value) {
						return apiResponse.ErrorResponse(res, 'Invalid document: Document is missing or corrupted.');
					}

					if (data?.age[0]?.value <= 21) {
						return apiResponse.ErrorResponse(res, 'Age must be more than or equal 21.');
					}
					if (data?.daysToExpiry[0]?.value <= 0) {
						return apiResponse.ErrorResponse(res, 'Expiry date is over.');
					}
					const userId = req?.user?.performingRole === 'customer' ? new ObjectId(req?.user?.id) : new ObjectId(id);
					const customer = await CustomerModel.countDocuments({ verifiedDocumentNumber: data?.documentNumber[0]?.value, customer: { $ne: userId } });

					// if (customer) {
					// 	return apiResponse.ErrorResponse(res, 'This document has already used.');
					// }
					const documentTypeMap = {
						P: 'Passport',
						D: "Driver's License",
						I: 'Identity Card',
						V: 'Visa',
						R: 'Residence Card',
						B: 'Business Registration',
						O: 'Other'
					};
					req.dob = data?.dob[0]?.value;
					req.governmentIssuedId = data;
					const typeSymbol = data?.documentType?.[0]?.value;
					const mappedType = documentTypeMap[typeSymbol] || 'Unknown';

					req.documentType = mappedType;
					next();
				})
				.catch((err) => {
					logger.error(err);
					return apiResponse.ErrorResponse(res, err);
				});
		} else {
			const userId = req?.user?.performingRole === 'customer' ? new ObjectId(req?.user?.id) : new ObjectId(id);
			const customer = await CustomerModel.countDocuments({ customer: userId }).select({ documentFront: 1, documentBack: 1 });
			if (customer) {
				next();
				return;
			}
			return apiResponse.ErrorResponse(res, 'Document is not uploaded.');
		}
	};
};
