import mongoose from 'mongoose';

const queryHistorySchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    query: {
        type: String,
        required: true
    },
    response: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const QueryHistory = mongoose.model('QueryHistory', queryHistorySchema);
export default QueryHistory;
