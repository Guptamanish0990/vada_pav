// ===================== src/services/api.js =====================
// In case you later connect a backend (Axios base instance)
import axios from 'axios'
export const api = axios.create({ baseURL: '/api' })