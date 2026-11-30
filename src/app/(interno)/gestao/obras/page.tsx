"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DataTable, type Coluna } from "@/components/DataTable";

type ObraLinha = {
  id: string;
  titulo: string;
  tipo: string;
  anoLancamento: number;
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
    titulo: "Homem de Ferro",
    tipo: "FILME",
    anoLancamento: 2008,
    status: "PUBLICADA",
  },
  {
    id: "2",
    titulo: "Loki - Temporada 1",
    tipo: "TEMPORADA",
    anoLancamento: 2021,
    status: "RASCUNHO",
  },
  {
    id: "3",
    titulo: "Os Vingadores",
    tipo: "FILME",
    anoLancamento: 2012,
    status: "ARQUIVADA",
  },
];

export default function GestaoObrasPage() {
  const [obras, setObras] = useState(obrasExemplo);
  const [pagina, setPagina] = useState(1);
  const [obraParaArquivar, setObraParaArquivar] = useState<ObraLinha | null>(null);
  const limite = 2;
  const totalPaginas = Math.ceil(obras.length / limite);

  const inicio = (pagina - 1) * limite;
  const linhas = obras.slice(inicio, inicio + limite);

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

      <DataTable
        columns={colunas}
        data={linhas}
        pagina={pagina}
        totalPaginas={totalPaginas}
        onMudarPagina={setPagina}
        renderAcoes={(item) => (
          <button
            type="button"
            disabled={item.status === "ARQUIVADA"}
            onClick={() => setObraParaArquivar(item)}
          >
            Arquivar
          </button>
        )}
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
