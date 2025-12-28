const jwt=require("jsonwebtoken")
const client = require("../Models/Client")
const env = require('dotenv');
env.config();

const isAuth = async (req, res, next) => {
    try {
        // Prefer standard Authorization header (Bearer <token>), but accept legacy shapes too
        const headerToken = req.headers.authorization || '';
        const tokenHeader = req.headers.token || '';
        const bodyToken = req.body?.headers?.authorization || '';
        const rawToken = headerToken.replace(/^Bearer\s+/i, '') || tokenHeader || bodyToken;

        if (!rawToken) {
            return res.status(401).json({ success: false, error: 'not authorized' });
        }

        const decoded = jwt.verify(rawToken, process.env.SECRET_KEY);
        const foundClient = await client.findOne({ _id: decoded._id });
        if (!foundClient) {
            return res.status(401).json({ success: false, error: 'not authorized' });
        }

        req.client = foundClient;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: 'not authorized' });
    }
};

module.exports = isAuth;