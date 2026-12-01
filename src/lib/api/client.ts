import axios from "axios";

export const api = axios.create({
    baseURL: "/api/p1",
    headers:{"Content-Type": "application/json"}
});

api.interceptors.request.use((config) => {
    if(typeof window !== "undefined"){
        const token = window.sessionStorage.getItem("accessToken");

        if(token){
            config.headers.Authorization = `Bearer ${token}`; 
        }
    }

    return config;
});