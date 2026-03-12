import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ArrowRight } from 'lucide-react';
import './AnalysisPages.css';

export default function ContactMappingPage() {
    const navigate = useNavigate();
    const contacts = [
        { label: 'Centric Contacts', value: '8 Points', badge: 'good' },
        { label: 'Lateral Contacts', value: '4 Points', badge: 'good' },
        { label: 'Protrusive Contacts', value: '2 Points', badge: 'warning' },
        { label: 'Prematurities', value: 'None', badge: 'good' },
    ];

    return (
        <div className="result-page animate-fade-in">
            <div className="result-header">
                <h2>Contact Mapping</h2>
                <p>Occlusal contact point distribution analysis</p>
            </div>
            <div style={{
                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                borderRadius: 'var(--radius-xl)', padding: 32, textAlign: 'center', color: 'white', marginBottom: 8
            }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>14</div>
                <div style={{ opacity: 0.9 }}>Total Contact Points Detected</div>
            </div>
            <div className="result-grid">
                {contacts.map((c, i) => (
                    <div key={i} className="result-item">
                        <span className="result-item-label">{c.label}</span>
                        <span className="result-item-value">{c.value}</span>
                        <span className={`result-badge badge-${c.badge}`}>{c.badge === 'good' ? 'Normal' : 'Review'}</span>
                    </div>
                ))}
            </div>
            <Button variant="primary" size="lg" fullWidth icon={<ArrowRight size={18} />}
                onClick={() => navigate('/detailed-analysis')}>View Full Details</Button>
        </div>
    );
}
