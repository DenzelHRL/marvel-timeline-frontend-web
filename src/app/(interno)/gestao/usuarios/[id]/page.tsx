"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./DetalheUsuario.module.css";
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

    setCarregandoPerfis(true);
    setErroPerfil("");

    listarPerfisAdmin()
      .then((resposta) => {
        if (!cancelado) {
          setPerfis(resposta.dados);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setErroPerfil("Não foi possível carregar os perfis disponíveis.");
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
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        setErro("Confira o nome e o e-mail informados.");
      } else {
        setErro("Não foi possível atualizar os dados. Tente novamente.");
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
      <main className={styles.container}>
        <section className={styles.card}>
          <span className={styles.eyebrow}>Acesso restrito</span>
          <h1 className={styles.title}>Dados do usuário</h1>
          <p className={styles.alertError} role="alert">
            Você não tem permissão para consultar usuários.
          </p>
          <Link href="/obras" className={styles.btnPrimary}>
            Voltar ao catálogo
          </Link>
        </section>
      </main>
    );
  }

  if (carregando) {
    return (
      <main className={styles.container}>
        <p className={styles.loadingState} aria-live="polite">
          Carregando usuário...
        </p>
      </main>
    );
  }

  if (!usuario) {
    return (
      <main className={styles.container}>
        <nav className={styles.topNav}>
          <Link href="/gestao/usuarios" className={styles.backLink}>
            ← Voltar à lista
          </Link>
        </nav>

        <section className={styles.card}>
          <p className={styles.alertError} role="alert">
            {erro || "Usuário não encontrado."}
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <nav className={styles.topNav}>
        <Link href="/gestao/usuarios" className={styles.backLink}>
          ← Voltar à lista
        </Link>
      </nav>

      <header className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>Administração · Conta</span>
          <h1 className={styles.title}>Dados do usuário</h1>
        </div>

        <span
          className={usuario.ativo ? styles.badgeActive : styles.badgeInactive}
        >
          {usuario.ativo ? "● Status: Ativa" : "○ Status: Inativa"}
        </span>
      </header>

      {/* Card 1: Dados cadastrais */}
      <section className={styles.card} aria-labelledby="titulo-dados-basicos">
        <h2 id="titulo-dados-basicos" className={styles.cardTitle}>
          Informações cadastrais
        </h2>
        <p className={styles.cardDescription}>
          Visualize ou atualize o nome de exibição e o e-mail vinculado à
          conta.
        </p>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.field}>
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
            </div>

            <div className={styles.field}>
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
            </div>
          </div>

          {erro && (
            <div style={{ marginTop: "1rem" }}>
              <p className={styles.alertError} role="alert">
                {erro}
              </p>
            </div>
          )}

          {sucesso && (
            <div style={{ marginTop: "1rem" }}>
              <p className={styles.alertSuccess} role="status">
                {sucesso}
              </p>
            </div>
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

      {/* Cards 2 e 3: Gestão de Perfis */}
      {(podeAtribuirPerfil || podeRevogarPerfil) && (
        <div className={styles.profilesGrid}>
          {podeAtribuirPerfil && (
            <section className={styles.card} aria-labelledby="titulo-perfis">
              <h2 id="titulo-perfis" className={styles.cardTitle}>
                Atribuir perfil
              </h2>
              <p className={styles.cardDescription}>
                Adicione um nível de permissão ao usuário selecionado.
              </p>

              {carregandoPerfis ? (
                <p className={styles.loadingState}>Carregando perfis...</p>
              ) : (
                <div className={styles.stackForm}>
                  <div className={styles.field}>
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
                        <option key={perfil.id} value={perfil.id}>
                          {perfil.codigo} — {perfil.descricao}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleAtribuirPerfil()}
                    disabled={!perfilSelecionado || atribuindoPerfil}
                    className={styles.btnPrimary}
                  >
                    {atribuindoPerfil ? "Atribuindo..." : "Atribuir perfil"}
                  </button>
                </div>
              )}

              {erroPerfil && (
                <div style={{ marginTop: "1rem" }}>
                  <p className={styles.alertError} role="alert">
                    {erroPerfil}
                  </p>
                </div>
              )}

              {sucessoPerfil && (
                <div style={{ marginTop: "1rem" }}>
                  <p className={styles.alertSuccess} role="status">
                    {sucessoPerfil}
                  </p>
                </div>
              )}
            </section>
          )}

          {podeRevogarPerfil && (
            <section
              className={styles.card}
              aria-labelledby="titulo-remover-perfil"
            >
              <h2 id="titulo-remover-perfil" className={styles.cardTitle}>
                Remover perfil
              </h2>
              <p className={styles.cardDescription}>
                Revogue um perfil de acesso atualmente associado a esta conta.
              </p>

              <div className={styles.stackForm}>
                <div className={styles.field}>
                  <label htmlFor="perfil-remover">Perfil</label>
                  <select
                    id="perfil-remover"
                    value={perfilParaRemover}
                    onChange={(event) =>
                      setPerfilParaRemover(event.target.value)
                    }
                    disabled={carregandoPerfis || removendoPerfil}
                  >
                    <option value="">Selecione um perfil</option>
                    {perfis.map((perfil) => (
                      <option key={perfil.id} value={perfil.id}>
                        {perfil.codigo} — {perfil.descricao}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => void handleRemoverPerfil()}
                  disabled={!perfilParaRemover || removendoPerfil}
                  className={styles.btnDanger}
                >
                  {removendoPerfil ? "Removendo..." : "Remover perfil"}
                </button>
              </div>

              {erroRemocaoPerfil && (
                <div style={{ marginTop: "1rem" }}>
                  <p className={styles.alertError} role="alert">
                    {erroRemocaoPerfil}
                  </p>
                </div>
              )}

              {sucessoRemocaoPerfil && (
                <div style={{ marginTop: "1rem" }}>
                  <p className={styles.alertSuccess} role="status">
                    {sucessoRemocaoPerfil}
                  </p>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </main>
  );
}