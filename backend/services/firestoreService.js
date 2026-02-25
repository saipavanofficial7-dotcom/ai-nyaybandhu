import admin from '../config/firebase.js';

const db = admin.firestore();

// Example: Add a document to a collection
const addDocument = async (collection, data) => {
    try {
        const docRef = await db.collection(collection).add(data);
        return docRef.id;
    } catch (error) {
        console.error('Error adding document: ', error);
        throw new Error('Firestore Error');
    }
};

// Example: Get all documents from a collection
const getDocuments = async (collection) => {
    try {
        const snapshot = await db.collection(collection).get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error getting documents: ', error);
        throw new Error('Firestore Error');
    }
};

export { addDocument, getDocuments };
