import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { changePasswordAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';

export default function ChangePasswordPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();
    const [current, setCurrent] = useState('');
    const [newPass, setNewPass] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!current || !newPass || !confirm) { setError('All fields are required'); return; }
        if (newPass !== confirm) { setError('New passwords do not match'); return; }
        if (newPass.length < 8) { setError('Password must be at least 8 characters'); return; }
        setLoading(true); setError('');
        try {
            const res = await changePasswordAPI(userId, current, newPass);
            if (res.status) {
                toast('Password updated!', 'success');
                navigate('/settings/privacy');
            } else setError(res.message || 'Failed');
        } catch (err) { setError(err.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="add-patient-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/settings/privacy')}>
                <ArrowLeft size={18} /> Back
            </button>
            <div className="ap-card">
                <h2>Change Password</h2>
                <p className="ap-subtitle">Update your account password</p>
                <form className="ap-form" onSubmit={handleSubmit}>
                    {error && <div className="auth-error">{error}</div>}
                    <Input label="Current Password" type={showPass ? 'text' : 'password'} placeholder="Enter current password"
                        value={current} onChange={e => setCurrent(e.target.value)} icon={<Lock size={18} />}
                        rightIcon={showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                        onRightIconClick={() => setShowPass(!showPass)} />
                    <Input label="New Password" type={showPass ? 'text' : 'password'} placeholder="Enter new password"
                        value={newPass} onChange={e => setNewPass(e.target.value)} icon={<Lock size={18} />} />
                    <Input label="Confirm New Password" type={showPass ? 'text' : 'password'} placeholder="Confirm new password"
                        value={confirm} onChange={e => setConfirm(e.target.value)} icon={<Lock size={18} />} />
                    <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                        Update Password
                    </Button>
                </form>
                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <button className="auth-forgot-link" onClick={() => navigate('/forgot-password')}
                        style={{ background: 'none', border: 'none', color: 'var(--pulse-green)', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
                        Forgot Password?
                    </button>
                </div>
            </div>
        </div>
    );
}
