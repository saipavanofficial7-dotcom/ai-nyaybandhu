import asyncHandler from 'express-async-handler';
import Document from '../models/Document.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { performExtraction } from '../services/extractionService.js';
import { analyzeExtractedContent } from '../services/aiService.js';

// Helper to ensure directory exists
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

// Set up storage engine
const storage = multer.diskStorage({
    destination(req, file, cb) {
        const uploadPath = 'uploads/';
        ensureDir(uploadPath);
        cb(null, uploadPath);
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`
        );
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit per file
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
}).array('documents', 5); // Allow up to 5 documents

function checkFileType(file, cb) {
    const filetypes = /pdf|doc|docx|txt|jpg|jpeg|png|mp4/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    // Some systems don't have perfect mime types for all files, so ext check is often enough for security when combined with sanitization
    if (extname) {
        return cb(null, true);
    } else {
        cb('Error: Supported files only (PDF, DOC, DOCX, TXT, JPG, PNG, MP4)!');
    }
}

// @desc    Upload multiple documents
// @route   POST /api/documents/upload
// @access  Private
const uploadDocument = asyncHandler(async (req, res) => {
    upload(req, res, async function (err) {
        if (err instanceof multer.MulterError) {
            res.status(400);
            return res.json({ message: err.message });
        } else if (err) {
            res.status(400);
            return res.json({ message: err });
        }

        if (!req.files || req.files.length === 0) {
            res.status(400);
            throw new Error('No files uploaded');
        }

        const documents = await Promise.all(req.files.map(file =>
            Document.create({
                user: req.user._id,
                title: file.originalname,
                path: file.path,
                fileType: path.extname(file.originalname).toLowerCase()
            })
        ));

        res.status(201).json(documents);
    });
});

// @desc    Extract information from uploaded files
// @route   POST /api/documents/extract
// @access  Private
const extractInformation = asyncHandler(async (req, res) => {
    upload(req, res, async function (err) {
        if (err instanceof multer.MulterError) {
            res.status(400);
            return res.json({ message: err.message });
        } else if (err) {
            res.status(400);
            return res.json({ message: err });
        }

        if (!req.files || req.files.length === 0) {
            res.status(400);
            throw new Error('No files provided for extraction');
        }

        const { userTypedText } = req.body;

        try {
            // 1. Perform extraction from all files
            const extractions = await performExtraction(req.files);

            // 2. Analyze combined content with AI
            const analysis = await analyzeExtractedContent(extractions, userTypedText);

            // 3. (Optional) Save documents to DB since they are already uploaded
            await Promise.all(req.files.map(file =>
                Document.create({
                    user: req.user._id,
                    title: file.originalname,
                    path: file.path,
                    fileType: path.extname(file.originalname).toLowerCase()
                })
            ));

            res.json(analysis);
        } catch (error) {
            console.error('Extraction/Analysis Error:', error);
            res.status(500);
            throw new Error('Failed to extract information from files: ' + error.message);
        }
    });
});

// @desc    Save AI-generated document
// @route   POST /api/documents/save
// @access  Private
const saveGeneratedDocument = asyncHandler(async (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        res.status(400);
        throw new Error('Title and content are required');
    }

    const document = await Document.create({
        user: req.user._id,
        title,
        content,
        category: 'ai-generated'
    });

    res.status(201).json(document);
});

export { uploadDocument, getUserDocuments, extractInformation, saveGeneratedDocument };
