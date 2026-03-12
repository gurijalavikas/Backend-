import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProfileAPI, getProfilePhotoURL } from '../../api/apiClient';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { Menu, User } from 'lucide-react';
import './AppLayout.css';

const pageTitles = {
    '/dashboard': 'Dashboard',
    '/patients': 'Patients',
    '/patients/add': 'Add Patient',
    '/capture-guidelines': 'Capture',
    '/reports': 'Reports',
    '/case-archive': 'Case Archive',
    '/settings': 'Settings',
    '/settings/profile': 'Profile',
    '/settings/privacy': 'Privacy & Security',
    '/settings/change-password': 'Change Password',
    '/settings/help': 'Help & Support',
    '/settings/about': 'About',
    '/notifications': 'Notifications',
    '/image-upload': 'Upload Image',
    '/image-processing': 'Processing',
    '/ai-analysis': 'AI Analysis',
    '/feature-detection': 'Feature Detection',
    '/contact-mapping': 'Contact Mapping',
    '/detailed-analysis': 'Detailed Analysis',
    '/final-result': 'Final Result',
    '/download-report': 'Download Report',
    '/share-report': 'Share Report',
};

export default function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profile, setProfile] = useState(null);
    const { userId } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const title = pageTitles[location.pathname] || 'SmartOcclusion AI';

    useEffect(() => {
        if (userId) {
            getProfileAPI(userId)
                .then(res => {
                    if (res.status === 'success') setProfile(res.user);
                })
                .catch(() => { });
        }
    }, [userId]);

    return (
        <div className="app-layout">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="app-main">
                <header className="app-header">
                    <div className="app-header-left">
                        <button className="hamburger-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            <Menu size={22} />
                        </button>
                        <h1 className="app-header-title">{title}</h1>
                    </div>
                    <div className="app-header-right">
                        <div
                            className="header-profile-btn"
                            onClick={() => navigate('/settings/profile')}
                        >
                            {profile?.image ? (
                                <img src={getProfilePhotoURL(profile.image)} alt="Profile" />
                            ) : (
                                <User size={18} color="var(--pulse-green)" />
                            )}
                        </div>
                    </div>
                </header>
                <div className="app-page-content">
                    <Outlet />
                </div>
            </main>
            <BottomNav />
        </div>
    );
}
