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
  status: string;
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

export async function listarObras(filtros: FiltrosObras = {}) {
  const resposta = await api.get<ListaObrasResposta>("/obras", {
    params: filtros,
  });

  return resposta.data;
}
