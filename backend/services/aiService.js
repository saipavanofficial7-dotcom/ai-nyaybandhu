import OpenAI from 'openai';
import fs from 'fs';

const getLanguageName = (code) => {
    const mapping = {
        'en': 'English',
        'hi': 'Hindi',
        'te': 'Telugu',
        'ta': 'Tamil',
        'bn': 'Bengali',
        'mr': 'Marathi',
        'gu': 'Gujarati',
        'pa': 'Punjabi',
        'ml': 'Malayalam',
        'kn': 'Kannada',
        'or': 'Odia',
        'ur': 'Urdu'
    };
    return mapping[code] || 'English';
};

const generateAIResponse = async (query, language = 'en') => {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return `[MOCK] AI response to: "${query}" in ${getLanguageName(language)}`;
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const languageName = getLanguageName(language);

    try {
        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: `You are a legal assistant. Respond ONLY in ${languageName}. Do NOT mix languages. Provide accurate legal information for Indian citizens.` },
                { role: "user", content: query }
            ],
            model: "gpt-4o", // Upgrading to 4o for better multi-language support
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error("OpenAI Error:", error);
        throw new Error("Failed to fetch AI response");
    }
};

const extractTextFromImage = async (filePath) => {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return "[MOCK] Extracted text from image OCR";
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const base64Image = fs.readFileSync(filePath, { encoding: 'base64' });

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "text", text: "OCR this image and extract all readable text accurately. If it's a legal document, capture all relevant details." },
                        {
                            type: "image_url",
                            image_url: {
                                "url": `data:image/jpeg;base64,${base64Image}`,
                            },
                        },
                    ],
                },
            ],
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("OpenAI Vision Error:", error);
        return "Failed to extract text from image";
    }
};

const analyzeExtractedContent = async (extractions, userTypedText = "", language = 'en') => {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return {
            names: ["John Doe", "Jane Smith"],
            dates: ["2023-10-15"],
            locations: ["New Delhi"],
            summary: "Extracted summary of the incident based on files.",
            description: "Generated incident description based on files."
        };
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const languageName = getLanguageName(language);

    const combinedContent = extractions.map(e => `File: ${e.fileName}\nContent: ${e.content}`).join('\n\n');

    const prompt = `
    Analyze the following extracted content from multiple files and any text provided by the user to generate a structured incident report.
    
    User Typed Text: ${userTypedText}
    
    Extracted Content:
    ${combinedContent}
    
    Tasks:
    1. Extract key facts (names of people/entities, important dates, locations, amounts involved).
    2. Provide a concise summary of the incident.
    3. Generate a clean, well-structured incident description suitable for a legal wizard (max 2000 characters).
    4. If there is user typed text, intelligently merge it with file information, avoiding duplication.
    
    Respond STRICTLY in JSON format. All text content (summary, description) MUST be in ${languageName}.
    
    JSON structure:
    {
        "names": [],
        "dates": [],
        "locations": [],
        "amounts": [],
        "summary": "Short summary here",
        "description": "Longer incident description here"
    }
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Analysis Error:", error);
        throw new Error("Failed to analyze extracted content");
    }
};

const generateLegalGuide = async (incidentDescription, language = 'en') => {
    const languageName = getLanguageName(language);

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return {
            type: "Criminal",
            classification: { type: "Criminal", severity: "high", jurisdiction: "Police Station" },
            laws: [{ section: "IPC 323", name: "Voluntarily causing hurt", description: "Punishment for voluntarily causing hurt" }],
            documents: ["Identity Proof", "Medical Report"],
            authority: "Local Police",
            timeline: "7-15 days",
            steps: [{ step: 1, title: "File Complaint", description: "Visit nearest police station", timeframe: "Immediately" }]
        };
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `
    Based on the following incident description, generate a detailed legal guide for the user.
    
    IMPORTANT: Respond ONLY in ${languageName}. Do NOT mix languages.
    
    Incident: ${incidentDescription}
    
    Respond STRICTLY in JSON format following this structure:
    {
        "type": "Criminal/Civil/General",
        "classification": {
            "type": "Case category",
            "severity": "low/medium/high/emergency",
            "jurisdiction": "Relevant court or authority"
        },
        "laws": [
            { "section": "Section number/Act", "name": "Law name", "description": "Brief description" }
        ],
        "documents": ["List of required documents"],
        "authority": "Primary authority to approach",
        "timeline": "Estimated resolution timeframe",
        "steps": [
            { "step": 1, "title": "Step title", "description": "What to do", "timeframe": "When to do it" }
        ]
    }
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Guide Error:", error);
        throw new Error("Failed to generate legal guide");
    }
};

const generateLegalDocument = async (incidentDescription, documentType, language = 'en') => {
    const languageName = getLanguageName(language);

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return `[MOCK] This is a mock ${documentType} for the incident: ${incidentDescription.slice(0, 50)}... in ${languageName}`;
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `
    Draft a formal ${documentType} based on this incident.
    
    STRICT REQUIREMENT: The entire document MUST be written ONLY in ${languageName}. Do NOT mix languages.
    
    Incident: ${incidentDescription}
    
    The document should follow standard Indian legal formatting. Use placeholders like [Name], [Date], [Place] for information not present in the incident description.
    Include a disclaimer at the end: "AI-GENERATED DRAFT - VERIFY WITH A LAWYER". (Translate this disclaimer to ${languageName} as well).
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [{ role: "user", content: prompt }],
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("OpenAI Document Error:", error);
        throw new Error("Failed to generate legal document");
    }
};

/**
 * Transcribe audio using OpenAI Whisper
 */
const transcribeAudio = async (audioPath) => {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return "This is a mock transcription because the OpenAI API key is not configured.";
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    try {
        const transcription = await openai.audio.transcriptions.create({
            file: fs.createReadStream(audioPath),
            model: "whisper-1",
            response_format: "text",
        });

        return transcription;
    } catch (error) {
        console.error("Transcription Error:", error);
        throw new Error("Failed to transcribe audio");
    }
};

/**
 * Translate document while maintaining legal formal register
 */
const translateDocument = async (content, targetLanguage) => {
    const targetLanguageName = getLanguageName(targetLanguage);

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return content + `\n\n[MOCK TRANSLATION TO ${targetLanguageName.toUpperCase()}]`;
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `
    Translate the following legal document into ${targetLanguageName}.
    Respond ONLY in ${targetLanguageName}. Do NOT mix languages.
    Maintain a formal, professional legal tone. Ensure judicial terminology is correctly translated.
    
    Document:
    ${content}
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [{ role: "user", content: prompt }],
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("Translation Error:", error);
        throw new Error("Failed to translate document");
    }
};

export {
    generateAIResponse,
    extractTextFromImage,
    analyzeExtractedContent,
    generateLegalGuide,
    generateLegalDocument,
    transcribeAudio,
    translateDocument
};
