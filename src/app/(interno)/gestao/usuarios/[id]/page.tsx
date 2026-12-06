"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
    atribuirPerfilUsuario,
    buscarUsuarioAdmin,
    listarPerfisAdmin,
    atualizarUsuarioAdmin,
    removerPerfilUsuario,
    type PerfilAdmin,
    type UsuarioAdmin,
} from "@/services/usuarios-admin";

export default function EditarUsuarioPage() {
    const { id } = useParams<{ id: string }>();
    const { hasPermission } = useAuth();

    const podeConsultar = hasPermission("usuarios:consultar_todos");
    const podeEditar = hasPermission("usuarios:editar");
    const podeAtribuirPerfil = hasPermission("acessos:atribuir_perfil");
    const podeRevogarPerfil = hasPermission("acessos:revogar_perfil");

    const [usuario, setUsuario] = useState<UsuarioAdmin | null>(null);
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const [perfis, setPerfis] = useState<PerfilAdmin[]>([]);
    const [perfilSelecionado, setPerfilSelecionado] = useState("");
    const [carregandoPerfis, setCarregandoPerfis] = useState(false);
    const [atribuindoPerfil, setAtribuindoPerfil] = useState(false);
    const [erroPerfil, setErroPerfil] = useState("");
    const [sucessoPerfil, setSucessoPerfil] = useState("");

    const [perfilParaRemover, setPerfilParaRemover] = useState("");
    const [removendoPerfil, setRemovendoPerfil] = useState(false);
    const [erroRemocaoPerfil, setErroRemocaoPerfil] = useState("");
    const [sucessoRemocaoPerfil, setSucessoRemocaoPerfil] = useState("");

    useEffect(() => {
        if (!podeAtribuirPerfil && !podeRevogarPerfil) return;

        let cancelado = false;

        setCarregandoPerfis(false);
        setErroPerfil("");

        listarPerfisAdmin()
            .then((resposta) => {
                if (!cancelado) {
                    setPerfis(resposta.dados);
                }
            })
            .catch(() => {
                if (!cancelado) {
                    setErroPerfil(
                        "Não foi possível carregar os perfis disponíveis.",
                    );
                }
            })
            .finally(() => {
                if (!cancelado) {
                    setCarregandoPerfis(false);
                }
            });

        return () => {
            cancelado = true;
        };
    }, [podeAtribuirPerfil, podeRevogarPerfil]);

    useEffect(() => {
        if (!podeConsultar) {
            setCarregando(false);
            return;
        }

        let cancelado = false;
        setCarregando(true);
        setErro("");

        buscarUsuarioAdmin(id)
            .then((dados) => {
                if (cancelado) return;

                setUsuario(dados);
                setNome(dados.nome);
                setEmail(dados.email);
            })
            .catch(() => {
                if (!cancelado) {
                    setErro("Não foi possível carregar os dados do usuário.");
                }
            })
            .finally(() => {
                if (!cancelado) setCarregando(false);
            });

        return () => {
            cancelado = true;
        };
    }, [id, podeConsultar]);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!usuario) return;

        setErro("");
        setSucesso("");

        const dados: Partial<Pick<UsuarioAdmin, "nome" | "email">> = {};
        const nomeAtualizado = nome.trim();
        const emailAtualizado = email.trim().toLowerCase();

        if (nomeAtualizado !== usuario.nome) dados.nome = nomeAtualizado;
        if (emailAtualizado !== usuario.email) dados.email = emailAtualizado;

        if (Object.keys(dados).length === 0) {
            setSucesso("Não há alterações para salvar.");
            return;
        }

        setSalvando(true);

        try {
            const atualizado = await atualizarUsuarioAdmin(id, dados);
            setUsuario(atualizado);
            setNome(atualizado.nome);
            setEmail(atualizado.email);
            setSucesso("Dados atualizados com sucesso.");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 409) {
                setErro("Já existe uma conta com esse e-mail.");
            } else if (
                axios.isAxiosError(error) &&
                error.response?.status === 400
            ) {
                setErro("Confira o nome e o e-mail informados.");
            } else {
                setErro(
                    "Não foi possível atualizar os dados. Tente novamente.",
                );
            }
        } finally {
            setSalvando(false);
        }
    }

    async function handleAtribuirPerfil() {
        if (!perfilSelecionado) return;

        setErroPerfil("");
        setSucessoPerfil("");
        setAtribuindoPerfil(true);

        try {
            const vinculo = await atribuirPerfilUsuario(id, perfilSelecionado);
            setSucessoPerfil(`Perfil ${vinculo.codigo} atribuído com sucesso.`);
            setPerfilSelecionado("");
        } catch {
            setErroPerfil(
                "Não foi possível atribuir o perfil. Ele pode já estar vinculado ou sua conta pode não ter permissão.",
            );
        } finally {
            setAtribuindoPerfil(false);
        }
    }

    async function handleRemoverPerfil() {
        if (!perfilParaRemover) return;

        const perfil = perfis.find((item) => item.id === perfilParaRemover);
        const codigoPerfil = perfil?.codigo ?? "selecionado";

        if (!window.confirm(`Remover o perfil ${codigoPerfil} desta conta?`)) {
            return;
        }

        setErroRemocaoPerfil("");
        setSucessoRemocaoPerfil("");
        setRemovendoPerfil(true);

        try {
            await removerPerfilUsuario(id, perfilParaRemover);
            setSucessoRemocaoPerfil(`Perfil ${codigoPerfil} removido.`);
            setPerfilParaRemover("");
        } catch {
            setErroRemocaoPerfil(
                "Não foi possível remover o perfil. Ele pode não estar atribuído ou sua conta pode não ter permissão.",
            );
        } finally {
            setRemovendoPerfil(false);
        }
    }

    if (!podeConsultar) {
        return (
            <p role="alert">
                Você não tem permissão para consultar usuários.
            </p>
        );
    }

    if (carregando) {
        return <p aria-live="polite">Carregando usuário...</p>;
    }

    if (!usuario) {
        return (
            <main>
                <p role="alert">{erro || "Usuário não encontrado."}</p>
                <Link href="/gestao/usuarios">Voltar à lista</Link>
            </main>
        );
    }

    return (
        <main>
            <Link href="/gestao/usuarios">Voltar à lista</Link>
            <h1>Dados do usuário</h1>
            <p>Status: {usuario.ativo ? "Ativa" : "Inativa"}</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="nome">Nome</label>
                <input
                    id="nome"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    minLength={2}
                    maxLength={160}
                    required
                    readOnly={!podeEditar}
                />

                <label htmlFor="email">E-mail</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    maxLength={254}
                    required
                    readOnly={!podeEditar}
                />

                {erro && <p role="alert">{erro}</p>}
                {sucesso && <p role="status">{sucesso}</p>}

                {podeEditar && (
                    <button type="submit" disabled={salvando}>
                        {salvando ? "Salvando..." : "Salvar alterações"}
                    </button>
                )}

                {podeAtribuirPerfil && (
                    <section aria-labelledby="titulo-perfis">
                        <h2 id="titulo-perfis">Atribuir perfil</h2>

                        {carregandoPerfis ? (
                            <p>Carregando perfis...</p>
                        ) : (
                            <>
                                <label htmlFor="perfil">Perfil disponível</label>
                                <select
                                    id="perfil"
                                    value={perfilSelecionado}
                                    onChange={(event) =>
                                        setPerfilSelecionado(event.target.value)
                                    }
                                >
                                    <option value="">Selecione um perfil</option>
                                    {perfis.map((perfil) => (
                                        <option
                                            key={perfil.id}
                                            value={perfil.id}
                                        >
                                            {perfil.codigo} — {perfil.descricao}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    type="button"
                                    onClick={() =>
                                        void handleAtribuirPerfil()
                                    }
                                    disabled={
                                        !perfilSelecionado || atribuindoPerfil
                                    }
                                >
                                    {atribuindoPerfil
                                        ? "Atribuindo..."
                                        : "Atribuir perfil"}
                                </button>
                            </>
                        )}

                        {erroPerfil && (
                            <p role="alert">{erroPerfil}</p>
                        )}
                        {sucessoPerfil && (
                            <p role="status">{sucessoPerfil}</p>
                        )}
                    </section>
                )}

                {podeRevogarPerfil && (
                    <section aria-labelledby="titulo-remover-perfil">
                        <h2 id="titulo-remover-perfil">Remover perfil</h2>

                        <label htmlFor="perfil-remover">Perfil</label>
                        <select
                            id="perfil-remover"
                            value={perfilParaRemover}
                            onChange={(event) => setPerfilParaRemover(event.target.value)}
                            disabled={carregandoPerfis || removendoPerfil}
                        >
                            <option value="">Selecione um perfil</option>
                            {perfis.map((perfil) => (
                                <option key={perfil.id} value={perfil.id}>
                                    {perfil.codigo} — {perfil.descricao}
                                </option>
                            ))}
                        </select>

                        <button
                            type="button"
                            onClick={() => void handleRemoverPerfil()}
                            disabled={!perfilParaRemover || removendoPerfil}
                        >
                            {removendoPerfil ? "Removendo..." : "Remover perfil"}
                        </button>

                        {erroRemocaoPerfil && (
                            <p role="alert">{erroRemocaoPerfil}</p>
                        )}
                        {sucessoRemocaoPerfil && (
                            <p role="status">{sucessoRemocaoPerfil}</p>
                        )}
                    </section>
                )}
            </form>
        </main>
    );
}