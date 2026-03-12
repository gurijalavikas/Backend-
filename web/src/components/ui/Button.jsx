import './Button.css';
import { Loader2 } from 'lucide-react';

export default function Button({ children, variant = 'primary', size = '', fullWidth = false, loading = false, icon, className = '', ...props }) {
    const classes = [
        'btn',
        `btn-${variant}`,
        size && `btn-${size}`,
        fullWidth && 'btn-full',
        className,
    ].filter(Boolean).join(' ');

    return (
        <button className={classes} disabled={loading || props.disabled} {...props}>
            {loading ? <Loader2 size={18} className="spin-icon" /> : icon}
            {children}
        </button>
    );
}
