"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DataTable, type Coluna } from "@/components/DataTable";
import { FormModalObra, type ObraFormDados } from "@/components/FormModalObra";
import { useAuth } from "@/contexts/AuthContext";
import {
  alterarStatusObra,
  atualizarObra,
  criarObra,
  listarObrasAdmin,
  type Obra,
} from "@/services/obras";
import { listarSeries, type Serie } from "@/services/series";
import styles from "./gestao.module.css";

const colunas: Coluna<Obra>[] = [
  { key: "titulo", header: "Titulo" },
  { key: "tipo", header: "Tipo" },
  { key: "anoLancamento", header: "Ano" },
  { key: "status", header: "Status" },
];

function lerMensagemErro(err: unknown) {
  if (axios.isAxiosError(err)) {
    const msg = err.response?.data?.message;
    if (Array.isArray(msg)) {
      return msg.join(", ");
    }
    if (typeof msg === "string" && msg) {
      return msg;
    }
  }
  return "Nao foi possivel concluir a operacao.";
}

export default function GestaoObrasPage() {
  const { hasPermission } = useAuth();
  const podeEditar = hasPermission("obras:editar");
  const podeCriar = hasPermission("obras:criar");

  const [obras, setObras] = useState<Obra[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const [tipo, setTipo] = useState("");
  const [status, setStatus] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState("");
  const [erroAcao, setErroAcao] = useState("");
  const [recarregar, setRecarregar] = useState(0);

  const [obraParaStatus, setObraParaStatus] = useState<{
    obra: Obra;
    novoStatus: "PUBLICADA" | "ARQUIVADA";
  } | null>(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [obraEmEdicao, setObraEmEdicao] = useState<ObraFormDados | null>(null);

  const limite = 10;

  useEffect(() => {
    if (!podeEditar) {
      setCarregando(false);
      return;
    }

    let cancelado = false;

    async function buscar() {
      setCarregando(true);
      setErroLista("");

      try {
        const res = await listarObrasAdmin({
          tipo: tipo ? (tipo as "FILME" | "TEMPORADA") : undefined,
          status: status
            ? (status as "RASCUNHO" | "PUBLICADA" | "ARQUIVADA")
            : undefined,
          pagina,
          limite,
        });

        if (cancelado) return;

        setObras(res.dados);
        setTotalPaginas(res.totalPaginas);
      } catch (err) {
        if (cancelado) return;
        setErroLista(lerMensagemErro(err));
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    buscar();

    return () => {
      cancelado = true;
    };
  }, [podeEditar, tipo, status, pagina, recarregar]);

  useEffect(() => {
    if (!podeEditar) return;
    listarSeries({ limite: 50 })
      .then((res) => setSeries(res.dados))
      .catch(() => {});
  }, [podeEditar]);

  function abrirNovaObra() {
    setErroAcao("");
    setObraEmEdicao(null);
    setModalAberto(true);
  }

  function abrirEdicao(item: Obra) {
    setErroAcao("");
    setObraEmEdicao({
      id: item.id,
      titulo: item.titulo,
      slug: item.slug,
      tipo: item.tipo,
      anoLancamento: item.anoLancamento,
      resumoSemSpoiler: item.resumoSemSpoiler,
      resumoComSpoiler: item.resumoComSpoiler,
      imagemUrl: item.imagemUrl || "",
      serieId: item.serieId,
      numeroTemporada: item.numeroTemporada,
    });
    setModalAberto(true);
  }

  async function salvarObra(dados: ObraFormDados) {
    setErroAcao("");

    if (dados.id) {
      await atualizarObra(dados.id, {
        titulo: dados.titulo,
        slug: dados.slug,
        tipo: dados.tipo,
        anoLancamento: dados.anoLancamento,
        resumoSemSpoiler: dados.resumoSemSpoiler,
        resumoComSpoiler: dados.resumoComSpoiler || null,
        imagemUrl: dados.imagemUrl || null,
        serieId: dados.tipo === "TEMPORADA" ? dados.serieId : null,
        numeroTemporada:
          dados.tipo === "TEMPORADA" ? dados.numeroTemporada : null,
      });
    } else {
      await criarObra({
        titulo: dados.titulo,
        slug: dados.slug,
        tipo: dados.tipo,
        anoLancamento: dados.anoLancamento,
        resumoSemSpoiler: dados.resumoSemSpoiler,
        resumoComSpoiler: dados.resumoComSpoiler || undefined,
        imagemUrl: dados.imagemUrl || undefined,
        serieId:
          dados.tipo === "TEMPORADA" ? dados.serieId || undefined : undefined,
        numeroTemporada:
          dados.tipo === "TEMPORADA"
            ? dados.numeroTemporada || undefined
            : undefined,
      });
      setPagina(1);
    }

    setModalAberto(false);
    setObraEmEdicao(null);
    setRecarregar((n) => n + 1);
  }

  async function confirmarMudancaStatus() {
    if (!obraParaStatus) return;

    setErroAcao("");
    try {
      await alterarStatusObra(obraParaStatus.obra.id, obraParaStatus.novoStatus);
      setObraParaStatus(null);
      setRecarregar((n) => n + 1);
    } catch (err) {
      setErroAcao(lerMensagemErro(err));
      setObraParaStatus(null);
    }
  }

  if (!podeEditar) {
    return (
      <section className={styles.pagina}>
        <div className={styles.estado}>
          <h1>Acesso negado</h1>
          <p>Voce nao tem permissao para gerenciar obras.</p>
          <Link href="/obras" className={styles.link}>
            Voltar para o catalogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.pagina}>
      <div className={styles.topo}>
        <h1 className={styles.titulo}>Gestao de obras</h1>

        <div className={styles.acoesLinha}>
          <Link href="/gestao/series" className={styles.botaoSecundario}>
            Gerenciar series
          </Link>

          {podeCriar && (
            <button
              type="button"
              className={styles.botaoPrincipal}
              onClick={abrirNovaObra}
            >
              Nova obra
            </button>
          )}
        </div>
      </div>

      <div className={styles.filtros}>
        <label className={styles.campo}>
          Tipo
          <select
            value={tipo}
            onChange={(e) => {
              setTipo(e.target.value);
              setPagina(1);
            }}
          >
            <option value="">Todos</option>
            <option value="FILME">Filme</option>
            <option value="TEMPORADA">Temporada</option>
          </select>
        </label>

        <label className={styles.campo}>
          Status
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPagina(1);
            }}
          >
            <option value="">Todos</option>
            <option value="RASCUNHO">Rascunho</option>
            <option value="PUBLICADA">Publicada</option>
            <option value="ARQUIVADA">Arquivada</option>
          </select>
        </label>

        <button
          type="button"
          className={styles.botaoSecundario}
          onClick={() => {
            setTipo("");
            setStatus("");
            setPagina(1);
          }}
        >
          Limpar
        </button>
      </div>

      {erroAcao && (
        <p className={styles.erro} role="alert">
          {erroAcao}
        </p>
      )}

      {carregando ? (
        <p className={styles.estado}>Carregando obras...</p>
      ) : erroLista ? (
        <div className={styles.estado}>
          <p>{erroLista}</p>
          <button
            type="button"
            className={styles.botaoSecundario}
            onClick={() => setRecarregar((n) => n + 1)}
          >
            Tentar novamente
          </button>
        </div>
      ) : (
        <DataTable
          columns={colunas}
          data={obras}
          pagina={pagina}
          totalPaginas={totalPaginas}
          onMudarPagina={setPagina}
          renderAcoes={(item) => (
            <div className={styles.acoesLinha}>
              <button
                type="button"
                className={styles.botaoSecundario}
                onClick={() => abrirEdicao(item)}
              >
                Editar
              </button>

              {item.status !== "PUBLICADA" && (
                <button
                  type="button"
                  className={styles.botaoSecundario}
                  onClick={() =>
                    setObraParaStatus({ obra: item, novoStatus: "PUBLICADA" })
                  }
                >
                  Publicar
                </button>
              )}

              <button
                type="button"
                className={styles.botaoSecundario}
                disabled={item.status === "ARQUIVADA"}
                onClick={() =>
                  setObraParaStatus({ obra: item, novoStatus: "ARQUIVADA" })
                }
              >
                Arquivar
              </button>
            </div>
          )}
        />
      )}

      <FormModalObra
        aberto={modalAberto}
        obraInicial={obraEmEdicao}
        series={series}
        onSalvar={salvarObra}
        onFechar={() => {
          setModalAberto(false);
          setObraEmEdicao(null);
        }}
      />

      <ConfirmDialog
        aberto={obraParaStatus !== null}
        titulo={
          obraParaStatus?.novoStatus === "PUBLICADA"
            ? "Publicar obra"
            : "Arquivar obra"
        }
        mensagem={
          obraParaStatus?.novoStatus === "PUBLICADA"
            ? `Deseja publicar "${obraParaStatus?.obra.titulo ?? ""}"?`
            : `Deseja arquivar "${obraParaStatus?.obra.titulo ?? ""}"?`
        }
        textoConfirmar={
          obraParaStatus?.novoStatus === "PUBLICADA" ? "Publicar" : "Arquivar"
        }
        onCancelar={() => setObraParaStatus(null)}
        onConfirmar={confirmarMudancaStatus}
      />
    </section>
  );
}
