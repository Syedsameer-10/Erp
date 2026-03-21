import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
});

// Add a request interceptor to attach the token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export interface StudentData {
    _id?: string;
    name: string;
    grade: string;
    status: 'Active' | 'Inactive' | 'Warning';
    email: string;
    phone: string;
}

// Auth API
export const loginUser = async (email: string, password: string) => {
    const response = await api.post('/users/login', { email, password });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const googleLogin = async (token: string) => {
    const response = await api.post('/users/google', { token });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const getMe = async () => {
    const response = await api.get('/users/me');
    return response.data;
};

// Fetch all students
export const fetchStudents = async () => {
    const response = await api.get('/students');
    return response.data;
};

// Create new student
export const createStudent = async (studentData: StudentData) => {
    const response = await api.post('/students', studentData);
    return response.data;
};

// Delete student
export const deleteStudent = async (id: string) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
};

export default api;
