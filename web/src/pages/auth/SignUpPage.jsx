import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { signUpAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { User, Mail, Lock, Eye, EyeOff, Activity } from 'lucide-react';
import './LoginPage.css';

export default function SignUpPage() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login, setIsFromSignUp } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!fullName || !email || !password) {
            setError('All fields are required');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const res = await signUpAPI(fullName, email, password);
            if (res.status) {
                login(res.user_id);
                setIsFromSignUp(true);
                toast('Account created successfully!', 'success');
                navigate('/complete-profile', { replace: true });
            } else {
                setError(res.message || 'Sign-up failed');
            }
        } catch (err) {
            setError(err.message || 'Cannot reach server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <div className="auth-form-container">
                    <div className="auth-form-header">
                        <div className="auth-logo-small"><Activity size={24} /></div>
                        <h1>Create Account</h1>
                        <p>Sign up to get started with SmartOcclusion AI</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSignUp}>
                        {error && <div className="auth-error">{error}</div>}

                        <Input label="Full Name" type="text" placeholder="Enter your full name" value={fullName}
                            onChange={e => setFullName(e.target.value)} icon={<User size={18} />} />

                        <Input label="Email Address" type="email" placeholder="Enter your email" value={email}
                            onChange={e => setEmail(e.target.value)} icon={<Mail size={18} />} />

                        <Input label="Password" type={showPass ? 'text' : 'password'} placeholder="Create a password"
                            value={password} onChange={e => setPassword(e.target.value)} icon={<Lock size={18} />}
                            rightIcon={showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                            onRightIconClick={() => setShowPass(!showPass)} />

                        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                            Create Account
                        </Button>
                    </form>

                    <div className="auth-switch">
                        Already have an account?{' '}
                        <button onClick={() => navigate('/login')}>Sign In</button>
                    </div>
                </div>
            </div>
            <div className="auth-right">
                <div className="auth-brand">
                    <h1>SmartOcclusion AI</h1>
                    <p>Join thousands of dental professionals using AI-powered occlusal analysis</p>
                </div>
            </div>
        </div>
    );
}
