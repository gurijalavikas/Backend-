import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPatientsAPI } from '../../api/apiClient';
import Card from '../../components/ui/Card';
import { InlineLoader } from '../../components/ui/Loader';
import { ArrowLeft, User, Search } from 'lucide-react';

export default function CaseArchivePage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;
        getPatientsAPI(userId)
            .then(res => { if (res.status) setPatients(res.patients); })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [userId]);

    const filtered = patients.filter(p => p.full_name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="patients-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/reports')}>
                <ArrowLeft size={18} /> Back to Reports
            </button>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Case Archive</h2>

            <div className="patients-search-bar">
                <Search size={18} className="search-icon" />
                <input type="text" placeholder="Search cases..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            {loading ? <InlineLoader /> : (
                <div className="patients-list">
                    {filtered.map(patient => (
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
