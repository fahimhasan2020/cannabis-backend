import nodemailer from 'nodemailer';
import nunjucks from 'nunjucks';
import * as dotenv from 'dotenv';
dotenv.config();
import { logger } from '../helpers/logger.js';

const mailFrom = process.env.MAIL_FROM;

export const send = async (template, emails, options) => {
	try {
		const transport = nodemailer.createTransport({
			service: process.env.MAIL_DRIVER,
			host: process.env.MAIL_HOST,
			port: process.env.MAIL_PORT,
			secure: true,
			auth: {
				user: process.env.MAIL_USERNAME,
				pass: process.env.MAIL_PASSWORD
			}
		});
		const newOptions = Object.assign(options, {
			appConfig: {
				siteName: process.env.WEBSITE_NAME,
				supportEmail: process.env.SUPPORT_EMAIL
			}
		});
		nunjucks.configure('emails', { autoescape: true });
		const output = nunjucks.render(template, newOptions);
		const resp = await transport.sendMail({
			to: emails,
			from: options.from || mailFrom,
			subject: options.subject,
			html: output
		});
	} catch (error) {
		console.log(error);

		logger.error('Sending email error', error);
	}
};
