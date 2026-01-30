'use strict';
import * as dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import * as path from 'path';
import morganMiddleware from './middleware/morgan.js';
import { normalizePort } from './helpers/utility.js';
import * as apiResponse from './helpers/apiResponse.js';
import { logger } from './helpers/logger.js';
import { apiRouter } from './routes/api.js';
import { createServer } from 'node:http';
import { lowercaseEmailMiddleware } from './middleware/jwt.js';
import { loadSecrets } from './secret.js';

dotenv.config(); // Load .env first
import { configureSocket, attachIO } from './socket/index.js';
// Declare `io` at the top level but don't initialize it yet
export let io;

const startServer = async () => {
	try {
		await loadSecrets(); // Load secrets from AWS

		// DB connection
		const MONGODB_URL = process.env.MONGODB_URL;
		const port = normalizePort(process.env.PORT || '8082');

		await mongoose.connect(MONGODB_URL);
		logger.info(`Database connected to: ${MONGODB_URL}`);

		const app = express();
		app.use(express.json({ limit: '250mb' }));

		const configPath = {
			publicPath: path.resolve('./public')
		};

		const server = createServer(app);

		// Configure socket.io
		io = configureSocket(server);

		app.use(morganMiddleware);
		app.use(express.urlencoded({ limit: '250mb', extended: true }));
		app.use(express.static(configPath.publicPath));

		// Define CORS options
		const corsOptions = {
			origin: [
				'http://localhost:*',
				'http://localhost:3000',
				'http://localhost:3002',
				'http://localhost:3001',
				'http://localhost:3005',
				process.env.VENDOR_BASE_URL,
				process.env.ADMIN_BASE_URL
			]
		};

		// Apply CORS middleware to all routes
		app.use(cors(corsOptions));

		// Disable x-powered-by header
		app.disable('x-powered-by');
		app.use(attachIO(io));
		// Route Prefixes
		app.use('/v1/', lowercaseEmailMiddleware, apiRouter);

		// Handle 404 errors
		app.all('*', function (req, res) {
			logger.info(`Page not found`);
			return apiResponse.notFoundResponse(res, 'Page not found');
		});

		server.listen(port, () => {
			logger.info(`Server started on: http://localhost:${port}`);
		});
	} catch (error) {
		logger.error('Error starting the server:', error);
		process.exit(1);
	}
};

// Start the server
startServer();
