import axios from 'axios';

// 🔧 Base configuration
export const api = axios.create({
  baseURL: '/api', // All your MSW handlers start with /api
  headers: {
    'Content-Type': 'application/json',
  },
});