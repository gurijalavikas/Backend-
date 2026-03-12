import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Download, Share2, LayoutDashboard, CheckCircle } from 'lucide-react';
import './AnalysisPages.css';

export default function FinalResultPage() {
    const navigate = useNavigate();
    return (
        <div className="result-page animate-fade-in">
            <div style={{ textAlign: 'center', marginBottom: 8 }}>
                <div style={{
                    width: 64, height: 64, borderRadius: '50%', background: 'var(--success-bg)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success-green)', marginBottom: 12
                }}>
                    <CheckCircle size={32} />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Analysis Complete</h2>
                <p style={{ color: 'var(--slate)' }}>Your occlusal analysis report is ready</p>
            </div>
            <div className="result-grid">
                <div className="result-item"><span className="result-item-label">Classification</span><span className="result-item-value">Class I</span></div>
                <div className="result-item"><span className="result-item-label">Contact Points</span><span className="result-item-value">14</span></div>
                <div className="result-item"><span className="result-item-label">Overall Status</span><span className="result-badge badge-good">Normal</span></div>
                <div className="result-item"><span className="result-item-label">Confidence</span><span className="result-item-value">94%</span></div>
            </div>
            <div className="result-actions">
                <Button variant="primary" icon={<Download size={16} />} onClick={() => navigate('/download-report')}>Save Report</Button>
                <Button variant="secondary" icon={<Share2 size={16} />} onClick={() => navigate('/share-report')}>Share</Button>
            </div>
            <Button variant="outline" fullWidth icon={<LayoutDashboard size={16} />} onClick={() => navigate('/dashboard')}>
                Back to Dashboard
            </Button>
        </div>
    );
}
