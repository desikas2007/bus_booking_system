import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

export const busService = {
  searchBuses: (params) => apiClient.get('/buses/search', { params }),
  getBusSeats: (routeId) => apiClient.get(`/buses/${routeId}/seats`),
  getAllBuses: () => apiClient.get('/buses'),
};

export const bookingService = {
  createBooking: (data) => apiClient.post('/bookings', data),
  getUserBookings: () => apiClient.get('/bookings/my-bookings'),
  cancelBooking: (bookingId) => apiClient.delete(`/bookings/${bookingId}`),
  generateTicket: (bookingId) => apiClient.get(`/bookings/${bookingId}/ticket`, { responseType: 'arraybuffer' }),
  getAllBookings: () => apiClient.get('/bookings'),
};

export const paymentService = {
  createPayment: (data) => apiClient.post('/payments', data),
  getPaymentDetails: (paymentId) => apiClient.get(`/payments/${paymentId}`),
};

export const adminService = {
  addBus: (data) => apiClient.post('/admin/bus', data),
  addRoute: (data) => apiClient.post('/admin/route', data),
  getDashboardStats: () => apiClient.get('/admin/stats'),
  deleteRoute: (routeId) => apiClient.delete(`/admin/route/${routeId}`),
};

export const userService = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
};

export default apiClient;
