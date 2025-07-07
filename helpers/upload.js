import * as path from 'path';
import fs from 'fs';
// import AWS from '@aws-sdk/client-s3';
import { logger } from '../helpers/logger.js';
import * as Helper from '../helpers/utility.js';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import axios from 'axios';
import multer from 'multer';
// import xlsx from 'xlsx';
import { v4 as uuidv4 } from 'uuid';

async function createFileName(folder, filePath, prefix = '') {
	const rand = Helper.randomString(7);
	const name = `${prefix}${rand}_${Helper.getFileName(filePath)}`;
	return `${folder}/${name}`;
}

async function removeLocalFile(upload) {
	try {
		if (upload.originalPath && fs.existsSync(upload.originalPath)) {
			fs.unlinkSync(upload.originalPath);
		}

		if (upload.filePath && fs.existsSync(upload.filePath)) {
			fs.unlinkSync(upload.filePath);
		}

		if (upload.thumbPath && fs.existsSync(upload.thumbPath)) {
			fs.unlinkSync(upload.thumbPath);
		}

		if (upload.mediumPath && fs.existsSync(upload.mediumPath)) {
			fs.unlinkSync(upload.mediumPath);
		}
	} catch (e) {
		logger.error(e);
		throw e;
	}
}

export async function uploadS3(upload) {
	try {
		const update = {};
		if (upload.type === 'photo') {
			if (upload.filePath && !Helper.isUrl(upload.filePath)) {
				const s3FileUrl = await uploadFileToS3(upload.filePath, {
					fileName: upload?.originalName
				});
				update.filePath = s3FileUrl.url;
				// update.bucketKey = s3FileUrl.bucket;
				update.name = s3FileUrl.key.split('/').pop();
			}
		} else if (upload.type === 'file' && upload.filePath && !Helper.isUrl(upload.filePath)) {
			const s3FileUrl = await uploadFileToS3(upload.filePath, {
				fileName: upload?.originalName
			});
			update.filePath = s3FileUrl.url;
			update.name = s3FileUrl.key.split('/').pop();
		}

		// remove file from local
		await removeLocalFile(upload);
		return { fileName: update.name };
	} catch (e) {
		logger.error(e);
		throw e;
	}
}

export const uploadFileToS3 = async (filePathTemp, options = {}) => {
	try {
		let filePath;
		if (fs.existsSync(filePathTemp)) {
			filePath = filePathTemp;
		} else if (fs.existsSync(path.resolve(filePathTemp))) {
			filePath = path.resolve(filePathTemp);
		} else if (fs.existsSync(path.join(process.env.APP_ROOT_DIR, filePathTemp))) {
			filePath = path.join(process.env.APP_ROOT_DIR, filePathTemp);
		} else {
			throw new Error(`File path ${filePath} does not exist!`);
		}

		let fileName = path.parse(filePath).base;
		const ext = fileName.split('.').pop();
		const currentTimestamp = new Date().getTime();
		fileName = `${currentTimestamp}-${options?.fileName}`;

		const params = {
			Bucket: process.env.AWS_S3_BUCKET,
			Key: fileName,
			Body: fs.createReadStream(filePath),
			ContentType: Helper.getContentType(ext)
		};
		const command = new PutObjectCommand(params);
		try {
			const client = new S3Client({
				credentials: {
					accessKeyId: process.env.AWS_ACCESS_KEY,
					secretAccessKey: process.env.AWS_SECRET_KEY
				},
				region: process.env.AWS_REGION,
				ACL: 'public-read'
			});
			await client.send(command);
			return {
				key: fileName,
				bucket: process.env.AWS_S3_BUCKET,
				url: getUrl(fileName)
			};
		} catch (err) {
			throw err;
		}
	} catch (e) {
		logger.error(e);
		throw e;
	}
};

