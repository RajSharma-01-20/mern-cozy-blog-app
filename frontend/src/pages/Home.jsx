import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Heart, Compass, Feather } from 'lucide-react';
import axios from 'axios';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPublicPosts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/posts');
                setPosts(response.data);
            } catch (err) {
                setError('The winds are quiet. Unable to fetch articles right now.');
            } finally {
                setLoading(false);
            }
        };
        fetchPublicPosts();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
    };

    const cardVariants = {
        hidden: { y: 25, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 80, damping: 14 }
        }
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            // 🌅 Soft Ghibli sky sky-blue to warm sunshine-cream gradient
            background: 'linear-gradient(to bottom, #bae6fd 0%, #fef08a 40%, #fafaf9 100%)', 
            color: '#451a03', 
            fontFamily: '"Comic Sans MS", "Chalkboard SE", "Open Sans", sans-serif', 
            overflowX: 'hidden',
            paddingBottom: '5rem'
        }}>
            
            {/* ☁️ Cozy Header Section */}
            <header style={{ 
                position: 'relative',
                padding: '5rem 2rem 4rem 2rem', 
                textAlign: 'center' 
            }}>
                {/* Hand-drawn style Admin link */}
                <div style={{ position: 'absolute', top: '1.5rem', right: '2rem' }}>
                    <Link to="/admin/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: '#b45309', background: '#fff', border: '3px solid #451a03', padding: '0.5rem 1.2rem', borderRadius: '25px', textDecoration: 'none', fontWeight: 700, boxShadow: '4px 4px 0px #451a03', transition: 'all 0.1s' }}>
                        <Compass size={16} /> Secret Entry
                    </Link>
                </div>

                {/* Floating, cute icon element */}
                <motion.div 
                    animate={{ y: [0, -12, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: '#fef9c3', border: '4px solid #451a03', color: '#d97706', marginBottom: '1rem', boxShadow: '4px 4px 0px #451a03' }}
                >
                    <Feather size={32} />
                </motion.div>

                {/* Chunky Cartoonish Title */}
                <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '3.25rem', fontWeight: 900, textShadow: '2px 2px 0px #fff, 4px 4px 0px rgba(69,26,3,0.15)', color: '#451a03', letterSpacing: '-0.02em' }}>
                    The Cozy Notebook
                </h1>
                <p style={{ margin: '0 auto', maxWidth: '500px', color: '#78350f', fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5 }}>
                    Spilling thoughts on code, magic, and everything in between ✨
                </p>
            </header>

            {/* 🌾 Main Blog Content */}
            <main style={{ maxWidth: '1050px', margin: '0 auto', padding: '1rem 1.5rem' }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
                    <Sparkles size={20} style={{ color: '#d97706' }} />
                    <h2 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800 }}>Recent Stories</h2>
                    <div style={{ flexGrow: 1, height: '4px', background: '#451a03', borderRadius: '2px', marginLeft: '1rem' }} />
                </div>

                <AnimatePresence>
                    {loading ? (
                        <div style={{ padding: '6rem', textAlign: 'center', color: '#78350f', fontSize: '1.2rem', fontWeight: 700 }}>
                            🌸 Gathering leaves and notes...
                        </div>
                    ) : error ? (
                        <div style={{ padding: '4rem', textAlign: 'center', color: '#dc2626', fontWeight: 700 }}>{error}</div>
                    ) : posts.length === 0 ? (
                        <div style={{ padding: '5rem', textAlign: 'center', color: '#78350f', background: '#fff', borderRadius: '24px', border: '4px dashed #451a03', boxShadow: '6px 6px 0px #451a03' }}>
                            The journal pages are currently blank. Write something magical!
                        </div>
                    ) : (
                        /* Staggered Comic/Ghibli Card Grid */
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '2.5rem' }}
                        >
                            {posts.map((post) => (
                                <motion.article 
                                    key={post._id}
                                    variants={cardVariants}
                                    whileHover={{ 
                                        y: -6,
                                        scale: 1.01,
                                        boxShadow: '10px 10px 0px #451a03'
                                    }}
                                    style={{ 
                                        background: '#ffffff', 
                                        borderRadius: '24px', 
                                        border: '4px solid #451a03', 
                                        overflow: 'hidden', 
                                        display: 'flex', 
                                        flexDirection: 'column',
                                        boxShadow: '6px 6px 0px #451a03',
                                        transition: 'box-shadow 0.15s ease'
                                    }}
                                >
                                    {/* Thumbnail Frame */}
                                    <div style={{ height: '200px', overflow: 'hidden', borderBottom: '4px solid #451a03', background: '#fef08a' }}>
                                        <img 
                                            src={post.coverImage} 
                                            alt={post.title} 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                        />
                                    </div>

                                    {/* Card Details */}
                                    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                        <h3 style={{ margin: '0 0 0.75rem 0', color: '#451a03', fontSize: '1.35rem', fontWeight: 900, lineHeight: 1.3 }}>
                                            {post.title}
                                        </h3>
                                        <p style={{ margin: '0 0 1.5rem 0', color: '#78350f', fontSize: '0.95rem', lineHeight: 1.6, fontWeight: 500, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {post.summary || 'Open up this story to read the full magical breakdown details!'}
                                        </p>
                                        
                                        {/* Ghibli-styled Footer Meta Info */}
                                        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '2px dashed #fed7aa', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: 700, color: '#b45309' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString()}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Heart size={14} style={{ fill: '#f43f5e', color: '#451a03' }} /> {post.views} views</span>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default Home;