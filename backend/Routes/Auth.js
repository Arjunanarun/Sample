import express from 'express';
import qs from "qs";
import axios from "axios";
import User from '../models/user.js';
import jwt from 'jsonwebtoken';
const router = express.Router();

router.get('/google', (req, res) => {
    const CLIENT_ID = process.env.CLIENT_ID;
    const SCOPE = process.env.SCOPE;
    const REDIRECT_URL = process.env.REDIRECT_URL;
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URL)}&response_type=code&scope=${encodeURIComponent(SCOPE)}`;
    console.log(url);
    res.redirect(url);
})

router.get('/google/callback', async (req, res) => {
    const CLIENT_ID = process.env.CLIENT_ID;
    const CLIENT_SECRET = process.env.CLIENT_SECRET;
    const REDIRECT_URL = process.env.REDIRECT_URL;

    const { code } = req.query;
    try {
        const gtoken = await axios.post('https://oauth2.googleapis.com/token',
            qs.stringify({
                code,
                client_id: CLIENT_ID,
                client_secret: CLIENT_SECRET,
                redirect_uri: REDIRECT_URL,
                grant_type: "authorization_code"
            }),
            { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );

        const accessToken = gtoken.data.access_token;
        const userInfo = await axios.get("https://www.googleapis.com/oauth2/v1/userinfo?alt=json", {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        const { email, name, id } = userInfo.data;

        let user = await User.findOne({ email });
        if (!user) {
            user = new User({ username: name, email: email });
            await user.save();
        }

        // Issue your own JWT
        const token = jwt.sign({ id: user._id, name: user.username }, "secret", { expiresIn: "1h" });
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 100 * 60
        })
        console.log(token);
        res.redirect('http://localhost:5173/');

    } catch (err) {
        console.error("OAuth error:", err.response?.data || err.message);
        res.status(500).json({ message: "OAuth login failed" });
    }
})


export default router;