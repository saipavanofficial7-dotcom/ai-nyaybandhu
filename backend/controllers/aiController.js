import {
    generateAIResponse,
    generateLegalGuide,
    generateLegalDocument,
    transcribeAudio,
    translateDocument
} from '../services/aiService.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const upload = multer({ dest: 'uploads/' });

// @desc    Get AI response
// @route   POST /api/ai/query
// @access  Private
const getAIResponse = asyncHandler(async (req, res) => {
    const { query, language } = req.body;

    if (!query) {
        res.status(400);
        throw new Error('Query is required');
    }

    const response = await generateAIResponse(query, language);

    const history = await QueryHistory.create({
        user: req.user._id,
        query,
        response
    });

    res.json({ response, _id: history._id });
});

// @desc    Generate Legal Guide
// @route   POST /api/ai/generate-guide
// @access  Private
const getLegalGuide = asyncHandler(async (req, res) => {
    const { incidentDescription, language } = req.body;

    if (!incidentDescription) {
        res.status(400);
        throw new Error('Incident description is required');
    }

    const guide = await generateLegalGuide(incidentDescription, language);
    res.json(guide);
});

// @desc    Generate Legal Document
// @route   POST /api/ai/generate-document
// @access  Private
const getLegalDocument = asyncHandler(async (req, res) => {
    const { incidentDescription, documentType, language } = req.body;

    if (!incidentDescription || !documentType) {
        res.status(400);
        throw new Error('Incident description and document type are required');
    }

    const document = await generateLegalDocument(incidentDescription, documentType, language);
    res.json({ document });
});

// @desc    Transcribe audio (Voice-to-text)
// @route   POST /api/ai/transcribe
// @access  Private
const transcribeAudioController = asyncHandler(async (req, res) => {
    if (!req.file) {
        res.status(400);
        throw new Error('Audio file is required');
    }

    try {
        const text = await transcribeAudio(req.file.path);

        // Cleanup file after transcription
        fs.unlinkSync(req.file.path);

        res.json({ text });
    } catch (error) {
        // Cleanup on error
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        throw error;
    }
});

// @desc    Translate document
// @route   POST /api/ai/translate
// @access  Private
const translateDocumentController = asyncHandler(async (req, res) => {
    const { content, targetLanguage } = req.body;

    if (!content || !targetLanguage) {
        res.status(400);
        throw new Error('Content and target language are required');
    }

    const translatedContent = await translateDocument(content, targetLanguage);
    res.json({ translatedContent });
});

export {
    getAIResponse,
    getLegalGuide,
    getLegalDocument,
    transcribeAudioController,
    translateDocumentController
};
