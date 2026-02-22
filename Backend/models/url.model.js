import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    longUrl: {
        type: String,
        required: true
    },
    shortUrl: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    expiredAt: {
        type: Date,
        required: true,
        default: () => Date.now() + 24 * 60 * 60 * 1000
    },
    qrCode: {
        type: String,
    },
}, { timestamps: true });

urlSchema.index({ expiredAt: 1 }, { expireAfterSeconds: 0 });

export const Url = mongoose.model('Url', urlSchema);       