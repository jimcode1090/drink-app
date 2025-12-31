import axios from 'axios'
import { API_CONFIG } from '@/constants/api.js'

export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT, // 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
})
