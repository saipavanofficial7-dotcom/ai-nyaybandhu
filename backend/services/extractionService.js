import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');
import mammoth from 'mammoth';
import ffmpeg from 'fluent-ffmpeg';
import { extractTextFromImage } from './aiService.js';

/**
 * Extract text from a PDF file
 */
export const extractTextFromPDF = async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);
    try {
        const data = await pdf(dataBuffer);
        return data.text;
    } catch (error) {
        console.error('Error extracting PDF text:', error);
        return '';
    }
};

/**
 * Extract text from a DOCX file
 */
export const extractTextFromDOCX = async (filePath) => {
    try {
        const result = await mammoth.extractRawText({ path: filePath });
        return result.value;
    } catch (error) {
        console.error('Error extracting DOCX text:', error);
        return '';
    }
};

/**
 * Extract text from a TXT file
 */
export const extractTextFromTXT = async (filePath) => {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        console.error('Error reading TXT file:', error);
        return '';
    }
};

/**
 * Extract metadata or transcript info from a video
 */
export const extractMetadataFromVideo = async (filePath) => {
    return new Promise((resolve, reject) => {
        ffmpeg.ffprobe(filePath, (err, metadata) => {
            if (err) {
                console.error('Error probing video:', err);
                resolve('Video file detected (metadata extraction failed)');
            } else {
                const duration = metadata.format.duration;
                const size = metadata.format.size;
                resolve(`Video file: Duration ${Math.round(duration)}s, Size ${Math.round(size / 1024 / 1024)}MB`);
            }
        });
    });
};

/**
 * Main extraction orchestrator
 */
export const performExtraction = async (files) => {
    const extractions = [];

    for (const file of files) {
        const filePath = file.path;
        const ext = path.extname(file.originalname).toLowerCase();
        let content = '';

        if (ext === '.pdf') {
            content = await extractTextFromPDF(filePath);
        } else if (ext === '.docx' || ext === '.doc') {
            content = await extractTextFromDOCX(filePath);
        } else if (ext === '.txt') {
            content = await extractTextFromTXT(filePath);
        } else if (['.jpg', '.jpeg', '.png'].includes(ext)) {
            content = await extractTextFromImage(filePath);
        } else if (ext === '.mp4') {
            content = await extractMetadataFromVideo(filePath);
        }

        if (content) {
            extractions.push({
                fileName: file.originalname,
                fileType: ext,
                content
            });
        }
    }

    return extractions;
};
