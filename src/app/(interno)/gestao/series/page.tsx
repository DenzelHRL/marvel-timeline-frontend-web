"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DataTable, type Coluna } from "@/components/DataTable";
import { useAuth } from "@/contexts/AuthContext";
import {
  alterarStatusSerie,
  atualizarSerie,
  criarSerie,
  listarSeries,
  type Serie,
} from "@/services/series";
import styles from "./series.module.css";

const colunas: Coluna<Serie>[] = [
  { key: "titulo", header: "Titulo" },
  { key: "slug", header: "Slug" },
  { key: "status", header: "Status" },
];

export default function GestaoSeriesPage() {
  const { hasPermission } = useAuth();
  const podeEditar = hasPermission("series:editar");

  const [lista, setLista] = useState<Serie[]>([]);
  const [rascunhos, setRascunhos] = useState<Serie[]>([]);
  const [busca, setBusca] = useState("");
  const [pag, setPag] = useState(1);
  const [totalPag, setTotalPag] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [erroAcao, setErroAcao] = useState("");

  const [nova, setNova] = useState(false);
  const [editando, setEditando] = useState<Serie | null>(null);
  const [titulo, setTitulo] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [erroForm, setErroForm] = useState("");
  const [alvo, setAlvo] = useState<{
    serie: Serie;
    status: "PUBLICADA" | "ARQUIVADA";
  } | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (!podeEditar) {
      setCarregando(false);
      return;
    }

    async function pegarSeries() {
      setCarregando(true);
      setErro("");
      try {
        const res = await listarSeries({
          titulo: busca.trim() || undefined,
          pagina: pag,
          limite: 10,
        });
        setLista(res.dados);
        setTotalPag(res.totalPaginas);
      } catch {
        setErro("Erro ao buscar series");
      }
      setCarregando(false);
    }

    pegarSeries();
  }, [podeEditar, busca, pag, reload]);

  function abrirNova() {
    setEditando(null);
    setTitulo("");
    setSlug("");
    setDesc("");
    setErroForm("");
    setNova(!nova);
  }

  function abrirEdicao(item: Serie) {
    setEditando(item);
    setTitulo(item.titulo);
    setSlug(item.slug);
    setDesc(item.descricao);
    setErroForm("");
    setNova(true);
  }

  async function criar(e: FormEvent) {
    e.preventDefault();
    setErroForm("");

    if (!titulo.trim() || !slug.trim() || !desc.trim()) {
      setErroForm("Preencha tudo");
      return;
    }

    try {
      const dados = {
        titulo: titulo.trim(),
        slug: slug.trim(),
        descricao: desc.trim(),
      };

      if (editando) {
        const att = await atualizarSerie(editando.id, dados);
        setRascunhos(rascunhos.map((s) => (s.id === att.id ? att : s)));
        setReload(reload + 1);
      } else {
        const criada = await criarSerie(dados);
        setRascunhos([criada, ...rascunhos]);
      }

      setTitulo("");
      setSlug("");
      setDesc("");
      setEditando(null);
      setNova(false);
    } catch {
      setErroForm("Nao foi possivel salvar");
    }
  }

  async function confirmarStatus() {
    if (!alvo) return;
    setErroAcao("");
    try {
      await alterarStatusSerie(alvo.serie.id, alvo.status);
      setRascunhos(rascunhos.filter((s) => s.id !== alvo.serie.id));
      setAlvo(null);
      setReload(reload + 1);
    } catch {
      setErroAcao("Nao foi possivel mudar o status");
      setAlvo(null);
    }
  }

  if (!podeEditar) {
    return (
      <section className={styles.pagina}>
        <h1>Acesso negado</h1>
        <p>Voce nao pode acessar esta pagina.</p>
      </section>
    );
  }

  return (
    <section className={styles.pagina}>
      <h1>Gestao de series</h1>

      <div className={styles.barra}>
        <button type="button" className={styles.btn} onClick={abrirNova}>
          Nova serie
        </button>

        <Link href="/gestao/obras" className={styles.btnSec}>
          Gerenciar obras
        </Link>

        <input
          type="text"
          placeholder="Buscar por titulo"
          value={busca}
          onChange={(e) => {
            setBusca(e.target.value);
            setPag(1);
          }}
        />
      </div>

      {nova && (
        <form className={styles.form} onSubmit={criar}>
          <input
            placeholder="Titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <input
            placeholder="Slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
          <input
            placeholder="Descricao"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <button type="submit" className={styles.btn}>
            Salvar
          </button>
          {erroForm && <p className={styles.erro}>{erroForm}</p>}
        </form>
      )}

      {carregando && <p>Carregando...</p>}
      {erro && <p className={styles.erro}>{erro}</p>}
      {erroAcao && <p className={styles.erro}>{erroAcao}</p>}

      {!carregando && !erro && (
        <DataTable
          columns={colunas}
          data={[...rascunhos, ...lista]}
          pagina={pag}
          totalPaginas={totalPag}
          onMudarPagina={setPag}
          renderAcoes={(item) => (
            <>
              <button
                type="button"
                className={styles.btnSec}
                onClick={() => abrirEdicao(item)}
              >
                Editar
              </button>{" "}
              {item.status !== "PUBLICADA" && (
                <button
                  type="button"
                  className={styles.btnSec}
                  onClick={() => setAlvo({ serie: item, status: "PUBLICADA" })}
                >
                  Publicar
                </button>
              )}{" "}
              <button
                type="button"
                className={styles.btnSec}
                disabled={item.status === "ARQUIVADA"}
                onClick={() => setAlvo({ serie: item, status: "ARQUIVADA" })}
              >
                Arquivar
              </button>
            </>
          )}
        />
      )}

      <ConfirmDialog
        aberto={alvo !== null}
        titulo={alvo?.status === "PUBLICADA" ? "Publicar serie" : "Arquivar serie"}
        mensagem={`Confirmar acao para "${alvo?.serie.titulo ?? ""}"?`}
        textoConfirmar={alvo?.status === "PUBLICADA" ? "Publicar" : "Arquivar"}
        onCancelar={() => setAlvo(null)}
        onConfirmar={confirmarStatus}
      />
    </section>
  );
}
