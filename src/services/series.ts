import { api } from "@/lib/api/client";
import type { Obra } from "./obras";

export type Serie = {
  id: string;
  slug: string;
  titulo: string;
  descricao: string;
  imagemUrl: string | null;
  status: "RASCUNHO" | "PUBLICADA" | "ARQUIVADA";
};

export type ListaSeriesResposta = {
  dados: Serie[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

export type FiltrosSeries = {
  titulo?: string;
  slug?: string;
  pagina?: number;
  limite?: number;
};

export type SalvarSeriePayload = {
  titulo: string;
  slug: string;
  descricao: string;
  imagemUrl?: string;
};

export async function listarSeries(filtros: FiltrosSeries = {}) {
  const resposta = await api.get<ListaSeriesResposta>("/series", {
    params: filtros,
  });

  return resposta.data;
}

export async function buscarSeriePorSlug(slug: string) {
  const resposta = await api.get<Serie>(`/series/${encodeURIComponent(slug)}`);
  return resposta.data;
}

export async function listarTemporadasSerie(slug: string) {
  const resposta = await api.get<{ dados: Obra[] }>(
    `/series/${encodeURIComponent(slug)}/temporadas`
  );
  return resposta.data;
}

export async function criarSerie(dados: SalvarSeriePayload) {
  const resposta = await api.post<Serie>("/series", dados);
  return resposta.data;
}

export async function atualizarSerie(id: string, dados: SalvarSeriePayload) {
  const resposta = await api.patch<Serie>(
    `/series/${encodeURIComponent(id)}`,
    dados
  );
  return resposta.data;
}

export async function alterarStatusSerie(
  id: string,
  status: "RASCUNHO" | "PUBLICADA" | "ARQUIVADA"
) {
  const resposta = await api.patch<Serie>(
    `/series/${encodeURIComponent(id)}/status`,
    { status }
  );
  return resposta.data;
}
