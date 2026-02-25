import express from 'express';
import {
    getAIResponse,
    getLegalGuide,
    getLegalDocument,
    transcribeAudioController,
    translateDocumentController
} from '../controllers/aiController.js';
import { protectFirebase as protect } from '../middleware/firebaseAuthMiddleware.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/query', protect, getAIResponse);
router.post('/generate-guide', getLegalGuide);
router.post('/generate-document', getLegalDocument);
router.post('/transcribe', protect, upload.single('audio'), transcribeAudioController);
router.post('/translate', protect, translateDocumentController);

export default router;
