export const API_BASE_URL = 'http://localhost:5000/api';

import axios from 'axios';
export const API_Instance = axios.create({
    baseURL: API_BASE_URL,
    headers: {  'Content-Type': 'application/json' },
});