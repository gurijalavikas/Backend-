import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AnalysisPages.css';

export default function AIAnalysisPage() {
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => navigate('/feature-detection', { replace: true }), 3500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="analysis-page">
            <div className="analysis-animation">
                <div className="analysis-ring ring-1" />
                <div className="analysis-ring ring-2" />
                <div className="analysis-ring ring-3" />
                <div className="analysis-center-icon">🧠</div>
            </div>
            <h2>AI Analysis in Progress</h2>
            <p>Analyzing occlusal patterns and contact points...</p>
            <div className="analysis-steps">
                <div className="analysis-step done">✓ Image preprocessed</div>
                <div className="analysis-step active">⟳ Detecting features...</div>
                <div className="analysis-step">○ Mapping contacts</div>
                <div className="analysis-step">○ Generating report</div>
            </div>
        </div>
    );
}
