import './Loader.css';

export function Loader({ text = 'Loading...' }) {
    return (
        <div className="loader-overlay">
            <div className="loader-spinner" />
            <span className="loader-text">{text}</span>
        </div>
    );
}

export function InlineLoader() {
    return (
        <div className="loader-inline">
            <div className="loader-spinner" />
        </div>
    );
}
