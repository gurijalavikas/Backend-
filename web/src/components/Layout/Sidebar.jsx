import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard, Users, Camera, FileText, Settings, LogOut, Activity, Bell
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { label: 'Main' },
    { to: '/dashboard', icon: LayoutDashboard, text: 'Dashboard' },
    { to: '/patients', icon: Users, text: 'Patients' },
    { to: '/capture-guidelines', icon: Camera, text: 'Capture' },
    { to: '/reports', icon: FileText, text: 'Reports' },
    { label: 'General' },
    { to: '/notifications', icon: Bell, text: 'Notifications' },
    { to: '/settings', icon: Settings, text: 'Settings' },
];

export default function Sidebar({ isOpen, onClose }) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {isOpen && <div className="sidebar-overlay" onClick={onClose} style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.3)', zIndex: 99, display: 'none',
            }} />}
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-brand">
                    <div className="sidebar-brand-icon">
                        <Activity size={22} />
                    </div>
                    <div className="sidebar-brand-text">
                        <h2>SmartOcclusion</h2>
                        <span>AI Dental Analysis</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item, i) =>
                        item.label ? (
                            <div key={i} className="sidebar-section-label">{item.label}</div>
                        ) : (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                                onClick={onClose}
                            >
                                <item.icon className="link-icon" />
                                <span>{item.text}</span>
                            </NavLink>
                        )
                    )}
                </nav>

                <div className="sidebar-footer">
                    <button className="sidebar-logout" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
