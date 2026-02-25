# AI NyayBandhu

AI NyayBandhu is an AI-powered legal assistant designed to provide guidance and document generation for legal matters in India.

## Project Structure

```
ai-nyaybandhu/
├── frontend/             # React + Vite frontend
│   ├── src/              # Source code
│   ├── public/           # Static assets
│   └── package.json      # Frontend dependencies and scripts
├── backend/              # Node.js + Express backend
│   ├── controllers/      # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── services/         # AI and business logic
│   ├── config/           # Configuration files
│   └── package.json      # Backend dependencies and scripts
├── README.md             # This file
└── .gitignore            # Git ignore rules
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or via Atlas)
- OpenAI API Key

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on the provided configuration.
4. Start the server:
   ```bash
   node index.js
   ```

## Key Features
- **Legal Guidance Wizard**: AI-powered step-by-step guidance for legal incidents.
- **Document Generator**: Generate legal documents like FIR drafts and Legal Notices using AI.
- **Multi-language Support**: Support for English, Hindi, and other Indian languages.
- **Aadhaar Integration**: Simulated secure verification.
