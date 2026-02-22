import mongoose from "mongoose";

const QrSchema = new mongoose.Schema({
    longUrl: {
        type: String,
        required: true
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
        required: true,
        unique: true,
        index: true,
    },
}, { timestamps: true });

QrSchema.index(({ expiredAt: 1 }, { expireAfterSeconds: 0 }))

export const Qr = mongoose.model("Qr", QrSchema)