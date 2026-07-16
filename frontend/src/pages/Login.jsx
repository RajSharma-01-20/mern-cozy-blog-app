import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, AlertCircle, Sunset } from 'lucide-react';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) return setError('Oops! Don\'t forget to enter your details! 🌾');

        try {
            setLoading(true);
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            login(response.data);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Credentials match error. Check again!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'linear-gradient(to bottom, #bae6fd, #fed7aa)', padding: '1rem', fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif', color: '#451a03' }}>
            <div style={{ background: '#ffffff', width: '100%', maxWidth: '400px', padding: '2.5rem', borderRadius: '30px', border: '4px solid #451a03', boxShadow: '8px 8px 0px #451a03' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '50%', background: '#fef9c3', border: '3px solid #451a03', color: '#b45309', marginBottom: '1rem' }}>
                        <Sunset size={28} />
                    </div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, margin: '0 0 0.5rem 0' }}>Welcome Back 🏡</h2>
                    <p style={{ fontSize: '0.95rem', color: '#78350f', fontWeight: 600 }}>Unlock your creative workspace</p>
                </div>

                {error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fef2f2', border: '3px solid #dc2626', color: '#dc2626', padding: '0.75rem', borderRadius: '16px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 700 }}>
                        <AlertCircle size={18} /> <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.4rem' }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#b45309' }} />
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@blog.com" style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '3px solid #451a03', borderRadius: '16px', fontSize: '0.95rem', fontWeight: 600, outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.4rem' }}>Secret Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#b45309' }} />
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '3px solid #451a03', borderRadius: '16px', fontSize: '0.95rem', fontWeight: 600, outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} style={{ width: '100%', background: '#d97706', color: '#fff', padding: '0.8rem', border: '3px solid #451a03', borderRadius: '16px', fontSize: '1.05rem', fontWeight: 900, cursor: 'pointer', boxShadow: '4px 4px 0px #451a03' }}>
                        {loading ? 'Opening Door...' : 'Enter Notebook 🌿'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', fontWeight: 700 }}>
                    New author? <Link to="/admin/register" style={{ color: '#d97706', textDecoration: 'underline' }}>Create an account here</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;