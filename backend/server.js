import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
// 1. Import post routing pipeline
import postRoutes from './routes/postRoutes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
// 2. Register post routing engine
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
    res.send('MERN Blog System Backend API is running smoothly.');
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('🔌 Success: Connected cleanly to MongoDB Database.');
        app.listen(PORT, () => {
            console.log(`🚀 Server actively listening on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ Database connection error occurred:', error.message);
    });