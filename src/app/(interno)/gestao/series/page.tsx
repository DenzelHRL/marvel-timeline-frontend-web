"use client";

import { useEffect, useState } from "react";
import { DataTable, type Coluna } from "@/components/DataTable";
import { useAuth } from "@/contexts/AuthContext";
import { listarSeries, type Serie } from "@/services/series";

const colunas: Coluna<Serie>[] = [
  { key: "titulo", header: "Titulo" },
  { key: "slug", header: "Slug" },
  { key: "status", header: "Status" },
];

export default function GestaoSeriesPage() {
  const { hasPermission } = useAuth();
  const podeEditar = hasPermission("series:editar");

  const [lista, setLista] = useState<Serie[]>([]);
  const [busca, setBusca] = useState("");
  const [pag, setPag] = useState(1);
  const [totalPag, setTotalPag] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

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
  }, [podeEditar, busca, pag]);

  if (!podeEditar) {
    return (
      <section>
        <h1>Acesso negado</h1>
        <p>Voce nao pode acessar esta pagina.</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Gestao de series</h1>

      <div>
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

      {carregando && <p>Carregando...</p>}
      {erro && <p>{erro}</p>}

      {!carregando && !erro && (
        <DataTable
          columns={colunas}
          data={lista}
          pagina={pag}
          totalPaginas={totalPag}
          onMudarPagina={setPag}
        />
      )}
    </section>
  );
}
