"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export function ProtectedLayout({children}: {children:ReactNode}){
    const {account, isAuthenticated, isLoading, logout} = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        if(!isLoading && !isAuthenticated){
            router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        }
    }, [isAuthenticated, isLoading, pathname, router]);

    function handleLogout(){
        logout();
        router.replace("/login");
    }

    if(isLoading || !isAuthenticated){
        return <main aria-live="polite">Verificando sua sessão...</main>
    }

    return(
        <>
            <header>
                <Link href="/obras">Marvel Timeline</Link>

                <nav aria-label="Navegação principal">
                    <Link href="/obras">Catálogo</Link>
                    <Link href="/mapa">Mapa</Link>
                </nav>

                <div>
                    <span>{account?.nome}</span>
                    <button type="button" onClick={handleLogout}>
                        Sair
                    </button>
                </div>
            </header>

            <main>{children}</main>
        </>
    );
}