import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { sendOtpAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Mail, ArrowLeft, Activity } from 'lucide-react';
import './LoginPage.css';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { setUserEmail } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleSend = async (e) => {
        e.preventDefault();
        if (!email.trim()) { setError('Please enter your email address'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await sendOtpAPI(email);
            if (res.status) {
                setUserEmail(email);
                toast('OTP sent to your email!', 'success');
                navigate('/verify-otp');
            } else {
                setError(res.message || 'Failed to send OTP');
            }
        } catch (err) {
            setError(err.message || 'Connection failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <div className="auth-form-container">
                    <button className="auth-back-btn" onClick={() => navigate('/login')}>
                        <ArrowLeft size={18} /> Back to Login
                    </button>
                    <div className="auth-form-header">
                        <div className="auth-logo-small"><Activity size={24} /></div>
                        <h1>Forgot Password</h1>
                        <p>Enter your email and we'll send you a verification code</p>
                    </div>
                    <form className="auth-form" onSubmit={handleSend}>
                        {error && <div className="auth-error">{error}</div>}
                        <Input label="Email Address" type="email" placeholder="Enter your registered email"
                            value={email} onChange={e => setEmail(e.target.value)} icon={<Mail size={18} />} />
                        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                            Send Verification Code
                        </Button>
                    </form>
                    <div className="auth-switch">
                        Remember your password?{' '}
                        <button onClick={() => navigate('/login')}>Sign In</button>
                    </div>
                </div>
            </div>
            <div className="auth-right">
                <div className="auth-brand">
                    <h1>SmartOcclusion AI</h1>
                    <p>We'll help you reset your password securely</p>
                </div>
            </div>
        </div>
    );
}
