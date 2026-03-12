import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import { Activity, ArrowRight, ChevronRight } from 'lucide-react';
import './WelcomePage.css';

export default function WelcomePage() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        navigate('/dashboard', { replace: true });
        return null;
    }

    return (
        <div className="welcome-page">
            <div className="welcome-bg-shapes">
                <div className="shape shape-1" />
                <div className="shape shape-2" />
                <div className="shape shape-3" />
            </div>

            <div className="welcome-content">
                <div className="welcome-logo animate-fade-in-up">
                    <div className="welcome-logo-icon">
                        <Activity size={40} />
                    </div>
                </div>

                <h1 className="welcome-title animate-fade-in-up">
                    Smart<span className="text-gradient">Occlusion</span> AI
                </h1>
                <p className="welcome-subtitle animate-fade-in-up">
                    Advanced AI-powered dental occlusal analysis for modern practitioners
                </p>

                <div className="welcome-features animate-fade-in-up">
                    <div className="welcome-feature">
                        <div className="feature-dot" />
                        <span>AI-Powered Analysis</span>
                    </div>
                    <div className="welcome-feature">
                        <div className="feature-dot" />
                        <span>Contact Point Mapping</span>
                    </div>
                    <div className="welcome-feature">
                        <div className="feature-dot" />
                        <span>Detailed Reports</span>
                    </div>
                </div>

                <div className="welcome-actions animate-fade-in-up">
                    <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        onClick={() => navigate('/onboarding')}
                        icon={<ArrowRight size={18} />}
                    >
                        Get Started
                    </Button>
                    <button className="welcome-login-link" onClick={() => navigate('/login')}>
                        Already have an account? <span>Sign In</span> <ChevronRight size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
