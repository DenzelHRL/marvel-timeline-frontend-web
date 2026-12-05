"use client";

import { useEffect, useState, type FormEvent } from "react";
import { DataTable, type Coluna } from "@/components/DataTable";
import { useAuth } from "@/contexts/AuthContext";
import { criarSerie, listarSeries, type Serie } from "@/services/series";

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

  const [nova, setNova] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [erroForm, setErroForm] = useState("");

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

  async function criar(e: FormEvent) {
    e.preventDefault();
    setErroForm("");

    if (!titulo.trim() || !slug.trim() || !desc.trim()) {
      setErroForm("Preencha tudo");
      return;
    }

    try {
      const criada = await criarSerie({
        titulo: titulo.trim(),
        slug: slug.trim(),
        descricao: desc.trim(),
      });
      setRascunhos([criada, ...rascunhos]);
      setTitulo("");
      setSlug("");
      setDesc("");
      setNova(false);
    } catch {
      setErroForm("Nao foi possivel criar");
    }
  }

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
        <button type="button" onClick={() => setNova(!nova)}>
          Nova serie
        </button>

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
        <form onSubmit={criar}>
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
          <button type="submit">Salvar</button>
          {erroForm && <p>{erroForm}</p>}
        </form>
      )}

      {carregando && <p>Carregando...</p>}
      {erro && <p>{erro}</p>}

      {!carregando && !erro && (
        <DataTable
          columns={colunas}
          data={[...rascunhos, ...lista]}
          pagina={pag}
          totalPaginas={totalPag}
          onMudarPagina={setPag}
        />
      )}
    </section>
  );
}
