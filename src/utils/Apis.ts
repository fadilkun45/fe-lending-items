import axios, { type InternalAxiosRequestConfig } from "axios";
import { cookies } from "./cookies";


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

AxiosHandler.interceptors.response.use((response) => {
    return response
}, (error) => {

    if (error.response?.status === 401 && window.location.pathname !== '/login') {
        cookies.deleteCookie(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)
        window.location.href = '/login'
    }

    return Promise.reject(error)
})


AxiosHandler.interceptors.request.use((config: AxiosCustomConfig) => {
    const token = cookies.getCookie(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)

    if (token && !config.skipAuth) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
}, (error) => {
    return Promise.reject(error)
})


const Apis = {
    Get: (url: string, params = {}, config = {}) => AxiosHandler.get(url, { params, ...config }).then((res) => res.data),
    Post: (url: string, data = {}, config = {}) => AxiosHandler.post(url, data, config).then((res) => res.data),
    Put: (url: string, data = {}, config = {}) => AxiosHandler.put(url, data, config).then((res) => res.data),
    Delete: (url: string, data = {}, config = {}) => AxiosHandler.delete(url, { data, ...config }).then((res) => res.data),
    Patch: (url: string, data = {}, config = {}) => AxiosHandler.patch(url, data, config).then((res) => res.data),
}


export default Apis
