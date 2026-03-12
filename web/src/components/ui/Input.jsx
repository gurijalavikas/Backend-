import './Input.css';

export default function Input({ label, icon, error, rightIcon, onRightIconClick, className = '', ...props }) {
    return (
        <div className={`input-group ${className}`}>
            {label && <label className="input-label">{label}</label>}
            <div className={`input-wrapper ${error ? 'error' : ''}`}>
                {icon && <span className="input-icon">{icon}</span>}
                <input {...props} />
                {rightIcon && (
                    <span className="input-action" onClick={onRightIconClick}>
                        {rightIcon}
                    </span>
                )}
            </div>
            {error && <span className="input-error">{error}</span>}
        </div>
    );
}
