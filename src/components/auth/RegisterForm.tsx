"use client";

import { useState, type SubmitEvent } from "react";
import axios from "axios";
import Link from "next/link";
import { authService } from "@/services/auth.service";
import styles from "./LoginForm.module.css";
import { DoomsdayLogo } from "./DoomsdayLogo";

export function RegisterForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [cadastrado, setCadastrado] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setEnviando(true);

    try {
      await authService.register({ nome, email, senha });
      setCadastrado(true);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setErro("Já existe uma conta com esse e-mail.");
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        setErro("Confira o nome, o e-mail e se a senha tem pelo menos 8 caracteres.");
      } else {
        setErro("Não foi possível criar a conta. Tente novamente.");
      }
    } finally {
      setEnviando(false);
    }
  }

  if (cadastrado) {
    return (
      <main className={styles.page}>
        <section className={styles.card}>
          <h1>Cadastro concluído</h1>
          <p className={styles.subtitle}>
            Sua conta foi criada. Agora você pode entrar.
          </p>
          <Link className={styles.submit} href="/login">
            Ir para o login
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>

        <div className={styles.logo}><DoomsdayLogo /></div>
        <p className={styles.brandInCard}>Marvel Timeline</p>
        <h1>Criar conta</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              name="nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              name="senha"
              type="password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          {erro && <p className={styles.error} role="alert">{erro}</p>}

          <button className={styles.submit} type="submit" disabled={enviando}>
            {enviando ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <p className={styles.footerLink}>
          Já tem conta?{" "}
          <Link href="/login">Entrar</Link></p>
      </section>
    </main>
  );
}