export const downloadFileFromS3ByKey = async (bucketKey) => {
	// eslint-disable-next-line no-useless-catch
	try {
		const options = {
			Bucket: process.env.AWS_S3_BUCKET,
			Key: bucketKey
		};
		return s3.getObject(options).createReadStream();
	} catch (error) {
		logger.error(error);
		throw error;
	}
};

export const getUrl = (key) => {
	if (process.env.AWS_S3_CLOUDFRONT) {
		return `${process.env.AWS_S3_CLOUDFRONT}/${key}`;
	}
	return `https://${process.env.AWS_S3_BUCKET}.s3.amazonaws.com/${key}`;
};

export const importImageToS3 = async (shopifyImageUrl, key) => {
	try {
		// Fetch the image from Shopify's CDN
		const response = await axios({
			url: shopifyImageUrl,
			method: 'GET',
			responseType: 'arraybuffer'
		});

		// Prepare the S3 upload parameter
		const currentTimestamp = new Date().getTime();
		const fileName = `${currentTimestamp}-${key}`;
		const client = new S3Client({
			credentials: {
				accessKeyId: process.env.AWS_ACCESS_KEY,
				secretAccessKey: process.env.AWS_SECRET_KEY
			},
			region: process.env.AWS_REGION,
			ACL: 'public-read'
		});
		const params = {
			Bucket: process.env.AWS_S3_BUCKET,
			Key: fileName,
			Body: response.data,
			ContentType: response.headers['content-type'] // Preserve original content type
		};

		// Upload the image to S3
		const command = new PutObjectCommand(params);
		await client.send(command);

		return fileName;
	} catch (error) {
		console.error('Error importing image to S3:', error);
		throw error;
	}
};

export const configureMulter = ({
	destination = 'uploads/',
	allowedTypes = [
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
		'application/vnd.ms-excel' // .xls (older Excel format)
	],
	maxSize = 5
}) => {
	// Create directory if it doesn't exist
	if (!fs.existsSync(destination)) {
		fs.mkdirSync(destination, { recursive: true });
	}

	const storage = multer.diskStorage({
		destination: (req, file, cb) => {
			cb(null, destination);
		},
		filename: (req, file, cb) => {
			const ext = path.extname(file.originalname);
			cb(null, `${uuidv4()}${ext}`);
		}
	});

	const fileFilter = (req, file, cb) => {
		const allowedExtensions = ['.xlsx', '.xls'];
		const ext = path.extname(file.originalname).toLowerCase();

		// Check both MIME type and file extension
		if (allowedTypes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
			cb(null, true);
		} else {
			cb(new Error(`Invalid file type. Only Excel files (${allowedExtensions.join(', ')}) are allowed.`), false);
		}
	};

	return multer({
		storage,
		fileFilter,
		limits: { fileSize: maxSize * 1024 * 1024 }
	});
};

export const uploadFile = async ({ file }) => {
	try {
		if (!file) {
			throw new Error('No file provided');
		}

		// Additional validation for Excel files
		const allowedExtensions = ['.xlsx', '.xls'];
		const ext = path.extname(file.originalname).toLowerCase();
		if (!allowedExtensions.includes(ext)) {
			throw new Error('Only Excel files (.xlsx, .xls) are allowed');
		}

		// Create the final file info object
		const fileInfo = {
			originalName: file.originalname,
			originalPath: file.path,
			size: file.size,
			mimetype: file.mimetype,

			name: file.filename,
			filePath: file.path,
			extension: ext,
			url: `/uploads/${file.filename}`
		};

		// After upload:
		const workbook = xlsx.readFile(file.path);
		const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
		const jsonData = xlsx.utils.sheet_to_json(firstSheet);
		// Return success response with file info
		return {
			success: true,
			data: jsonData
		};
	} catch (error) {
		// Clean up if error occurred
		if (file?.path && fs.existsSync(file.path)) {
			fs.unlinkSync(file.path);
		}

		logger.error('Excel file upload error:', error);
		throw error;
	}
};
