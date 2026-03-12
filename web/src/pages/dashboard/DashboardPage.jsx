import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProfileAPI, getDashboardStatsAPI, getPatientsAPI, getProfilePhotoURL } from '../../api/apiClient';
import Card from '../../components/ui/Card';
import { InlineLoader } from '../../components/ui/Loader';
import { Users, FileText, Briefcase, Plus, Camera, ChevronRight, User } from 'lucide-react';
import './DashboardPage.css';

export default function DashboardPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [stats, setStats] = useState({ totalPatients: 0, pendingCases: 0, completedCases: 0 });
    const [recentPatients, setRecentPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;
        const fetchData = async () => {
            setLoading(true);
            try {
                const [profileRes, statsRes, patientsRes] = await Promise.all([
                    getProfileAPI(userId),
                    getDashboardStatsAPI(userId),
                    getPatientsAPI(userId),
                ]);
                if (profileRes.status === 'success') setProfile(profileRes.user);
                setStats(statsRes);
                if (patientsRes.status) setRecentPatients(patientsRes.patients.slice(0, 3));
            } catch (err) {
                console.error('Dashboard load error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [userId]);

    if (loading) return <InlineLoader />;

    const userName = profile?.name?.split(' ')[0] || 'User';

    return (
        <div className="dashboard animate-fade-in">
            {/* Welcome Card */}
            <div className="dash-welcome">
                <div className="dash-welcome-text">
                    <h2>Welcome back, {userName}!</h2>
                    <p>Ready to analyze occlusal patterns</p>
                </div>
                <div className="dash-welcome-avatar">
                    {profile?.image ? (
                        <img src={getProfilePhotoURL(profile.image)} alt="Profile" />
                    ) : (
                        <User size={28} />
                    )}
                </div>
            </div>

            {/* Stats */}
            <div className="dash-stats">
                <Card className="dash-stat-card">
                    <div className="card-body">
                        <div className="stat-icon stat-blue"><Users size={20} /></div>
                        <div className="stat-value">{stats.totalPatients}</div>
                        <div className="stat-label">Total Patients</div>
                    </div>
                </Card>
                <Card className="dash-stat-card">
                    <div className="card-body">
                        <div className="stat-icon stat-green"><FileText size={20} /></div>
                        <div className="stat-value">{stats.pendingCases}</div>
                        <div className="stat-label">Pending Cases</div>
                    </div>
                </Card>
                <Card className="dash-stat-card">
                    <div className="card-body">
                        <div className="stat-icon stat-purple"><Briefcase size={20} /></div>
                        <div className="stat-value">{stats.completedCases}</div>
                        <div className="stat-label">Completed</div>
                    </div>
                </Card>
            </div>

            {/* Main Content Grid */}
            <div className="dash-grid-layout">
                <div className="dash-main-col">
                    {/* Recent Patients */}
                    <div className="dash-section-header">
                        <h3 className="dash-section-title">Recent Patients</h3>
                        <button className="dash-view-all" onClick={() => navigate('/patients')}>
                            View All <ChevronRight size={14} />
                        </button>
                    </div>

                    {recentPatients.length === 0 ? (
                        <p className="dash-empty">No recent patients found</p>
                    ) : (
                        <div className="dash-patients-list">
                            {recentPatients.map(patient => (
                                <Card key={patient.id} clickable className="dash-patient-card"
                                    onClick={() => navigate(`/patients/${patient.id}`, { state: { patient } })}>
                                    <div className="card-body">
                                        <div className="patient-row">
                                            <div className="patient-avatar-sm">
                                                <User size={16} />
                                            </div>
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

                <div className="dash-side-col">
                    {/* Quick Actions */}
                    <h3 className="dash-section-title">Quick Actions</h3>
                    <div className="dash-actions">
                        <div className="dash-action-card action-green" onClick={() => navigate('/patients/add')}>
                            <Plus size={24} />
                            <span className="action-title">New Patient</span>
                            <span className="action-sub">Add a new patient profile</span>
                        </div>
                        <div className="dash-action-card action-blue" onClick={() => navigate('/capture-guidelines')}>
                            <Camera size={24} />
                            <span className="action-title">Start Analysis</span>
                            <span className="action-sub">Capture and analyze images</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
