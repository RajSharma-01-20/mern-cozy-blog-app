import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
    let token;

    // Check if token exists in the Authorization header (Bearer <token>)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token signatures
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch the user configuration from database and attach it to the request object
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token validation failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, token missing' });
    }
};