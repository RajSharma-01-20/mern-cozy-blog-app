import express from 'express';
import Post from '../models/Post.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper Function: Generate a clean URL slug from a title string
const createSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '') // Remove invalid characters
        .replace(/\s+/g, '-')       // Replace spaces with hyphens
        .replace(/-+/g, '-');       // Collapse duplicate hyphens
};

// 🌐 1. PUBLIC: Get all published posts (For your readers)
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find({ status: 'published' })
            .populate('author', 'name email')
            .sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 🌐 2. PUBLIC: Fetch a single post by its URL slug
router.get('/slug/:slug', async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'name email');
        if (!post) {
            return res.status(404).json({ message: 'Blog post not found' });
        }
        
        // Increment view count dynamically on click
        post.views += 1;
        await post.save();
        
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 🔒 3. ADMIN ONLY: Get all posts (Both drafts and published articles)
router.get('/admin/all', protect, async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'name email').sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 🔒 4. ADMIN ONLY: Create a new blog post
router.post('/', protect, async (req, res) => {
    const { title, content, summary, coverImage, status } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ message: 'Title and content fields are required' });
    }

    try {
        const generatedSlug = createSlug(title);
        
        // Double-check slug uniqueness
        const slugExists = await Post.findOne({ slug: generatedSlug });
        const finalSlug = slugExists ? `${generatedSlug}-${Date.now()}` : generatedSlug;

        const newPost = await Post.create({
            title,
            slug: finalSlug,
            content,
            summary,
            coverImage,
            status,
            author: req.user._id // Extracted directly from our verified JWT token middleware
        });

        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 🔒 5. ADMIN ONLY: Update an existing post
router.put('/:id', protect, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Target post matching ID not found' });
        }

        const { title, content, summary, coverImage, status } = req.body;
        
        if (title) {
            post.title = title;
            post.slug = createSlug(title);
        }
        if (content) post.content = content;
        if (summary) post.summary = summary;
        if (coverImage) post.coverImage = coverImage;
        if (status) post.status = status;

        const updatedPost = await post.save();
        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 🔒 6. ADMIN ONLY: Remove a blog post completely
router.delete('/:id', protect, async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        if (!deletedPost) {
            return res.status(404).json({ message: 'Target post matching ID not found' });
        }
        res.status(200).json({ message: 'Post successfully deleted from records' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;