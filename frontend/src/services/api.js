import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generate venue recommendation
export const generateVenue = async (query) => {
  const response = await api.post('/generate', { query });
  return response.data;
};

// Get event history
export const getHistory = async () => {
  const response = await api.get('/history');
  return response.data;
};

// Delete event from history
export const deleteEvent = async (id) => {
  const response = await api.delete(`/history/${id}`);
  return response.data;
};

export default api;
