import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Camera, FileText, Settings } from 'lucide-react';
import './BottomNav.css';

const tabs = [
    { to: '/dashboard', icon: LayoutDashboard, text: 'Home' },
    { to: '/patients', icon: Users, text: 'Patients' },
    { to: '/capture-guidelines', icon: Camera, text: 'Capture' },
    { to: '/reports', icon: FileText, text: 'Reports' },
    { to: '/settings', icon: Settings, text: 'Settings' },
];

export default function BottomNav() {
    return (
        <nav className="bottom-nav">
            {tabs.map(tab => (
                <NavLink
                    key={tab.to}
                    to={tab.to}
                    className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
                >
                    <span className="bottom-nav-icon">
                        <tab.icon size={20} />
                    </span>
                    <span>{tab.text}</span>
                </NavLink>
            ))}
        </nav>
    );
}
