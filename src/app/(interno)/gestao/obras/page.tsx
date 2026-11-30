"use client";

import { useState } from "react";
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
  const [pagina, setPagina] = useState(1);
  const limite = 2;
  const totalPaginas = Math.ceil(obrasExemplo.length / limite);

  const inicio = (pagina - 1) * limite;
  const linhas = obrasExemplo.slice(inicio, inicio + limite);

  return (
    <main>
      <h1>Gestao de obras</h1>

      <DataTable
        columns={colunas}
        data={linhas}
        pagina={pagina}
        totalPaginas={totalPaginas}
        onMudarPagina={setPagina}
      />
    </main>
  );
}
