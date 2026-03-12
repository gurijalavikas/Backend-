import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { addPatientAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { ArrowLeft, User, Calendar, Phone, Mail, UserPlus } from 'lucide-react';
import './AddPatientPage.css';

export default function AddPatientPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState({
        full_name: '', age: '', gender: '', phone: '', email: '',
    });

    const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.full_name || !form.age || !form.gender || !form.phone) {
            setError('Full name, age, gender and phone are required');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const res = await addPatientAPI({ doctor_id: userId, ...form });
            if (res.status) {
                toast('Patient added successfully!', 'success');
                navigate('/patients', { replace: true });
            } else {
                setError(res.message || 'Failed to add patient');
            }
        } catch (err) {
            setError(err.message || 'Connection error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-patient-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back to Patients
            </button>

            <div className="ap-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                    <div style={{ background: 'var(--pulse-green-light)', padding: '12px', borderRadius: '12px', color: 'var(--pulse-green)' }}>
                        <UserPlus size={28} />
                    </div>
                    <div>
                        <h2>Add New Patient</h2>
                        <p className="ap-subtitle">Fill in the profile details below</p>
                    </div>
                </div>

                <form className="ap-form" onSubmit={handleSubmit}>
                    {error && <div className="auth-error">{error}</div>}

                    <Input label="Full Name *" type="text" placeholder="Patient full name"
                        value={form.full_name} onChange={e => update('full_name', e.target.value)}
                        icon={<User size={18} />} />

                    <div className="ap-row">
                        <Input label="Age *" type="number" placeholder="Age"
                            value={form.age} onChange={e => update('age', e.target.value)}
                            icon={<Calendar size={18} />} />

                        <div className="input-group">
                            <label className="input-label">Gender *</label>
                            <div className="gender-chips">
                                {['Male', 'Female', 'Other'].map(g => (
                                    <button key={g} type="button"
                                        className={`gender-chip ${form.gender === g ? 'active' : ''}`}
                                        onClick={() => update('gender', g)}>{g}</button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="ap-row">
                        <Input label="Phone *" type="tel" placeholder="Phone number"
                            value={form.phone} onChange={e => update('phone', e.target.value)}
                            icon={<Phone size={18} />} />

                        <Input label="Email" type="email" placeholder="Email (optional)"
                            value={form.email} onChange={e => update('email', e.target.value)}
                            icon={<Mail size={18} />} />
                    </div>

                    <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                        <Button type="submit" variant="primary" size="lg" loading={loading} style={{ minWidth: '200px' }}>
                            Save Patient
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
