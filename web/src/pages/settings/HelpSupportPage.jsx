import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, MessageCircle, FileText } from 'lucide-react';
import Card from '../../components/ui/Card';

const faqs = [
    { q: 'How do I capture dental images?', a: 'Navigate to Capture from the sidebar, follow the guidelines, and upload or take a photo of the dental occlusion.' },
    { q: 'How does AI analysis work?', a: 'Our AI analyzes occlusal patterns, identifies contact points, and generates a detailed report with recommendations.' },
    { q: 'Can I export reports?', a: 'Yes, you can download and share reports in PDF format from the Final Result page.' },
    { q: 'How do I reset my password?', a: 'Go to Settings → Privacy & Security → Change Password, or use the Forgot Password option on the login page.' },
];

export default function HelpSupportPage() {
    const navigate = useNavigate();
    return (
        <div className="settings-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/settings')}>
                <ArrowLeft size={18} /> Back
            </button>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>Help & Support</h2>

            <Card><div className="card-body">
                <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Frequently Asked Questions</h3>
                {faqs.map((faq, i) => (
                    <details key={i} style={{ marginBottom: 12, cursor: 'pointer' }}>
                        <summary style={{ fontWeight: 600, color: 'var(--dark-navy)', fontSize: '0.95rem', padding: '8px 0' }}>{faq.q}</summary>
                        <p style={{ color: 'var(--slate)', fontSize: '0.9rem', padding: '4px 0 12px 16px', lineHeight: 1.5 }}>{faq.a}</p>
                    </details>
                ))}
            </div></Card>

            <Card><div className="card-body" style={{ textAlign: 'center' }}>
                <Mail size={24} style={{ color: 'var(--pulse-green)', marginBottom: 8 }} />
                <h3 style={{ fontWeight: 700, marginBottom: 4 }}>Contact Support</h3>
                <p style={{ color: 'var(--slate)', fontSize: '0.9rem' }}>gurijalavikas32@gmail.com</p>
            </div></Card>
        </div>
    );
}
