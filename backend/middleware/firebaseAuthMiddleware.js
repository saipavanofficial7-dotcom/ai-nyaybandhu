import admin from '../config/firebase.js';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

const protectFirebase = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            if (!admin.apps.length) {
                res.status(500);
                throw new Error('Firebase Admin not initialized. Check server logs.');
            }

            const decodedToken = await admin.auth().verifyIdToken(token);

            // Sync or retrieve user from local DB
            let user = await User.findOne({ email: decodedToken.email });

            if (!user) {
                // Create new user if not exists
                user = await User.create({
                    name: decodedToken.name || 'Firebase User',
                    email: decodedToken.email,
                    password: 'firebase-oauth-placeholder-password' // Dummy password for OAuth users
                });
            }

            req.user = user;
            // Also attach firebase metadata if needed
            req.user.firebaseUid = decodedToken.uid;

            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed: ' + error.message);
        }
    }

    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

export { protectFirebase };
