import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Mail, Lock, Eye, EyeOff, Activity } from 'lucide-react';
import './LoginPage.css';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const res = await loginAPI(email, password);
            if (res.status) {
                login(res.user_id);
                toast('Login successful!', 'success');
                navigate('/dashboard', { replace: true });
            } else {
                setError(res.message || 'Invalid email or password');
            }
        } catch (err) {
            setError(err.message || 'Cannot reach server. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <div className="auth-form-container">
                    <div className="auth-form-header">
                        <div className="auth-logo-small">
                            <Activity size={24} />
                        </div>
                        <h1>Welcome back</h1>
                        <p>Sign in to continue to SmartOcclusion AI</p>
                    </div>

                    <form className="auth-form" onSubmit={handleLogin}>
                        {error && <div className="auth-error">{error}</div>}

                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            icon={<Mail size={18} />}
                        />

                        <Input
                            label="Password"
                            type={showPass ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            icon={<Lock size={18} />}
                            rightIcon={showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                            onRightIconClick={() => setShowPass(!showPass)}
                        />

                        <div className="auth-forgot-link">
                            <button type="button" onClick={() => navigate('/forgot-password')}>
                                Forgot Password?
                            </button>
                        </div>

                        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                            Sign In
                        </Button>
                    </form>

                    <div className="auth-switch">
                        Don't have an account?{' '}
                        <button onClick={() => navigate('/signup')}>Sign Up</button>
                    </div>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-brand">
                    <h1>SmartOcclusion AI</h1>
                    <p>Advanced dental occlusal analysis powered by artificial intelligence</p>
                </div>
            </div>
        </div>
    );
}
