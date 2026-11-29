const User = require('../model/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const hashOtp = (otp) => crypto.createHash('sha256').update(otp).digest('hex');

// Register a new user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const otp = crypto.randomInt(100000, 1000000).toString();

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            verificationToken: hashOtp(otp),
            verificationTokenExpire: Date.now() + 10 * 60 * 1000, // 10 minutes
        });

        if (user) {
            const message = `Welcome to ShopNest, ${name}! Your OTP for email verification is: ${otp}. It is valid for 10 minutes.`;
            await sendEmail(email, "Welcome to ShopNest - Email Verification", message);

            res.status(201).json({
                message: "Registered successfully. Please verify your email with the OTP sent.",
                email: user.email,
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.error("registerUser error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Verify email with OTP
const verifyEmail = async (req, res) => {
    const { email, otp } = req.body;
    try {
        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" });
        }

        const user = await User.findOne({
            email,
            verificationToken: hashOtp(String(otp)),
            verificationTokenExpire: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        user.verified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpire = undefined;
        await user.save();

        res.json({ message: "Email verified successfully" });
    } catch (error) {
        console.error("verifyEmail error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            if (!user.verified) {
                return res.status(401).json({ message: "Please verify your email first" });
            }
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        console.error("loginUser error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Get all users
const getUsers = async (req, res) => {
    try {
        const user = await User.find({}).select('-password');
        res.json(user);
    } catch (error) {
        console.error("getUsers error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { registerUser, verifyEmail, loginUser, getUsers };