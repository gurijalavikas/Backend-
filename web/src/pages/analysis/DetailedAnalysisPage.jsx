import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { ArrowRight } from 'lucide-react';
import './AnalysisPages.css';

export default function DetailedAnalysisPage() {
    const navigate = useNavigate();
    return (
        <div className="result-page animate-fade-in">
            <div className="result-header">
                <h2>Detailed Analysis</h2>
                <p>Comprehensive occlusal analysis report</p>
            </div>
            <Card><div className="card-body">
                <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Occlusal Classification</h3>
                <p style={{ color: 'var(--slate)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                    The analysis indicates a Class I molar relationship with normal overjet and overbite.
                    Contact point distribution is within normal parameters. Minor wear patterns detected
                    on the lower premolar region suggesting possible parafunctional habits.
                </p>
            </div></Card>
            <Card><div className="card-body">
                <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Recommendations</h3>
                <ul style={{ color: 'var(--slate)', fontSize: '0.9rem', lineHeight: 1.8, paddingLeft: 20, listStyle: 'disc' }}>
                    <li>Monitor wear patterns on lower premolars</li>
                    <li>Consider night guard for potential bruxism</li>
                    <li>Follow-up analysis recommended in 6 months</li>
                    <li>No immediate occlusal adjustment required</li>
                </ul>
            </div></Card>
            <Button variant="primary" size="lg" fullWidth icon={<ArrowRight size={18} />}
                onClick={() => navigate('/final-result')}>View Final Result</Button>
        </div>
    );
}
