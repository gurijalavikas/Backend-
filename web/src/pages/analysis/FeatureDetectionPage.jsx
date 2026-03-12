import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { ArrowRight } from 'lucide-react';
import './AnalysisPages.css';

export default function FeatureDetectionPage() {
    const navigate = useNavigate();
    const features = [
        { label: 'Occlusal Surface', value: 'Detected', badge: 'good' },
        { label: 'Contact Points', value: '12 Points', badge: 'good' },
        { label: 'Bite Force Distribution', value: 'Balanced', badge: 'good' },
        { label: 'Wear Patterns', value: 'Mild', badge: 'warning' },
    ];

    return (
        <div className="result-page animate-fade-in">
            <div className="result-header">
                <h2>Feature Detection</h2>
                <p>AI has identified the following features</p>
            </div>
            <div className="result-grid">
                {features.map((f, i) => (
                    <div key={i} className="result-item">
                        <span className="result-item-label">{f.label}</span>
                        <span className="result-item-value">{f.value}</span>
                        <span className={`result-badge badge-${f.badge}`}>{f.badge === 'good' ? 'Normal' : 'Attention'}</span>
                    </div>
                ))}
            </div>
            <Button variant="primary" size="lg" fullWidth icon={<ArrowRight size={18} />}
                onClick={() => navigate('/contact-mapping')}>
                View Contact Mapping
            </Button>
        </div>
    );
}
