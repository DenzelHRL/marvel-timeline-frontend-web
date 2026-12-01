import axios, { type AxiosError } from "axios";

export const api = axios.create({
    baseURL: "/api/p1",
    headers:{"Content-Type": "application/json"}
});

export const session_expired_event = "auth:session-expired";

api.interceptors.request.use((config) => {
    if(typeof window !== "undefined"){
        const token = window.sessionStorage.getItem("accessToken");

        if(token){
            config.headers.Authorization = `Bearer ${token}`; 
        }
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const url = error.config?.url ?? "";
        const isLoginRequest = url.endsWith("/auth/login");

        if(error.response?.status === 401 && !isLoginRequest && typeof window !== "undefined"){
            const token = window.sessionStorage.getItem("accessToken");

            if(token) {
                window.sessionStorage.removeItem("accessToken");
                window.dispatchEvent(new Event(session_expired_event));
            }
        }

        return Promise.reject(error);
    }
);
