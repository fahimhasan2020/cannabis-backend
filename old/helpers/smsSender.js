import nodemailer from 'nodemailer';
import nunjucks from 'nunjucks';
import * as dotenv from 'dotenv';
dotenv.config();
import { logger } from './logger.js';
import axios from 'axios';

const mailFrom = process.env.MAIL_FROM;

export const smsSend = async (body, subject, toPhoneNumber) => {
	try {
		const options = {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${process.env.TELYNX_API_KEY}`
			},
			body: JSON.stringify({
				from: process.env.TELYNX_FROM_NUMBER,
				messaging_profile_id: process.env.TELYNX_PROFILE_ID,
				to: `+${toPhoneNumber}`,
				text: body,
				subject: subject,
				//   "media_urls": [
				//     "http://example.com"
				//   ],
				webhook_url: 'http://example.com/webhooks',
				webhook_failover_url: 'https://backup.example.com/hooks',
				use_profile_webhooks: true,
				type: 'SMS'
			})
		};
		fetch(`${process.env.TELYNX_API_ENDPOINT}/messages`, options)
			.then((response) => response.json())
			.then(async (response) => {
				const resp = response;

				if (resp?.errors?.length) {
					logger.error('Sending sms error 1', resp.errors);
					return resp.errors;
				}
				return resp;
			})
			.catch((err) => {
				console.log(err);

				logger.error('Sending sms error 2', err);
				return err;
			});
	} catch (error) {
		logger.error('Sending sms error 3', error);
	}
};
