"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DataTable, type Coluna } from "@/components/DataTable";
import { FormModalObra, type ObraFormDados } from "@/components/FormModalObra";

type ObraLinha = {
  id: string;
  slug: string;
  titulo: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  resumoSemSpoiler: string;
  imagemUrl: string;
  serieId?: string;
  numeroTemporada?: number;
  status: string;
};

const colunas: Coluna<ObraLinha>[] = [
  { key: "titulo", header: "Titulo" },
  { key: "tipo", header: "Tipo" },
  { key: "anoLancamento", header: "Ano" },
  { key: "status", header: "Status" },
];

const obrasExemplo: ObraLinha[] = [
  {
    id: "1",
    slug: "homem-de-ferro-2008",
    titulo: "Homem de Ferro",
    tipo: "FILME",
    anoLancamento: 2008,
    resumoSemSpoiler: "Tony Stark cria uma armadura para escapar de um cativeiro.",
    imagemUrl: "",
    status: "PUBLICADA",
  },
  {
    id: "2",
    slug: "loki-temporada-1",
    titulo: "Loki - Temporada 1",
    tipo: "TEMPORADA",
    anoLancamento: 2021,
    resumoSemSpoiler: "Loki e levado por uma organizacao que controla a linha do tempo.",
    imagemUrl: "",
    serieId: "serie-loki",
    numeroTemporada: 1,
    status: "RASCUNHO",
  },
  {
    id: "3",
    slug: "os-vingadores-2012",
    titulo: "Os Vingadores",
    tipo: "FILME",
    anoLancamento: 2012,
    resumoSemSpoiler: "Os herois se reunem para defender a Terra.",
    imagemUrl: "",
    status: "ARQUIVADA",
  },
];

export default function GestaoObrasPage() {
  const [obras, setObras] = useState(obrasExemplo);
  const [pagina, setPagina] = useState(1);
  const [obraParaArquivar, setObraParaArquivar] = useState<ObraLinha | null>(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [obraEmEdicao, setObraEmEdicao] = useState<ObraLinha | null>(null);

  const limite = 2;
  const totalPaginas = Math.ceil(obras.length / limite);

  const inicio = (pagina - 1) * limite;
  const linhas = obras.slice(inicio, inicio + limite);

  function abrirNovaObra() {
    setObraEmEdicao(null);
    setModalAberto(true);
  }

  function abrirEdicao(item: ObraLinha) {
    setObraEmEdicao(item);
    setModalAberto(true);
  }

  function salvarObra(dados: ObraFormDados) {
    if (dados.id) {
      setObras((atual) =>
        atual.map((item) =>
          item.id === dados.id
            ? {
                ...item,
                ...dados,
                serieId: dados.tipo === "TEMPORADA" ? dados.serieId : undefined,
                numeroTemporada:
                  dados.tipo === "TEMPORADA"
                    ? dados.numeroTemporada
                    : undefined,
              }
            : item
        )
      );
    } else {
      const nova: ObraLinha = {
        ...dados,
        id: String(Date.now()),
        status: "RASCUNHO",
      };
      setObras((atual) => [nova, ...atual]);
      setPagina(1);
    }

    setModalAberto(false);
    setObraEmEdicao(null);
  }

  function confirmarArquivamento() {
    if (!obraParaArquivar) return;

    setObras((atual) =>
      atual.map((item) =>
        item.id === obraParaArquivar.id
          ? { ...item, status: "ARQUIVADA" }
          : item
      )
    );
    setObraParaArquivar(null);
  }

  return (
    <main>
      <h1>Gestao de obras</h1>

      <div>
        <button type="button" onClick={abrirNovaObra}>
          Nova obra
        </button>
      </div>

      <DataTable
        columns={colunas}
        data={linhas}
        pagina={pagina}
        totalPaginas={totalPaginas}
        onMudarPagina={setPagina}
        renderAcoes={(item) => (
          <>
            <button type="button" onClick={() => abrirEdicao(item)}>
              Editar
            </button>{" "}
            <button
              type="button"
              disabled={item.status === "ARQUIVADA"}
              onClick={() => setObraParaArquivar(item)}
            >
              Arquivar
            </button>
          </>
        )}
      />

      <FormModalObra
        aberto={modalAberto}
        obraInicial={obraEmEdicao}
        onSalvar={salvarObra}
        onFechar={() => {
          setModalAberto(false);
          setObraEmEdicao(null);
        }}
      />

      <ConfirmDialog
        aberto={obraParaArquivar !== null}
        titulo="Arquivar obra"
        mensagem={`Deseja arquivar "${obraParaArquivar?.titulo ?? ""}"?`}
        textoConfirmar="Arquivar"
        onCancelar={() => setObraParaArquivar(null)}
        onConfirmar={confirmarArquivamento}
      />
    </main>
  );
}
