import { api } from "@/lib/api/client";

export type Obra = {
  id: string;
  slug: string;
  titulo: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  serieId: string | null;
  numeroTemporada: number | null;
  resumoSemSpoiler: string;
  resumoComSpoiler: string | null;
  imagemUrl: string | null;
  status: "RASCUNHO" | "PUBLICADA" | "ARQUIVADA";
};

export type ListaObrasResposta = {
  dados: Obra[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

export type FiltrosObras = {
  tipo?: "FILME" | "TEMPORADA";
  anoLancamento?: number;
  pagina?: number;
  limite?: number;
};

export type FiltrosObrasAdmin = {
  tipo?: "FILME" | "TEMPORADA";
  status?: "RASCUNHO" | "PUBLICADA" | "ARQUIVADA";
  pagina?: number;
  limite?: number;
};

export type SalvarObraPayload = {
  titulo: string;
  slug: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  resumoSemSpoiler: string;
  resumoComSpoiler?: string | null;
  imagemUrl?: string | null;
  serieId?: string | null;
  numeroTemporada?: number | null;
};

export async function listarObras(filtros: FiltrosObras = {}) {
  const resposta = await api.get<ListaObrasResposta>("/obras", {
    params: filtros,
  });

  return resposta.data;
}

export async function buscarObraPorSlug(
  slug: string,
  incluirSpoilers = false
) {
  const resposta = await api.get<Obra>(`/obras/${encodeURIComponent(slug)}`, {
    params: incluirSpoilers ? { incluirSpoilers: true } : undefined,
  });

  return resposta.data;
}

export async function listarObrasAdmin(filtros: FiltrosObrasAdmin = {}) {
  const resposta = await api.get<ListaObrasResposta>("/admin/obras", {
    params: filtros,
  });

  return resposta.data;
}

export async function criarObra(dados: SalvarObraPayload) {
  const resposta = await api.post<Obra>("/obras", dados);
  return resposta.data;
}

export async function atualizarObra(id: string, dados: SalvarObraPayload) {
  const resposta = await api.patch<Obra>(`/obras/${encodeURIComponent(id)}`, dados);
  return resposta.data;
}

export async function alterarStatusObra(
  id: string,
  status: "RASCUNHO" | "PUBLICADA" | "ARQUIVADA"
) {
  const resposta = await api.patch<Obra>(
    `/obras/${encodeURIComponent(id)}/status`,
    { status }
  );
  return resposta.data;
}
