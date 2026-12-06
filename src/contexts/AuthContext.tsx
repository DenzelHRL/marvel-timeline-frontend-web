"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { session_expired_event } from "@/lib/api/client";
import { getToken, removeToken, setToken } from "@/lib/auth";
import { 
    authService, 
    type Account,
    type UpdateAccountRequest,
} from "@/services/auth.service";

interface AuthContextData {
    account: Account | null;
    permissions: string[];
    isLoading: boolean;
    isAuthenticated: boolean;
    login(email: string, senha: string): Promise<void>;
    logout(): void;
    hasPermission(codigo:string): boolean;
    updateAccount(dados: UpdateAccountRequest): Promise<Account>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
    const [account, setAccount] = useState<Account | null>(null);
    const [permissions, setPermissions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const clearSession = useCallback(() => {
        removeToken();
        setAccount(null);
        setPermissions([]);
        setIsLoading(false);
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
        function handleSessionExpired(){
            clearSession();
        }

        window.addEventListener(session_expired_event, handleSessionExpired);

        const token = getToken();

        if(!token){
            setIsLoading(false);
        } else {
            void loadSession()
                .catch(() => {
                    if(!getToken()) clearSession();
                })
                .finally(() => setIsLoading(false));
        }

       return () => {
        window.removeEventListener(session_expired_event, handleSessionExpired);
       };
    }, [clearSession, loadSession]);

    const login = useCallback(
        async(email: string, senha: string) => {
            setIsLoading(true);

            try{
                const response = await authService.login({email,senha});

                setToken(response.accessToken);

                await loadSession();
            } catch(error){
                if(!getToken()){
                    clearSession();
                }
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

    const updateAccount = useCallback(
        async (dados: UpdateAccountRequest): Promise<Account> => {
            const contaAtualizada = await authService.updateAccount(dados);
            setAccount(contaAtualizada);
            return contaAtualizada;
        },
        [],
    );
    
    const value = useMemo(
        () => ({
            account, 
            permissions,
            isLoading,
            isAuthenticated: account !== null,
            login, 
            logout,
            hasPermission,
            updateAccount
        }),
        [account, permissions, isLoading,login, logout, hasPermission, updateAccount],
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