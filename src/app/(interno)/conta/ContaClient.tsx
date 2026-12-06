"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import type { UpdateAccountRequest } from "@/services/auth.service";
import { listarObras, Obra } from "@/services/obras";
import Link from "next/link";
import styles from "./ContaClient.module.css";
import {comCartaz} from '@/data/cartazes';

interface ContaClientProps {
    obrasConcluidas: string[] | null;
}

async function carregarObrasConcluidas(ids: string[]): Promise<Obra[]> {
    const limite = 50;
    const primeiraPagina = await listarObras({ pagina: 1, limite });
    const todasObras = [...primeiraPagina.dados];

    for (let pagina = 2; pagina <= primeiraPagina.totalPaginas; pagina += 1) {
        const resposta = await listarObras({ pagina, limite });
        todasObras.push(...resposta.dados);
    }
    const idConcluidos = new Set(ids);
    return todasObras.filter((obra) => idConcluidos.has(obra.id)).map(comCartaz);
}

export default function ContaClient({ obrasConcluidas }: ContaClientProps) {
    const { account, hasPermission, updateAccount } = useAuth();
    const podeEditar = hasPermission("conta:editar_propria");

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const [obras, setObras] = useState<Obra[]>([]);
    const [carregandoObras, setCarregandoObras] = useState(false);
    const [erroObras, setErroObras] = useState("");

    useEffect(() => {
        if (!account) return;

        setNome(account.nome);
        setEmail(account.email);
    }, [account]);

    useEffect(() => {
        let cancelado = false;

        if (!obrasConcluidas || obrasConcluidas.length === 0) {
            setObras([]);
            setErroObras("");
            setCarregandoObras(false);

            return () => {
                cancelado = true;
            };
        }

        setCarregandoObras(true);
        setErroObras("");

        carregarObrasConcluidas(obrasConcluidas)
            .then((obrasEncontradas) => {
                if (!cancelado) {
                    setObras(obrasEncontradas);
                }
            })
            .catch(() => {
                if (!cancelado) {
                    setObras([]);
                    setErroObras("Não foi possível carregar os dados das obras.");
                }
            })
            .finally(() => {
                if (!cancelado) {
                    setCarregandoObras(false);
                }
            });

        return () => {
            cancelado = true;
        };
    }, [obrasConcluidas]);

    if (!account) {
        return (
            <main className={styles.container}>
                <p className={styles.stateBox} aria-live="polite">
                    Carregando dados da conta...
                </p>
            </main>
        );
    }

    const conta = account;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setErro("");
        setSucesso("");

        const dados: UpdateAccountRequest = {};
        const nomeAtualizado = nome.trim();
        const emailAtualizado = email.trim().toLowerCase();

        if (nomeAtualizado !== conta.nome) dados.nome = nomeAtualizado;
        if (emailAtualizado !== conta.email) dados.email = emailAtualizado;

        if (Object.keys(dados).length === 0) {
            setSucesso("Não há alterações para salvar.");
            return;
        }

        setSalvando(true);

        try {
            await updateAccount(dados);
            setSucesso("Dados atualizados com sucesso.");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 409) {
                setErro("Já existe uma conta com esse e-mail.");
            } else if (axios.isAxiosError(error) && error.response?.status === 400) {
                setErro("Confira o nome e o e-mail informados.");
            } else {
                setErro("Não foi possível atualizar sua conta. Tente novamente.");
            }
        } finally {
            setSalvando(false);
        }
    }

    return (
        <main className={styles.container}>
            <header className={styles.pageHeader}>
                <div>
                    <span className={styles.eyebrow}>Área do Usuário</span>
                    <h1 className={styles.title}>Minha conta</h1>

                    <div className={styles.badgesRow}>
                        {conta.perfis.map((perfil) => (
                            <span key={perfil} className={styles.badgeProfile}>
                                {perfil}
                            </span>
                        ))}

                        <span
                            className={
                                conta.ativo ? styles.badgeActive : styles.badgeInactive
                            }
                        >
                            {conta.ativo ? "● Ativa" : "○ Inativa"}
                        </span>
                    </div>
                </div>

                <Link href="/conta/comentarios" className={styles.commentsLink}>
                    Meus comentários →
                </Link>
            </header>

            <section className={styles.card} aria-labelledby="titulo-dados-conta">
                <h2 id="titulo-dados-conta" className={styles.sectionTitle}>
                    Dados pessoais
                </h2>
                <p className={styles.sectionDescription}>
                    Gerencie seu nome de exibição e o endereço de e-mail da sua conta.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className={styles.formGrid}>
                        <div className={styles.field}>
                            <label htmlFor="nome">Nome</label>
                            <input
                                id="nome"
                                name="nome"
                                autoComplete="name"
                                value={nome}
                                onChange={(event) => setNome(event.target.value)}
                                minLength={2}
                                maxLength={160}
                                required
                                readOnly={!podeEditar}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="email">E-mail</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                maxLength={254}
                                required
                                readOnly={!podeEditar}
                            />
                        </div>
                    </div>

                    {erro && (
                        <p className={styles.alertError} role="alert">
                            {erro}
                        </p>
                    )}
                    {sucesso && (
                        <p className={styles.alertSuccess} role="status">
                            {sucesso}
                        </p>
                    )}

                    {podeEditar && (
                        <div className={styles.cardActions}>
                            <button
                                type="submit"
                                disabled={salvando}
                                className={styles.btnPrimary}
                            >
                                {salvando ? "Salvando..." : "Salvar alterações"}
                            </button>
                        </div>
                    )}
                </form>
            </section>

            <section aria-labelledby="obras-concluidas">
                <div className={styles.worksHeader}>
                    <h2 id="obras-concluidas" className={styles.sectionTitle}>
                        Obras Concluídas
                    </h2>

                    {obrasConcluidas && obrasConcluidas.length > 0 && (
                        <span className={styles.worksCounter}>
                            ✓ {obrasConcluidas.length}{" "}
                            {obrasConcluidas.length === 1
                                ? "obra assistida"
                                : "obras assistidas"}
                        </span>
                    )}
                </div>

                {obrasConcluidas === null ? (
                    <p className={styles.alertError} role="alert">
                        Não foi possível carregar seu progresso.
                    </p>
                ) : obrasConcluidas.length === 0 ? (
                    <p className={styles.stateBox}>
                        Você ainda não concluiu nenhuma obra. Explore o catálogo ou o mapa
                        para marcar suas primeiras etapas!
                    </p>
                ) : carregandoObras ? (
                    <p className={styles.stateBox} aria-live="polite">
                        Carregando obras concluídas...
                    </p>
                ) : erroObras ? (
                    <p className={styles.alertError} role="alert">
                        {erroObras}
                    </p>
                ) : obras.length === 0 ? (
                    <p className={styles.stateBox}>
                        Não foi possível localizar essas obras no catálogo.
                    </p>
                ) : (
                    <ul className={styles.worksGrid}>
                        {obras.map((obra) => (
                            <li key={obra.id} className={styles.workCard}>
                                <div className={styles.posterWrapper}>
                                    {obra.imagemUrl ? (
                                        <img
                                            src={obra.imagemUrl}
                                            alt={`Capa de ${obra.titulo}`}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className={styles.posterFallback}>
                                            <span
                                                className={styles.posterFallbackIcon}
                                                aria-hidden="true"
                                            >
                                                🎬
                                            </span>
                                            <span className={styles.posterFallbackText}>
                                                Capa indisponível
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className={styles.workInfo}>
                                    <h3 className={styles.workTitle}>{obra.titulo}</h3>
                                    <p className={styles.workMeta}>
                                        <span>{obra.anoLancamento}</span>
                                        <span className={styles.workDoneTag}>✓ Assistida</span>
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}