import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { ArrowLeft, Camera, Sun, Ruler, ImagePlus } from 'lucide-react';

const guidelines = [
    { icon: Camera, title: 'Steady Position', desc: 'Hold the camera steady and ensure the dental arch is centered in the frame.' },
    { icon: Sun, title: 'Good Lighting', desc: 'Ensure adequate lighting. Avoid shadows on the occlusal surface.' },
    { icon: Ruler, title: 'Proper Distance', desc: 'Maintain 15-20cm distance from the dental arch for optimal focus.' },
    { icon: ImagePlus, title: 'Clear Image', desc: 'Ensure the image is sharp and not blurry. Retake if needed.' },
];

export default function CaptureGuidelinesPage() {
    const navigate = useNavigate();
    return (
        <div className="settings-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 8 }}>Capture Guidelines</h2>
            <p style={{ color: 'var(--slate)', fontSize: '0.9rem', marginBottom: 20 }}>
                Follow these guidelines for best analysis results
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                {guidelines.map((g, i) => (
                    <Card key={i}>
                        <div className="card-body">
                            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                                <div style={{
                                    width: 44, height: 44, borderRadius: 12, background: 'var(--pulse-green-light)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--pulse-green)', flexShrink: 0
                                }}>
                                    <g.icon size={22} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, color: 'var(--dark-navy)', marginBottom: 4 }}>{g.title}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--slate)', lineHeight: 1.5 }}>{g.desc}</div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
            <Button variant="primary" size="lg" fullWidth icon={<Camera size={18} />}
                onClick={() => navigate('/image-upload')}>
                Start Camera / Upload Image
            </Button>
        </div>
    );
}
