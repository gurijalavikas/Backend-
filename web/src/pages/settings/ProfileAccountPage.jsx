import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProfileAPI, updateProfileAPI, uploadPhotoAPI, getProfilePhotoURL } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { ArrowLeft, User, Mail, Briefcase, Building2, MapPin, Camera } from 'lucide-react';
import './ProfileAccountPage.css';

export default function ProfileAccountPage() {
    const { userId } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState({ name: '', email: '', profession: '', clinic: '', location: '', image: '' });

    useEffect(() => {
        if (userId) getProfileAPI(userId).then(res => {
            if (res.status === 'success') setProfile(res.user);
        }).catch(() => { });
    }, [userId]);

    const update = (key, val) => setProfile(prev => ({ ...prev, [key]: val }));

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await updateProfileAPI({
                user_id: userId, name: profile.name, email: profile.email,
                profession: profile.profession, clinic: profile.clinic, location: profile.location,
            });
            if (res.status) toast('Profile updated!', 'success');
            else toast(res.message || 'Update failed', 'error');
        } catch (err) { toast(err.message || 'Error', 'error'); }
        finally { setLoading(false); }
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const res = await uploadPhotoAPI(userId, file);
            if (res.status) {
                toast('Photo uploaded!', 'success');
                const updated = await getProfileAPI(userId);
                if (updated.status === 'success') setProfile(updated.user);
            }
        } catch (err) { toast('Photo upload failed', 'error'); }
    };

    return (
        <div className="profile-account-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/settings')}>
                <ArrowLeft size={18} /> Back
            </button>

            <div className="pa-card">
                <div className="pa-photo-section">
                    <div className="pa-avatar">
                        {profile.image ? (
                            <img src={getProfilePhotoURL(profile.image)} alt="Profile" />
                        ) : (
                            <User size={36} />
                        )}
                    </div>
                    <label className="pa-change-photo">
                        <Camera size={14} /> Change Photo
                        <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
                    </label>
                </div>

                <div className="pa-form">
                    <Input label="Full Name" value={profile.name} onChange={e => update('name', e.target.value)} icon={<User size={18} />} />
                    <Input label="Email" value={profile.email} onChange={e => update('email', e.target.value)} icon={<Mail size={18} />} />
                    <Input label="Profession" value={profile.profession} onChange={e => update('profession', e.target.value)} icon={<Briefcase size={18} />} />
                    <Input label="Clinic" value={profile.clinic} onChange={e => update('clinic', e.target.value)} icon={<Building2 size={18} />} />
                    <Input label="Location" value={profile.location} onChange={e => update('location', e.target.value)} icon={<MapPin size={18} />} />

                    <Button variant="primary" size="lg" fullWidth loading={loading} onClick={handleSave}>
                        Save Changes
                    </Button>
                </div>
            </div>
        </div>
    );
}
