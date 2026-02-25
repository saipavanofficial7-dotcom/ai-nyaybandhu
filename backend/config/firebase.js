import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { readFile } from 'fs/promises';

dotenv.config();

let serviceAccount;

try {
    const serviceAccountPath = new URL('./serviceAccountKey.json', import.meta.url);
    const fileContent = await readFile(serviceAccountPath, 'utf-8');
    serviceAccount = JSON.parse(fileContent);
} catch (error) {
    console.warn("Warning: serviceAccountKey.json not found in config directory. Firebase Admin will not work correctly until this file is added.");
}

if (serviceAccount) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log("Firebase Admin Initialized");
}

export default admin;
