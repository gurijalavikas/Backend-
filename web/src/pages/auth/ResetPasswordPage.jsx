import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resetPasswordAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Lock, Eye, EyeOff, ArrowLeft, Activity } from 'lucide-react';
import './LoginPage.css';

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { userEmail } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleReset = async (e) => {
        e.preventDefault();
        if (!password || !confirmPassword) { setError('All fields are required'); return; }
        if (password !== confirmPassword) { setError('Passwords do not match'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await resetPasswordAPI(userEmail, password, confirmPassword);
            if (res.status) {
                toast('Password reset successfully!', 'success');
                navigate('/login', { replace: true });
            } else {
                setError(res.message || 'Reset failed');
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
                        <h1>Reset Password</h1>
                        <p>Create a new password for your account</p>
                    </div>
                    <form className="auth-form" onSubmit={handleReset}>
                        {error && <div className="auth-error">{error}</div>}
                        <Input label="New Password" type={showPass ? 'text' : 'password'}
                            placeholder="Enter new password" value={password}
                            onChange={e => setPassword(e.target.value)} icon={<Lock size={18} />}
                            rightIcon={showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                            onRightIconClick={() => setShowPass(!showPass)} />
                        <Input label="Confirm Password" type={showPass ? 'text' : 'password'}
                            placeholder="Confirm new password" value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)} icon={<Lock size={18} />} />
                        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                            Reset Password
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
                    <p>Secure your account with a strong password</p>
                </div>
            </div>
        </div>
    );
}
