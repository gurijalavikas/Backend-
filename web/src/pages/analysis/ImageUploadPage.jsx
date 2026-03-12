import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ArrowLeft, Upload, Camera, X, Check } from 'lucide-react';
import './ImageUploadPage.css';

export default function ImageUploadPage() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleConfirm = () => {
        navigate('/image-processing', { state: { image: preview } });
    };

    return (
        <div className="image-upload-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>

            {!preview ? (
                <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
                    <div className="upload-icon"><Upload size={40} /></div>
                    <h3>Upload Dental Image</h3>
                    <p>Click to select an image or drag and drop</p>
                    <p className="upload-formats">JPG, PNG, HEIC — Max 16MB</p>
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} hidden />
                </div>
            ) : (
                <div className="preview-container">
                    <div className="preview-image-wrapper">
                        <img src={preview} alt="Preview" className="preview-image" />
                    </div>
                    <div className="preview-actions">
                        <Button variant="ghost" icon={<X size={16} />} onClick={() => { setImage(null); setPreview(null); }}>
                            Retake
                        </Button>
                        <Button variant="primary" icon={<Check size={16} />} onClick={handleConfirm}>
                            Confirm & Analyze
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
