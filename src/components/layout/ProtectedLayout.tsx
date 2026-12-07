"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./ProtectedLayout.module.css";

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
            <header className={styles.cabecalho}>
                <div className={styles.conteudo}>
                    <Link href="/obras" className={styles.marca}>Marvel Timeline</Link>

                    <nav className={styles.navegacao} aria-label="Navegação principal">
                        <Link href="/obras" aria-current={pathname === "/obras" ? "page" : undefined}>
                            Catálogo
                        </Link>
                        <Link href="/mapa" aria-current={pathname === "/mapa" ? "page" : undefined}>
                            Mapa
                        </Link>
                        <Link
                            href="/personagens"
                            aria-current={pathname === "/personagens" ? "page" : undefined}
                            >
                            Personagens
                        </Link>
                    </nav>

                    <div className={styles.conta}>
                        <Link
                            href="/conta"
                            className={styles.linkConta}
                            aria-label={`Abrir conta de ${account?.nome}`}
                        >
                            {account?.nome}
                        </Link>
                        <button type="button" className={styles.sair} onClick={handleLogout}>
                            Sair
                        </button>
                    </div>
                </div>
            </header>

            <main>{children}</main>
        </>
    );
}
