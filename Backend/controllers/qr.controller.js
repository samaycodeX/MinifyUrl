import QRCode from "qrcode";
import { Qr } from "../models/qr.model.js";

export const generateQrCode = async (req, res) => {
    try {
        const { longUrl } = req.body;

        if (!longUrl) {
            return res.status(400).json({
                message: "Long URL is required",
                success: false,
            });
        }

        const qrCode = await QRCode.toDataURL(longUrl);

        const newQr = await Qr.create({
            longUrl,
            user: req.id || null,
            qrCode,
        });

        return res.status(201).json({
            message: "QR Code generated successfully.",
            success: true,
            qrCode: newQr.qrCode,
            id: newQr._id,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

export const getAllQRs = async (req, res) => {
    try {
        const userId = req.id

        const qrs = await Qr.find({ user: userId })

        return res.status(200).json({
            message: "QRs retrieved successfully.",
            qrs,
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const deleteQR = async (req, res) => {
    try {
        const { id } = req.params;

        const qr = await Qr.findByIdAndDelete(id);

        if (!qr) {
            return res.status(404).json({
                message: "QR not found",
                success: false,
            });
        }

        return res.status(200).json({
            message: "QR deleted successfully.",
            success: true,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};