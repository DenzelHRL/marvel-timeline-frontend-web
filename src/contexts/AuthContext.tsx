"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authService, type Account } from "@/services/auth.service";

interface AuthContextData {
    account: Account | null;
    permissions: string[];
    isLoading: boolean;
    isAuthenticated: boolean;
    login(email: string, senha: string): Promise<void>;
    logout(): void;
    hasPermission(codigo:string): boolean;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);
const token_key = "accessToken";

export function AuthProvider({children}: {children: ReactNode}) {
    const [account, setAccount] = useState<Account | null>(null);
    const [permissions, setPermissions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const clearSession = useCallback(() => {
        window.sessionStorage.removeItem(token_key);
        setAccount(null);
        setPermissions([]);
    }, []);

    const loadSession = useCallback(async () => {
        const [currentAccount, currentPermissions] = await Promise.all([
            authService.getAccount(),
            authService.getPermissions()
        ]);

        setAccount(currentAccount);
        setPermissions(currentPermissions);
    }, []);

    useEffect(() => {
        const token = window.sessionStorage.getItem(token_key);

        if(!token){
            setIsLoading(false);
            return;
        }

        void loadSession()
            .catch(() => {
                setIsLoading(false);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [clearSession, loadSession]);

    const login = useCallback(
        async(email: string, senha: string) => {
            setIsLoading(true);

            try{
                const response = await authService.login({email,senha});

                window.sessionStorage.setItem(token_key, response.accessToken);

                await loadSession();
            } catch(error){
                clearSession();
                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        [clearSession, loadSession]
    );

    const logout = useCallback(() => {
        clearSession();
    }, [clearSession]);

    const hasPermission = useCallback(
        (codigo: string) => permissions.includes(codigo),
        [permissions],
    );

    const value = useMemo(
        () => ({
            account, 
            permissions,
            isLoading,
            isAuthenticated: account !== null,
            login, 
            logout,
            hasPermission
        }),
        [account, permissions, isLoading,login, logout, hasPermission],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(){
    const context = useContext(AuthContext);

    if(!context){
        throw new Error("useAuth deve ser usado dentro de AuthProvider.");
    }

    return context;
}