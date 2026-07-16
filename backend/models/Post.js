import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Post title is required'],
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: [true, 'Post content is required']
    },
    summary: {
        type: String,
        trim: true
    },
    coverImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643'
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
    },
    views: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Post = mongoose.models.Post || mongoose.model('Post', postSchema);
export default Post;