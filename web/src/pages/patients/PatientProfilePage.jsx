import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { ArrowLeft, User, Mail, Phone, Calendar, Camera } from 'lucide-react';
import './PatientProfilePage.css';

export default function PatientProfilePage() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const patient = state?.patient;

    if (!patient) { navigate('/patients', { replace: true }); return null; }

    return (
        <div className="patient-profile animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/patients')}>
                <ArrowLeft size={18} /> Back to Patients
            </button>

            <Card elevated className="pp-header-card">
                <div className="card-body">
                    <div className="pp-avatar"><User size={32} /></div>
                    <h2>{patient.full_name}</h2>
                    <p className="pp-id">Patient ID: #{patient.id}</p>
                </div>
            </Card>

            <div className="pp-details">
                <Card>
                    <div className="card-body">
                        <h3 className="pp-section-title">Patient Details</h3>
                        <div className="pp-info-grid">
                            <div className="pp-info-item">
                                <Calendar size={16} /><span className="pp-label">Age</span>
                                <span className="pp-value">{patient.age}</span>
                            </div>
                            <div className="pp-info-item">
                                <User size={16} /><span className="pp-label">Gender</span>
                                <span className="pp-value">{patient.gender}</span>
                            </div>
                            <div className="pp-info-item">
                                <Phone size={16} /><span className="pp-label">Phone</span>
                                <span className="pp-value">{patient.phone || 'N/A'}</span>
                            </div>
                            <div className="pp-info-item">
                                <Mail size={16} /><span className="pp-label">Email</span>
                                <span className="pp-value">{patient.email || 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <Button variant="secondary" size="lg" fullWidth icon={<Camera size={18} />}
                onClick={() => navigate('/capture-guidelines')}>
                Start New Analysis
            </Button>
        </div>
    );
}
