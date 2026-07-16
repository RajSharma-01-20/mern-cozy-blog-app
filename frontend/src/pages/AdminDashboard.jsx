import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Plus, Trash2, FileText, Eye, Heart, X, Sparkles, Sprout } from 'lucide-react';
import axios from 'axios';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [summary, setSummary] = useState('');
    const [content, setContent] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [status, setStatus] = useState('draft');
    const [submitLoading, setSubmitLoading] = useState(false);

    const navigate = useNavigate();

    const fetchAllPosts = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const response = await axios.get('http://localhost:5000/api/posts/admin/all', config);
            setPosts(response.data);
        } catch (err) {
            setError('Failed to load dashboard posts.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) { navigate('/admin/login'); return; }
        fetchAllPosts();
    }, [user, navigate]);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        try {
            setSubmitLoading(true);
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/posts', { title, summary, content, coverImage, status }, config);
            setIsModalOpen(false);
            setTitle(''); setSummary(''); setContent(''); setCoverImage(''); setStatus('draft');
            fetchAllPosts();
        } catch (err) {
            alert('Error saving entry.');
        } finally {
            setSubmitLoading(false);
        }
    };

    const handleDelete = async (postId) => {
        if (!window.confirm('Delete this story? 🍃')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/posts/${postId}`, config);
            setPosts(posts.filter(post => post._id !== postId));
        } catch (err) {
            alert('Error deleting post.');
        }
    };

    if (!user) return null;

    return (
        <div style={{ minHeight: '100vh', background: '#fafaf9', color: '#451a03', fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif', paddingBottom: '3rem' }}>
            <nav style={{ background: '#fef08a', padding: '1.2rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '4px solid #451a03' }}>
                <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sprout size={24} style={{ color: '#15803d' }} /> Story Desk
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontWeight: 700 }}>
                    <span>Author: <strong>{user.name}</strong></span>
                    <button onClick={logout} style={{ background: '#fef2f2', border: '3px solid #451a03', borderRadius: '12px', padding: '0.3rem 0.8rem', color: '#ef4444', cursor: 'pointer', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <LogOut size={14} /> Leave Desk
                    </button>
                </div>
            </nav>

            <div style={{ maxWidth: '1000px', margin: '2.5rem auto', padding: '0 1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h2 style={{ margin: '0 0 0.25rem 0', fontWeight: 900 }}>Your Story Collection</h2>
                        <p style={{ margin: 0, color: '#78350f', fontWeight: 600 }}>Create or edit drafts floating down the stream</p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} style={{ background: '#f59e0b', color: '#fff', border: '3px solid #451a03', padding: '0.6rem 1.4rem', borderRadius: '16px', fontWeight: 900, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: '4px 4px 0px #451a03' }}>
                        <Plus size={18} /> Write A Story
                    </button>
                </div>

                <div style={{ background: '#fff', borderRadius: '24px', border: '4px solid #451a03', boxShadow: '6px 6px 0px #451a03', overflow: 'hidden' }}>
                    {loading ? (
                        <div style={{ padding: '3rem', textAlign: 'center', fontWeight: 700 }}>Loading notebook cards...</div>
                    ) : posts.length === 0 ? (
                        <div style={{ padding: '4rem', textAlign: 'center', fontWeight: 700 }}>Your workspace collection is clean. Click "Write A Story"!</div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontWeight: 600 }}>
                            <thead>
                                <tr style={{ background: '#fef9c3', borderBottom: '4px solid #451a03' }}>
                                    <th style={{ padding: '1rem' }}>Title</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Hits</th>
                                    <th style={{ padding: '1rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map((post) => (
                                    <tr key={post._id} style={{ borderBottom: '2px dashed #fed7aa' }}>
                                        <td style={{ padding: '1rem', fontWeight: 900 }}>{post.title}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 900, background: post.status === 'published' ? '#dcfce7' : '#f1f5f9', border: '2px solid #451a03', color: post.status === 'published' ? '#15803d' : '#475569' }}>
                                                {post.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}><Eye size={14} /> {post.views}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <button onClick={() => handleDelete(post._id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(69, 26, 3, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                    <div style={{ background: '#fff', width: '100%', maxWidth: '550px', borderRadius: '24px', border: '4px solid #451a03', boxShadow: '8px 8px 0px #451a03', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '4px solid #451a03', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fef9c3' }}>
                            <h3 style={{ margin: 0, fontWeight: 900 }}>Drafting Canvas 🎨</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleCreatePost} style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxSizing: 'border-box' }}>
                            <div>
                                <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.35rem' }}>Story Title *</label>
                                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="A peaceful afternoon in the woods..." style={{ width: '100%', padding: '0.6rem', border: '3px solid #451a03', borderRadius: '12px', boxSizing: 'border-box', fontWeight: 600 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.35rem' }}>Brief Summary</label>
                                <input type="text" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="What is this tale about?" style={{ width: '100%', padding: '0.6rem', border: '3px solid #451a03', borderRadius: '12px', boxSizing: 'border-box', fontWeight: 600 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.35rem' }}>Cover Image URL</label>
                                <input type="url" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="Image link goes here..." style={{ width: '100%', padding: '0.6rem', border: '3px solid #451a03', borderRadius: '12px', boxSizing: 'border-box', fontWeight: 600 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.35rem' }}>Story Text *</label>
                                <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={5} placeholder="Once upon a time..." style={{ width: '100%', padding: '0.6rem', border: '3px solid #451a03', borderRadius: '12px', boxSizing: 'border-box', fontFamily: 'inherit', fontWeight: 600, resize: 'vertical' }}></textarea>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.35rem' }}>Status</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '3px solid #451a03', borderRadius: '12px', boxSizing: 'border-box', background: '#fff', fontWeight: 600 }}>
                                    <option value="draft">Save in Notebook</option>
                                    <option value="published">Release to the World ✨</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.55rem 1rem', border: '3px solid #451a03', borderRadius: '12px', background: '#fff', fontWeight: 800, cursor: 'pointer' }}>Close</button>
                                <button type="submit" disabled={submitLoading} style={{ padding: '0.55rem 1.2rem', border: '3px solid #451a03', borderRadius: '12px', background: '#f59e0b', color: '#fff', fontWeight: 900, cursor: 'pointer', boxShadow: '3px 3px 0px #451a03' }}>
                                    {submitLoading ? 'Whispering...' : 'Save Story'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;