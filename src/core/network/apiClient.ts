import axios, {AxiosInstance, AxiosResponse} from 'axios'
import {ENV} from '../config/env'

const apiClient: AxiosInstance = axios.create({
    baseURL: ENV.TMDB_BASE_URL,
    timeout: 1500,
    headers:  {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ENV.TMDB_API_KEY}`,
    },
    params: {
        language: 'id-ID'
    },
});

//Response interceptor
apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error) => {
        if (error.response) {
            const status = error.response.status;
            if (status === 401) throw new Error('API Key tidak valid');
            if (status === 404) throw new Error('Data tidak ditemukan');
            if (status === 429) throw new Error('Rate limit tercapai, coba lagi nanti');
        }
        throw new error('connection problem, please check your internet')
    }
)

export default apiClient;