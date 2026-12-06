"use client";

import { useState, type SubmitEvent } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./LoginForm.module.css";
import { DoomsdayLogo } from "./DoomsdayLogo";

export function LoginForm(){
    const router = useRouter();
    const {login} = useAuth();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        setErro("");
        setEnviando(true);


        try{
            await login(email, senha);
            router.replace("/obras");
        }catch(error){
            if(axios.isAxiosError(error) && error.response?.status === 401){
                setErro("E-mail ou senha inválidos.");
            } else {
                setErro("Não foi possível entrar. Tente novamente.");
            }
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className={styles.page}>
            <header className={styles.header} >
                <Link className={styles.brand} href="/">
                    Marvel Timeline
                </Link>

                <nav className={styles.navigation} aria-label="Navegação principal">
                    <Link href="/obras">Catálogo</Link>
                    <Link href="/mapa">Mapa</Link>
                </nav>
            </header>

            <section className={styles.card} aria-labelledby="login-title">
                <div className={styles.logo}>
                    <DoomsdayLogo />
                </div>

                <p className={styles.brandInCard}>Marvel Timeline</p>
                <h1 id="login-title">Acessar Marvel Timeline</h1>
                <p className={styles.subtitle}>Entre para acompanhar sua trilha cronológica</p>
            
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="nome@exemplo.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required    
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="senha">Senha</label>
                        <div className={styles.passwordInput}>
                            <input
                                id="senha"
                                name="senha"
                                type={mostrarSenha ? "text" : "password"}
                                autoComplete="current-password"
                                value={senha}
                                onChange={(event) => setSenha(event.target.value)}
                                required
                            />

                            <button 
                                className={styles.showPassword}
                                type="button"
                                onClick={() => setMostrarSenha((atual) => !atual)}
                                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                            >
                                {mostrarSenha ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>
                    </div>

                    {erro && (
                        <p className={styles.error} role="alert">
                            {erro}
                        </p>
                    )}

                    <button className={styles.submit} type="submit" disabled={enviando}>
                        {enviando ? "Entrando..." : "Entrar"}
                    </button>
                </form>
                <p className={styles.footerLink}>
                    Ainda não tem conta?{" "}
                    <Link href="/cadastro">Criar conta</Link>
                </p>
            </section>
        </main>
    );
}