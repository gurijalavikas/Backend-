import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { updateProfileAPI, getProfileAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Briefcase, Building2, MapPin, Activity } from 'lucide-react';
import './CompleteProfilePage.css';

export default function CompleteProfilePage() {
    const [profession, setProfession] = useState('');
    const [clinic, setClinic] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { userId, selectedRole } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    useEffect(() => {
        if (selectedRole) setProfession(selectedRole);
    }, [selectedRole]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await updateProfileAPI({
                user_id: userId,
                name: '',
                email: '',
                profession,
                clinic,
                location,
            });
            if (res.status) {
                toast('Profile completed!', 'success');
                navigate('/dashboard', { replace: true });
            } else {
                setError(res.message || 'Update failed');
            }
        } catch (err) {
            setError(err.message || 'Connection failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="complete-profile-page">
            <div className="cp-container animate-fade-in-up">
                <div className="cp-header">
                    <div className="auth-logo-small"><Activity size={24} /></div>
                    <h1>Complete Your Profile</h1>
                    <p>Tell us a bit about yourself to personalize your experience</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="auth-error">{error}</div>}

                    <div className="cp-role-section">
                        <label className="input-label">Profession</label>
                        <div className="cp-roles">
                            {['Dentist', 'Orthodontist', 'Prosthodontist', 'Student', 'Other'].map(role => (
                                <button key={role} type="button"
                                    className={`cp-role-chip ${profession === role ? 'active' : ''}`}
                                    onClick={() => setProfession(role)}>
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Input label="Clinic / Institution" type="text" placeholder="Enter your clinic or institution"
                        value={clinic} onChange={e => setClinic(e.target.value)} icon={<Building2 size={18} />} />

                    <Input label="Location" type="text" placeholder="City, State"
                        value={location} onChange={e => setLocation(e.target.value)} icon={<MapPin size={18} />} />

                    <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                        Continue to Dashboard
                    </Button>
                </form>
            </div>
        </div>
    );
}
