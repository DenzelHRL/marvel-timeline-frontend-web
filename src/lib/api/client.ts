
import axios, { type AxiosError } from "axios";
import { getToken } from "@/lib/auth";

export const session_expired_event = "auth:session-expired";

export const api = axios.create({
    baseURL: "/api/p1",
});


api.interceptors.request.use((config) => {
    const token = getToken();

    if (token){
        config.headers.Authorization = `Bearer ${token}`; 
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const url = error.config?.url ?? "";
        const isLoginRequest = url.endsWith("/auth/login");

        if(error.response?.status === 401 && !isLoginRequest && typeof window !== "undefined" && getToken()){
            window.sessionStorage.removeItem("accessToken");
            window.dispatchEvent(new Event(session_expired_event));
        }

        return Promise.reject(error);
    }
);

