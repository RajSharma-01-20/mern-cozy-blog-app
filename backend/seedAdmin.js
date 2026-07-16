import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        // Connect to MongoDB using your local .env string
        await mongoose.connect(process.env.MONGO_URI);
        console.log('🔌 Seed Tool: Connected cleanly to MongoDB.');

        // Check if the admin email is already in the system
        const adminExists = await User.findOne({ email: 'admin@blog.com' });
        
        if (adminExists) {
            console.log('💡 Notice: Admin user account already exists in database.');
            process.exit(0);
        }

        // Create the official admin profile
        await User.create({
            name: 'Raj Sharma',
            email: 'admin@blog.com',
            password: 'password123', // This will automatically be encrypted by our User model pre-save hook!
            role: 'admin'
        });

        console.log('🎉 Success! Admin user account seeded into database safely.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding the admin user account:', error.message);
        process.exit(1);
    }
};

seedAdmin();