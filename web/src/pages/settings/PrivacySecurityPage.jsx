import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deleteAccountAPI } from '../../api/apiClient';
import { useToast } from '../../components/ui/Toast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { ArrowLeft, Lock, Trash2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function PrivacySecurityPage() {
    const { userId, logout } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            const res = await deleteAccountAPI(userId);
            if (res.status) {
                toast('Account deleted', 'success');
                logout();
                navigate('/login', { replace: true });
            } else toast(res.message || 'Failed', 'error');
        } catch (err) { toast(err.message, 'error'); }
        finally { setDeleting(false); setShowDeleteModal(false); }
    };

    return (
        <div className="settings-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate('/settings')}>
                <ArrowLeft size={18} /> Back
            </button>

            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 16 }}>Privacy & Security</h2>

            <Card clickable onClick={() => navigate('/settings/change-password')}>
                <div className="card-body">
                    <div className="settings-item">
                        <div className="settings-item-icon"><Lock size={20} /></div>
                        <div className="settings-item-info">
                            <span className="settings-item-label">Change Password</span>
                            <span className="settings-item-desc">Update your password</span>
                        </div>
                        <ChevronRight size={18} className="settings-chevron" />
                    </div>
                </div>
            </Card>

            <div style={{ marginTop: 24 }}>
                <Button variant="danger" fullWidth icon={<Trash2 size={16} />} onClick={() => setShowDeleteModal(true)}>
                    Delete Account
                </Button>
            </div>

            <Modal open={showDeleteModal} title="Delete Account"
                message="This action is permanent. All your data including patients and reports will be deleted forever."
                confirmText={deleting ? 'Deleting...' : 'Delete Forever'}
                onConfirm={handleDelete} onCancel={() => setShowDeleteModal(false)} />
        </div>
    );
}
