import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ArrowLeft, Download, Share2, FileText } from 'lucide-react';
import './AnalysisPages.css';

export default function DownloadReportPage() {
    const navigate = useNavigate();
    const handleDownload = () => {
        alert('Report downloaded! (PDF generation would be integrated here)');
        navigate('/dashboard');
    };

    return (
        <div className="result-page animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    width: 80, height: 80, borderRadius: 20, background: 'var(--pulse-green-light)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--pulse-green)', marginBottom: 16
                }}>
                    <FileText size={36} />
                </div>
                <h2 style={{ fontWeight: 700 }}>Download Report</h2>
                <p style={{ color: 'var(--slate)', margin: '8px 0 24px' }}>Your analysis report is ready for download</p>
            </div>
            <Button variant="primary" size="lg" fullWidth icon={<Download size={18} />} onClick={handleDownload}>
                Download PDF Report
            </Button>
            <Button variant="outline" fullWidth icon={<Share2 size={16} />} onClick={() => navigate('/share-report')}>
                Share Report Instead
            </Button>
        </div>
    );
}
