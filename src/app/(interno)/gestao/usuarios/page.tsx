"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { DataTable, type Coluna } from "@/components/DataTable";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import styles from "./GestaoUsuarios.module.css";

import {
  listarUsuariosAdmin,
  alterarStatusUsuario,
  type UsuarioAdmin,
} from "@/services/usuarios-admin";

type LinhaUsuario = {
  id: string;
  nome: string;
  email: string;
  situacao: string;
  criadoEm: string;
  ativo: boolean;
};

const colunas: Coluna<LinhaUsuario>[] = [
  { key: "nome", header: "Nome" },
  { key: "email", header: "E-mail" },
  { key: "situacao", header: "Situação" },
  { key: "criadoEm", header: "Criado em" },
];

function formatarData(dataIso: string): string {
  const data = new Date(dataIso);

  if (Number.isNaN(data.getTime())) {
    return "-";
  }

  return data.toLocaleDateString("pt-BR");
}

export default function GestaoUsuariosPage() {
  const { hasPermission } = useAuth();
  const podeConsultar = hasPermission("usuarios:consultar_todos");
  const podeAlterarStatus = hasPermission("usuarios:alterar_status");
  const podeEditarUsuario = hasPermission("usuarios:editar");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [filtrosAplicados, setFiltrosAplicados] = useState({
    nome: "",
    email: "",
  });

  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [salvandoStatus, setSalvandoStatus] = useState(false);
  const [erroAcao, setErroAcao] = useState("");

  useEffect(() => {
    let cancelado = false;

    if (!podeConsultar) {
      setCarregando(false);
      return;
    }

    setCarregando(true);
    setErro("");

    listarUsuariosAdmin({
      nome: filtrosAplicados.nome || undefined,
      email: filtrosAplicados.email || undefined,
      pagina,
      limite: 20,
    })
      .then((resposta) => {
        if (cancelado) return;

        setUsuarios(resposta.dados);
        setTotal(resposta.total);
        setTotalPaginas(resposta.totalPaginas);
      })
      .catch(() => {
        if (cancelado) return;

        setUsuarios([]);
        setErro("Não foi possível carregar os usuários.");
      })
      .finally(() => {
        if (!cancelado) {
          setCarregando(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, [podeConsultar, filtrosAplicados, pagina]);

  function handleBuscar(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setPagina(1);
    setFiltrosAplicados({
      nome: nome.trim(),
      email: email.trim(),
    });
  }

  function handleLimparFiltros() {
    setNome("");
    setEmail("");
    setPagina(1);
    setFiltrosAplicados({ nome: "", email: "" });
  }

  async function handleAlterarStatus(usuario: LinhaUsuario) {
    const novoStatus = !usuario.ativo;
    setErroAcao("");
    setSalvandoStatus(true);

    try {
      await alterarStatusUsuario(usuario.id, novoStatus);

      setUsuarios((atuais) =>
        atuais.map((item) =>
          item.id === usuario.id ? { ...item, ativo: novoStatus } : item,
        ),
      );
    } catch {
      setErroAcao(
        `Não foi possível ${novoStatus ? "ativar" : "desativar"} ${usuario.nome}.`,
      );
    } finally {
      setSalvandoStatus(false);
    }
  }

  if (!podeConsultar) {
    return (
      <main className={styles.container}>
        <section className={styles.deniedCard}>
          <span className={styles.eyebrow}>Acesso restrito</span>
          <h1>Gestão de usuários</h1>
          <p role="alert">Você não tem permissão para consultar usuários.</p>
          <Link href="/obras" className={styles.btnPrimary}>
            Voltar ao catálogo
          </Link>
        </section>
      </main>
    );
  }

  const linhas: LinhaUsuario[] = usuarios.map((usuario) => ({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    situacao: usuario.ativo ? "● Ativa" : "○ Inativa",
    criadoEm: formatarData(usuario.criadoEm),
    ativo: usuario.ativo,
  }));

  return (
    <main className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>Administração</span>
          <h1 className={styles.title}>Gestão de usuários</h1>
        </div>

        <p className={styles.counter}>{total} usuário(s) encontrado(s)</p>
      </header>

      <form className={styles.filterBar} onSubmit={handleBuscar}>
        <div className={styles.filterField}>
          <label htmlFor="filtro-nome">Nome</label>
          <input
            id="filtro-nome"
            placeholder="Buscar por nome..."
            value={nome}
            onChange={(event) => setNome(event.target.value)}
          />
        </div>

        <div className={styles.filterField}>
          <label htmlFor="filtro-email">E-mail</label>
          <input
            id="filtro-email"
            type="email"
            placeholder="Buscar por e-mail..."
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className={styles.filterActions}>
          <button
            className={styles.btnPrimary}
            type="submit"
            disabled={carregando}
          >
            Buscar
          </button>
          <button
            className={styles.btnSecondary}
            type="button"
            onClick={handleLimparFiltros}
          >
            Limpar filtros
          </button>
        </div>
      </form>

      {carregando && (
        <p className={styles.loadingState} aria-live="polite">
          Carregando usuários...
        </p>
      )}

      {erro && (
        <p className={styles.alertError} role="alert">
          {erro}
        </p>
      )}

      {erroAcao && (
        <p className={styles.alertError} role="alert">
          {erroAcao}
        </p>
      )}

      {!carregando && !erro && (
        <DataTable
          columns={colunas}
          data={linhas}
          pagina={pagina}
          totalPaginas={totalPaginas}
          onMudarPagina={setPagina}
          renderAcoes={
            podeEditarUsuario || podeAlterarStatus
              ? (usuario) => (
                  <div className={styles.rowActions}>
                    {podeEditarUsuario && (
                      <Link
                        href={`/gestao/usuarios/${usuario.id}`}
                        className={styles.actionEdit}
                      >
                        Editar
                      </Link>
                    )}

                    {podeAlterarStatus && (
                      <button
                        type="button"
                        onClick={() => void handleAlterarStatus(usuario)}
                        disabled={salvandoStatus}
                        className={`${styles.actionToggle} ${
                          usuario.ativo
                            ? styles.actionDeactivate
                            : styles.actionActivate
                        }`}
                      >
                        {usuario.ativo ? "Desativar" : "Ativar"}
                      </button>
                    )}
                  </div>
                )
              : undefined
          }
        />
      )}
    </main>
  );
}