import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [userId, setUserId] = useState(() => {
        const stored = localStorage.getItem('user_id');
        return stored ? parseInt(stored, 10) : null;
    });
    const [userEmail, setUserEmail] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [isFromSignUp, setIsFromSignUp] = useState(false);

    const login = (id) => {
        setUserId(id);
        localStorage.setItem('user_id', id.toString());
    };

    const logout = () => {
        setUserId(null);
        localStorage.removeItem('user_id');
    };

    const value = {
        userId,
        login,
        logout,
        userEmail,
        setUserEmail,
        selectedRole,
        setSelectedRole,
        isFromSignUp,
        setIsFromSignUp,
        isAuthenticated: userId !== null && userId !== 0,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}

export default AuthContext;
