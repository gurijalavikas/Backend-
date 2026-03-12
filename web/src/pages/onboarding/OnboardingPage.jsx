import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Camera, Brain, FileText, ChevronRight, SkipForward } from 'lucide-react';
import './OnboardingPage.css';

const slides = [
    {
        icon: Camera,
        title: 'Capture Dental Images',
        description: 'Take high-quality photos of dental occlusion using your device camera or upload existing images for analysis.',
        color: '#00BFA5',
    },
    {
        icon: Brain,
        title: 'AI-Powered Analysis',
        description: 'Our advanced AI analyzes occlusal patterns, contact points, and bite relationships with precision.',
        color: '#2979FF',
    },
    {
        icon: FileText,
        title: 'Detailed Reports',
        description: 'Generate comprehensive reports with feature detection, contact mapping, and treatment recommendations.',
        color: '#9C27B0',
    },
];

export default function OnboardingPage() {
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate();

    const handleNext = () => {
        if (current < slides.length - 1) {
            setCurrent(current + 1);
        } else {
            navigate('/login');
        }
    };

    const slide = slides[current];

    return (
        <div className="onboarding-page">
            <button className="onboarding-skip" onClick={() => navigate('/login')}>
                Skip <SkipForward size={14} />
            </button>

            <div className="onboarding-content animate-fade-in-up" key={current}>
                <div className="onboarding-icon" style={{ background: `${slide.color}15`, color: slide.color }}>
                    <slide.icon size={48} />
                </div>

                <h2 className="onboarding-title">{slide.title}</h2>
                <p className="onboarding-desc">{slide.description}</p>
            </div>

            <div className="onboarding-footer">
                <div className="onboarding-dots">
                    {slides.map((_, i) => (
                        <div key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
                    ))}
                </div>
                <Button variant="primary" size="lg" onClick={handleNext} icon={<ChevronRight size={18} />}>
                    {current === slides.length - 1 ? 'Get Started' : 'Next'}
                </Button>
            </div>
        </div>
    );
}
