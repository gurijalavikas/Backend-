import './Card.css';

export default function Card({ children, clickable = false, elevated = false, className = '', onClick, ...props }) {
    const classes = [
        'card',
        clickable && 'card-clickable',
        elevated && 'card-elevated',
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className={classes} onClick={onClick} {...props}>
            {children}
        </div>
    );
}
