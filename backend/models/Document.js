import mongoose from 'mongoose';

const documentSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: true
    },
    path: {
        type: String,
        required: false
    },
    fileType: {
        type: String,
        required: false
    },
    content: {
        type: String,
        required: false
    },
    category: {
        type: String,
        enum: ['uploaded', 'ai-generated'],
        default: 'uploaded'
    }
}, {
    timestamps: true
});

const Document = mongoose.model('Document', documentSchema);
export default Document;
