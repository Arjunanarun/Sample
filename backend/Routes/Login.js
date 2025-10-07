import express from 'express';
const router = express.Router();
import User from '../models/user.js';
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import { sendEmail } from '../utils/mail.js';


router.post('/', async (req, res) => {
    try {
        const { username, email, mobilenum, password } = req.body;
        let user;
        if (email) {
            user = await User.findOne({ email: email });
        } else if (mobilenum) {
            user = await User.findOne({ mobile: mobilenum });
        }

        if (!user) {
            return res.status(400).json({ error: 'username not found' });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ error: 'password thappu' });
        }
        const token = jwt.sign({ id: user.id, }, "secret", { expiresIn: '5m' });
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 100 * 60
        })
        return res.status(200).json({ token });

    } catch (err) {
        console.log("login - error", err.message);
    }

})

const Auth = async (req,res,next) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ message: "Mobile num is not logged in" });
        }
        req.user = user;
        next();
    } catch (err) {
        console.log(err.message);
        return res.status(500).json(err.message);
    }
}

router.post('/forgetPassword', Auth, async (req, res) => {
    try {
        const user = req.user;
        const email=user.email;
        console.log("The user who requested forget Password is ", user);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiry = Date.now() + 5 * 60 * 1000;  // 5min
        user.otp = otp;
        user.otp_expiry = expiry;
        await user.save();
        await sendEmail(email, "Your Otp from Velaan Farming for Forget Password", `Your OTP is ${otp}`)
        return res.status(201).json({ message: "Otp sent  successfully" });
    } catch (err) {
        console.log("error from forget password", err.message);
    }
})

router.post('/verifyotp', async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email: email });
        if (!user || user.otp !== otp) {
            return res.status(404).json({ message: "not Valid OTP" });
        }
        if(Date.now() > user.otp_expiry){
            return res.status(404).json({ message: "expired" });
        }
        user.otp = null;
        user.otp_expiry = null;
        user.save();
        res.status(200).json({ message: "OTP verified successfully" });

    } catch (err) {
        console.log("error from verifuotp is ", err.message);
    }
})

export default router;