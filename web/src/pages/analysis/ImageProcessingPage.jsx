import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AnalysisPages.css';

export default function ImageProcessingPage() {
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => navigate('/ai-analysis', { replace: true }), 3000);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="analysis-page">
            <div className="analysis-animation">
                <div className="analysis-ring ring-1" />
                <div className="analysis-ring ring-2" />
                <div className="analysis-ring ring-3" />
                <div className="analysis-center-icon">🔬</div>
            </div>
            <h2>Processing Image</h2>
            <p>Preparing your image for AI analysis...</p>
            <div className="analysis-progress"><div className="analysis-progress-bar" style={{ animationDuration: '3s' }} /></div>
        </div>
    );
}
