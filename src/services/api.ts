import axios from 'axios';

const BASE_URL = 'https://techeruditestaging.com/projects/plie-api/public/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

export const loginUser = async (email: string, password: string) => {
  const params = new URLSearchParams();
  params.append('email', email);
  params.append('password', password);

  const response = await api.post('/login', params.toString());
  return response.data;
};

export const fetchEventsList = async (token: string) => {
  const response = await api.post('/events-listing', {}, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export default api;
