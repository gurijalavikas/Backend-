import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/ui/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/Layout/AppLayout';

// Onboarding
import WelcomePage from './pages/onboarding/WelcomePage';
import OnboardingPage from './pages/onboarding/OnboardingPage';

// Auth
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import VerificationCodePage from './pages/auth/VerificationCodePage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import CompleteProfilePage from './pages/auth/CompleteProfilePage';

// Dashboard
import DashboardPage from './pages/dashboard/DashboardPage';

// Patients
import PatientListPage from './pages/patients/PatientListPage';
import AddPatientPage from './pages/patients/AddPatientPage';
import PatientProfilePage from './pages/patients/PatientProfilePage';

// Analysis
import CaptureGuidelinesPage from './pages/analysis/CaptureGuidelinesPage';
import ImageUploadPage from './pages/analysis/ImageUploadPage';
import ImageProcessingPage from './pages/analysis/ImageProcessingPage';
import AIAnalysisPage from './pages/analysis/AIAnalysisPage';
import FeatureDetectionPage from './pages/analysis/FeatureDetectionPage';
import ContactMappingPage from './pages/analysis/ContactMappingPage';
import DetailedAnalysisPage from './pages/analysis/DetailedAnalysisPage';
import FinalResultPage from './pages/analysis/FinalResultPage';
import DownloadReportPage from './pages/analysis/DownloadReportPage';
import ShareReportPage from './pages/analysis/ShareReportPage';

// Reports
import ReportsPage from './pages/reports/ReportsPage';
import CaseArchivePage from './pages/reports/CaseArchivePage';

// Settings
import SettingsPage from './pages/settings/SettingsPage';
import ProfileAccountPage from './pages/settings/ProfileAccountPage';
import PrivacySecurityPage from './pages/settings/PrivacySecurityPage';
import ChangePasswordPage from './pages/settings/ChangePasswordPage';
import HelpSupportPage from './pages/settings/HelpSupportPage';
import AboutAppPage from './pages/settings/AboutAppPage';

// Other
import NotificationsPage from './pages/NotificationsPage';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ToastProvider>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Navigate to="/welcome" replace />} />
                        <Route path="/welcome" element={<WelcomePage />} />
                        <Route path="/onboarding" element={<OnboardingPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignUpPage />} />
                        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                        <Route path="/verify-otp" element={<VerificationCodePage />} />
                        <Route path="/reset-password" element={<ResetPasswordPage />} />

                        {/* Protected: Complete Profile (no sidebar) */}
                        <Route path="/complete-profile" element={
                            <ProtectedRoute><CompleteProfilePage /></ProtectedRoute>
                        } />

                        {/* Protected Routes with App Layout */}
                        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                            <Route path="/dashboard" element={<DashboardPage />} />

                            {/* Patients */}
                            <Route path="/patients" element={<PatientListPage />} />
                            <Route path="/patients/add" element={<AddPatientPage />} />
                            <Route path="/patients/:id" element={<PatientProfilePage />} />

                            {/* Analysis Pipeline */}
                            <Route path="/capture-guidelines" element={<CaptureGuidelinesPage />} />
                            <Route path="/image-upload" element={<ImageUploadPage />} />
                            <Route path="/image-processing" element={<ImageProcessingPage />} />
                            <Route path="/ai-analysis" element={<AIAnalysisPage />} />
                            <Route path="/feature-detection" element={<FeatureDetectionPage />} />
                            <Route path="/contact-mapping" element={<ContactMappingPage />} />
                            <Route path="/detailed-analysis" element={<DetailedAnalysisPage />} />
                            <Route path="/final-result" element={<FinalResultPage />} />
                            <Route path="/download-report" element={<DownloadReportPage />} />
                            <Route path="/share-report" element={<ShareReportPage />} />

                            {/* Reports */}
                            <Route path="/reports" element={<ReportsPage />} />
                            <Route path="/case-archive" element={<CaseArchivePage />} />

                            {/* Settings */}
                            <Route path="/settings" element={<SettingsPage />} />
                            <Route path="/settings/profile" element={<ProfileAccountPage />} />
                            <Route path="/settings/privacy" element={<PrivacySecurityPage />} />
                            <Route path="/settings/change-password" element={<ChangePasswordPage />} />
                            <Route path="/settings/help" element={<HelpSupportPage />} />
                            <Route path="/settings/about" element={<AboutAppPage />} />

                            {/* Other */}
                            <Route path="/notifications" element={<NotificationsPage />} />
                        </Route>

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/welcome" replace />} />
                    </Routes>
                </ToastProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
