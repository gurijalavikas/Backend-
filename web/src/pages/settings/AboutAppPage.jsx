import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity } from 'lucide-react';
import Card from '../../components/ui/Card';

export default function AboutAppPage() {
    const navigate = useNavigate();
    return (
        <div className="settings-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/settings')}>
                <ArrowLeft size={18} /> Back
            </button>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div style={{
                    width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'white', marginBottom: 12
                }}>
                    <Activity size={32} />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>SmartOcclusion AI</h2>
                <p style={{ color: 'var(--slate)', fontSize: '0.9rem' }}>Version 1.0.0</p>
            </div>
            <Card><div className="card-body">
                <p style={{ color: 'var(--slate)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    SmartOcclusion AI is an advanced dental analysis platform that uses artificial intelligence
                    to analyze occlusal patterns, detect contact points, and generate comprehensive reports
                    for dental professionals.
                </p>
                <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '16px 0' }} />
                <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>
                    Developed by SIMATS • © 2024 All rights reserved
                </p>
            </div></Card>
        </div>
    );
}
