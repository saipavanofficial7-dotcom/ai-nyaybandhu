import express from 'express';
import {
    uploadDocument,
    getUserDocuments,
    extractInformation,
    saveGeneratedDocument
} from '../controllers/documentController.js';
import { protectFirebase as protect } from '../middleware/firebaseAuthMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getUserDocuments);
router.route('/upload').post(protect, uploadDocument);
router.route('/save').post(protect, saveGeneratedDocument);
router.route('/extract').post(protect, extractInformation);

export default router;
