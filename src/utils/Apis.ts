import axios, { type InternalAxiosRequestConfig } from "axios";


interface AxiosCustomConfig extends InternalAxiosRequestConfig {
    skipAuth?: boolean;
}


const AxiosHandler = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json"
    }
})

axios.interceptors.response.use((response) => {
    return response
}, (error) => {

    if (error.response?.status === 401) {
        localStorage.removeItem(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)
        window.location.href = '/login'
    }

    return Promise.reject(error)
})


AxiosHandler.interceptors.request.use((config: AxiosCustomConfig) => {
    const token = localStorage.getItem(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)

    if (token && !config.skipAuth) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
}, (error) => {
    return Promise.reject(error)
})


const Apis = {
    Get: (url: string, params = {}, config = {}) => AxiosHandler.get(url, { params, ...config }),
    Post: (url: string, data = {}, config = {}) => AxiosHandler.post(url, { data, ...config }),
    Put: (url: string, data = {}, config = {}) => AxiosHandler.put(url, { data, ...config }),
    Delete: (url: string, data = {}, config = {}) => AxiosHandler.delete(url, { data, ...config }),
    Patch: (url: string, data = {}, config = {}) => AxiosHandler.patch(url, { data, ...config }),
}


export default Apis