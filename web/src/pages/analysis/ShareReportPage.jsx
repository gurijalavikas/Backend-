import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { ArrowLeft, Send, Mail } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';
import './AnalysisPages.css';

export default function ShareReportPage() {
    const navigate = useNavigate();
    const toast = useToast();
    const [email, setEmail] = useState('');
    const [note, setNote] = useState('');

    const handleSend = () => {
        if (!email) { toast('Please enter an email', 'error'); return; }
        toast('Report shared successfully!', 'success');
        navigate('/dashboard');
    };

    return (
        <div className="result-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>
            <div className="result-header">
                <h2>Share Report</h2>
                <p>Send the analysis report via email</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <Input label="Recipient Email" type="email" placeholder="Enter email address"
                    value={email} onChange={e => setEmail(e.target.value)} icon={<Mail size={18} />} />
                <div className="input-group">
                    <label className="input-label">Note (optional)</label>
                    <div className="input-wrapper">
                        <textarea rows={4} placeholder="Add a message..." value={note}
                            onChange={e => setNote(e.target.value)}
                            style={{ flex: 1, padding: '12px 0', border: 'none', background: 'transparent', resize: 'vertical', fontFamily: 'inherit' }} />
                    </div>
                </div>
                <Button variant="primary" size="lg" fullWidth icon={<Send size={16} />} onClick={handleSend}>
                    Send Report
                </Button>
            </div>
        </div>
    );
}
