import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach JWT token on every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('juresto_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function signup(username, email, password) {
  const { data } = await API.post('/auth/signup', { username, email, password });
  return data;
}

export async function login(email, password) {
  const { data } = await API.post('/auth/login', { email, password });
  return data;
}

export async function submitOrder(items) {
  const orderId = Date.now().toString();
  await API.post('/orders', { orderId, items });
  return orderId;
}

export async function fetchOrders(period = 'daily') {
  const { data } = await API.get(`/orders?period=${period}`);
  return data;
}
