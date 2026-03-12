import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPatientsAPI } from '../../api/apiClient';
import Card from '../../components/ui/Card';
import { InlineLoader } from '../../components/ui/Loader';
import { ChevronRight, FolderOpen, User } from 'lucide-react';
import './ReportsPage.css';

export default function ReportsPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;
        getPatientsAPI(userId)
            .then(res => { if (res.status) setPatients(res.patients); })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [userId]);

    return (
        <div className="reports-page animate-fade-in">
            <div className="reports-header">
                <h2>Reports</h2>
                <button className="dash-view-all" onClick={() => navigate('/case-archive')}>
                    View All <ChevronRight size={14} />
                </button>
            </div>

            <div className="reports-summary">
                <Card className="reports-summary-card">
                    <div className="card-body" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--dark-navy)' }}>{patients.length}</div>
                        <div style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>Total Cases</div>
                    </div>
                </Card>
                <Card className="reports-summary-card">
                    <div className="card-body" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--pulse-green)' }}>0</div>
                        <div style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>Reports Generated</div>
                    </div>
                </Card>
            </div>

            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--dark-navy)' }}>Recent Cases</h3>

            {loading ? <InlineLoader /> : patients.length === 0 ? (
                <div className="patients-empty">
                    <FolderOpen size={48} />
                    <p>No cases found yet</p>
                </div>
            ) : (
                <div className="patients-list">
                    {patients.slice(0, 5).map(patient => (
                        <Card key={patient.id} clickable
                            onClick={() => navigate(`/patients/${patient.id}`, { state: { patient } })}>
                            <div className="card-body">
                                <div className="patient-row">
                                    <div className="patient-avatar-sm"><User size={16} /></div>
                                    <div className="patient-info">
                                        <div className="patient-name">{patient.full_name}</div>
                                        <div className="patient-meta">Age: {patient.age} • {patient.gender}</div>
                                    </div>
                                    <div className="patient-date">{patient.created_at?.split(' ')[0] || ''}</div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
