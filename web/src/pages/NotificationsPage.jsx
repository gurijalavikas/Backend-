import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import { ArrowLeft, Bell, BellOff } from 'lucide-react';

export default function NotificationsPage() {
    const navigate = useNavigate();
    return (
        <div className="settings-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>Notifications</h2>
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--slate-light)' }}>
                <BellOff size={48} style={{ marginBottom: 12 }} />
                <p style={{ color: 'var(--slate)', fontSize: '1rem' }}>No notifications yet</p>
                <p style={{ color: 'var(--slate-light)', fontSize: '0.85rem' }}>You'll see notifications about your patients and reports here</p>
            </div>
        </div>
    );
}
