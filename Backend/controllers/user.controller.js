import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/dataUri.util.js";
import cloudinary from "../utils/cloudinary.util.js";

export const registerUser = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists", success: false });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ fullname, email, password: hashPassword, profilePhoto: "" });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully", success: true });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message, success: false });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required",
                success: false,
            });
        }

        const foundUser = await User.findOne({ email });
        if (!foundUser) {
            return res.status(404).json({
                message: "User not found",
                success: false,
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            foundUser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid credentials",
                success: false,
            });
        }

        const token = jwt.sign(
            { userId: foundUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const user = {
            _id: foundUser._id,
            fullname: foundUser.fullname,
            email: foundUser.email,
        };

        return res
            .status(200)
            .cookie("token", token, {
                maxAge: 24 * 60 * 60 * 1000,
                httpOnly: true,
                sameSite: "strict",
            })
            .json({
                message: `Welcome back ${user.fullname}`,
                user,
                success: true,
            });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};



export const logoutUser = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const getCurrentUser = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: req.user,
    });
};

export const updateProfile = async (req, res) => {
    try {
        const fullname = req.body?.fullname;
        const profilePhoto = req.files?.profilePhoto?.[0];
        const userId = req.id;

        if (!fullname && !profilePhoto) {
            return res.status(400).json({
                message: "Nothing to update",
                success: false,
            });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false,
            });
        }

        if (fullname) user.fullname = fullname;

        if (profilePhoto) {
            const profilePhotoUri = getDataUri(profilePhoto);
            const cloudResponse = await cloudinary.uploader.upload(
                profilePhotoUri.content
            );
            user.profilePhoto = cloudResponse.secure_url;
        }

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user,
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
