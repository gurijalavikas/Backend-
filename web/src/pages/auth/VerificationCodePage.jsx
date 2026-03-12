import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { verifyOtpAPI, sendOtpAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import { ArrowLeft, Activity } from 'lucide-react';
import './LoginPage.css';
import './VerificationCodePage.css';

export default function VerificationCodePage() {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const inputRefs = useRef([]);
    const { userEmail, isFromSignUp } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const handleChange = (index, value) => {
        if (value.length > 1) value = value.slice(-1);
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) { setError('Please enter a valid 6-digit OTP'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await verifyOtpAPI(userEmail, code);
            if (res.status) {
                toast('OTP verified!', 'success');
                navigate(isFromSignUp ? '/complete-profile' : '/reset-password');
            } else {
                setError(res.message || 'Invalid OTP');
            }
        } catch (err) {
            setError(err.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            await sendOtpAPI(userEmail);
            toast('OTP resent!', 'success');
        } catch {
            toast('Failed to resend OTP', 'error');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <div className="auth-form-container">
                    <button className="auth-back-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={18} /> Back
                    </button>
                    <div className="auth-form-header">
                        <div className="auth-logo-small"><Activity size={24} /></div>
                        <h1>Verification Code</h1>
                        <p>Enter the 6-digit code sent to <strong>{userEmail}</strong></p>
                    </div>
                    <form className="auth-form" onSubmit={handleVerify}>
                        {error && <div className="auth-error">{error}</div>}
                        <div className="otp-inputs">
                            {otp.map((digit, i) => (
                                <input key={i} ref={el => inputRefs.current[i] = el} type="text" inputMode="numeric"
                                    maxLength={1} value={digit} onChange={e => handleChange(i, e.target.value)}
                                    onKeyDown={e => handleKeyDown(i, e)} className="otp-input" autoFocus={i === 0} />
                            ))}
                        </div>
                        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                            Verify Code
                        </Button>
                    </form>
                    <div className="auth-switch">
                        Didn't receive the code?{' '}
                        <button onClick={handleResend}>Resend</button>
                    </div>
                </div>
            </div>
            <div className="auth-right">
                <div className="auth-brand">
                    <h1>SmartOcclusion AI</h1>
                    <p>Secure verification for your account</p>
                </div>
            </div>
        </div>
    );
}
