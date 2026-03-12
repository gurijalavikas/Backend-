import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Network error';
    console.error('[API Error]', message);
    return Promise.reject({ message });
  }
);

// ============ AUTH APIs ============
export const loginAPI = (email, password) =>
  apiClient.post('/login', { email, password });

export const signUpAPI = (full_name, email, password) =>
  apiClient.post('/signup', { full_name, email, password });

// ============ PROFILE APIs ============
export const getProfileAPI = (userId) =>
  apiClient.get(`/get_profile/${userId}`);

export const updateProfileAPI = (data) =>
  apiClient.post('/update_profile', data);

export const uploadPhotoAPI = (userId, file) => {
  const formData = new FormData();
  formData.append('photo', file);
  formData.append('user_id', userId);
  return apiClient.post('/upload_photo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const getProfilePhotoURL = (imagePath) => {
  if (!imagePath) return null;
  return `${API_BASE_URL}${imagePath}`;
};

// ============ OTP / PASSWORD APIs ============
export const sendOtpAPI = (email) =>
  apiClient.post('/send_otp', { email });

export const verifyOtpAPI = (email, otp) =>
  apiClient.post('/verify_otp', { email, otp });

export const resetPasswordAPI = (email, password, confirm_password) =>
  apiClient.post('/reset_password', { email, password, confirm_password });

export const changePasswordAPI = (user_id, current_password, new_password) =>
  apiClient.post('/change_password', { user_id, current_password, new_password });

// ============ PATIENT APIs ============
export const addPatientAPI = (data) =>
  apiClient.post('/add_patient', data);

export const getPatientsAPI = (doctorId) =>
  apiClient.get(`/get_patients/${doctorId}`);

// ============ DASHBOARD APIs ============
export const getDashboardStatsAPI = (doctorId) =>
  apiClient.get(`/dashboard/stats/${doctorId}`);

// ============ ACCOUNT APIs ============
export const deleteAccountAPI = (userId) =>
  apiClient.delete(`/delete_account/${userId}`);

export default apiClient;
