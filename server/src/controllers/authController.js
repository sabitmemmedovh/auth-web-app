import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

// cookie helper
const sendToken = (res, user) => {
    const token = generateToken(user._id);
    const secure = process.env.COOKIE_SECURE === "true"; 
    const sameSite = process.env.NODE_ENV === "production" ? "none" : "lax";

    res.cookie("token", token, {
        httpOnly: true,
        secure,
        sameSite,
        maxAge: 3600000,
    });

    res.json({ user: { id: user._id, username: user.username, email: user.email } });
};

export const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400); throw new Error("All fields required");
    }
    const exists = await User.findOne({ email });
    if (exists) { res.status(400); throw new Error("Email in use"); }
    const user = await User.create({ username, email, password });
    sendToken(res, user);
});

export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) { res.status(400); throw new Error("All fields required"); }
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
        res.status(401); throw new Error("Invalid credentials");
    }
    sendToken(res, user);
});

export const logout = asyncHandler(async (req, res) => {
    res.cookie("token", "", { httpOnly: true, secure: process.env.COOKIE_SECURE === "true", sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", expires: new Date(0) });
    res.json({ message: "Logged out" });
});

export const me = asyncHandler(async (req, res) => {
    if (!req.user) { res.status(401); throw new Error("Not authenticated"); }
    const user = await User.findById(req.user.id);
    res.json({ user: { id: user._id, username: user.username, email: user.email } });
});
