import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProfileAPI, getProfilePhotoURL } from '../../api/apiClient';
import Card from '../../components/ui/Card';
import { User, Shield, HelpCircle, Info, LogOut, ChevronRight, Bell } from 'lucide-react';
import './SettingsPage.css';

export default function SettingsPage() {
    const { userId, logout } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        if (userId) getProfileAPI(userId).then(res => {
            if (res.status === 'success') setProfile(res.user);
        }).catch(() => { });
    }, [userId]);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const menuItems = [
        { icon: User, label: 'Profile & Account', desc: 'Manage your profile', to: '/settings/profile' },
        { icon: Shield, label: 'Privacy & Security', desc: 'Password, account safety', to: '/settings/privacy' },
        { icon: Bell, label: 'Notifications', desc: 'Notification preferences', to: '/notifications' },
        { icon: HelpCircle, label: 'Help & Support', desc: 'FAQs, contact us', to: '/settings/help' },
        { icon: Info, label: 'About App', desc: 'Version, legal info', to: '/settings/about' },
    ];

    return (
        <div className="settings-page animate-fade-in">
            <Card clickable className="settings-profile-card" onClick={() => navigate('/settings/profile')}>
                <div className="card-body">
                    <div className="settings-profile-row">
                        <div className="settings-avatar">
                            {profile?.image ? (
                                <img src={getProfilePhotoURL(profile.image)} alt="Profile" />
                            ) : (
                                <User size={28} />
                            )}
                        </div>
                        <div className="settings-profile-info">
                            <h3>{profile?.name || 'User'}</h3>
                            <p>{profile?.email || ''}</p>
                        </div>
                        <ChevronRight size={20} className="settings-chevron" />
                    </div>
                </div>
            </Card>

            <div className="settings-menu">
                {menuItems.map(item => (
                    <Card key={item.to} clickable onClick={() => navigate(item.to)}>
                        <div className="card-body">
                            <div className="settings-item">
                                <div className="settings-item-icon"><item.icon size={20} /></div>
                                <div className="settings-item-info">
                                    <span className="settings-item-label">{item.label}</span>
                                    <span className="settings-item-desc">{item.desc}</span>
                                </div>
                                <ChevronRight size={18} className="settings-chevron" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <button className="settings-logout-btn" onClick={handleLogout}>
                <LogOut size={20} />
                <span>Log Out</span>
            </button>
        </div>
    );
}
