import './Modal.css';
import Button from './Button';

export default function Modal({ open, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', variant = 'danger' }) {
    if (!open) return null;
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">{title}</h3>
                <p className="modal-message">{message}</p>
                <div className="modal-actions">
                    <Button variant="ghost" onClick={onCancel}>{cancelText}</Button>
                    <Button variant={variant} onClick={onConfirm}>{confirmText}</Button>
                </div>
            </div>
        </div>
    );
}
