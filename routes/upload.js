import express from 'express';
import multer from 'multer';
import { uploadFile, uploadPhoto } from '../controllers/UploadController.js';
const uploadRouter = express.Router();
const upload = multer({ dest: 'uploads/' });

uploadRouter.post('/upload-photo', upload.single('file'), uploadPhoto);
uploadRouter.post('/upload-file', upload.single('file'), uploadFile);

export { uploadRouter };
