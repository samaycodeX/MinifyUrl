import { nanoid } from "nanoid";
import { Url } from "../models/url.model.js";

export const createShortUrl = async (req, res) => {
    try {
        const { longUrl } = req.body;

        if (!longUrl) {
            return res.status(400).json({
                message: "Long URL is required",
                success: false
            });
        }

        let shortUrl;
        let exists = true;

        while (exists) {
            shortUrl = nanoid(6);
            exists = await Url.findOne({ shortUrl });
        }

        await Url.create({
            longUrl,
            shortUrl,
            user: req.id || null,
        });

        return res.status(201).json({
            message: "Short URL created successfully.",
            success: true,
            shortUrl: `${process.env.APP_URL}/s/${shortUrl}`
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};
export const getAllUrls = async (req, res) => {
    try {
        const userId = req.id;

        // 🔥 FIX HERE
        const urls = await Url.find({ user: userId });

        return res.status(200).json({
            message: "URLs retrieved successfully.",
            urls,
            success: true
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};


export const redirectToLongUrl = async (req, res) => {
    try {
        const { id } = req.params;
        const urlData = await Url.findOne({ shortUrl: id });

        if (!urlData) {
            return res.status(404).json({ message: "Short URL not found", success: false });
        }
        return res.redirect(urlData.longUrl);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error", success: false });
    }
}

export const deleteUrl = async (req, res) => {
    try {
        const { id } = req.params;
        const urlData = await Url.findOneAndDelete({ shortUrl: id });

        if (!urlData) {
            return res.status(404).json({ message: "Short URL not found", success: false });
        }
        return res.status(200).json({
            message: "Short URL deleted successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error", success: false });
    }
}