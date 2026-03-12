import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPatientsAPI } from '../../api/apiClient';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { InlineLoader } from '../../components/ui/Loader';
import { Plus, Search, User, ChevronRight } from 'lucide-react';
import './PatientListPage.css';

export default function PatientListPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;
        setLoading(true);
        getPatientsAPI(userId)
            .then(res => { if (res.status) setPatients(res.patients); })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [userId]);

    const filtered = patients.filter(p =>
        p.full_name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="patients-page animate-fade-in">
            <div className="patients-header">
                <h2>Patients</h2>
                <Button variant="primary" icon={<Plus size={16} />} onClick={() => navigate('/patients/add')}>
                    Add Patient
                </Button>
            </div>

            <div className="patients-search-bar">
                <Search size={18} className="search-icon" />
                <input type="text" placeholder="Search patients..." value={search}
                    onChange={e => setSearch(e.target.value)} />
            </div>

            {loading ? <InlineLoader /> : filtered.length === 0 ? (
                <div className="patients-empty">
                    <Users size={48} />
                    <p>No patients found</p>
                    <Button variant="primary" icon={<Plus size={16} />} onClick={() => navigate('/patients/add')}>
                        Add Your First Patient
                    </Button>
                </div>
            ) : (
                <div className="patients-list">
                    {filtered.map(patient => (
                        <Card key={patient.id} clickable
                            onClick={() => navigate(`/patients/${patient.id}`, { state: { patient } })}>
                            <div className="card-body">
                                <div className="patient-row">
                                    <div className="patient-avatar-sm"><User size={16} /></div>
                                    <div className="patient-info">
                                        <div className="patient-name">{patient.full_name}</div>
                                        <div className="patient-meta">Age: {patient.age} • {patient.gender} {patient.phone ? `• ${patient.phone}` : ''}</div>
                                    </div>
                                    <ChevronRight size={18} className="patient-chevron" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

function Users(props) { return <User {...props} />; }
