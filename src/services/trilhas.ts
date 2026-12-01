export type EtapaMapa = {
  id: string;
  titulo: string;
  posicao: number;
  prioridade: "PRINCIPAL" | "CONTEXTO";
  resumoSemSpoiler: string;
  justificativa: string | null;
  obraId: string;
  obraSlug: string;
  imagemUrl: string | null;
};

type RespostaMapa = {
  dados: EtapaMapa[];
};

type Trilha = {
  slug: string;
  nome: string;
};

type Pagina<T> = {
  dados: T[];
  pagina: number;
  totalPaginas: number;
  
};

async function consultarPagina<T>(caminho: string): Promise<Pagina<T>> {
  const origem = process.env.MARVEL_API_URL ?? "http://localhost:3000";
  const resposta = await fetch(new URL(caminho, origem), { cache: "no-store" });

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar a API. HTTP ${resposta.status}`);
  }

  return resposta.json();
}

export async function listarTrilhas(): Promise<Trilha[]> {
  const primeira = await consultarPagina<Trilha>("/trilhas?pagina=1&limite=50");
  const trilhas = [...primeira.dados];

  for (let pagina = 2; pagina <= primeira.totalPaginas; pagina++) {
    const resultado = await consultarPagina<Trilha>(
      `/trilhas?pagina=${pagina}&limite=50`,
    );
    trilhas.push(...resultado.dados);
  }

  return trilhas;
}

export async function buscarEtapasDaTrilha(slug: string, pagina: number) {
  return consultarPagina<EtapaMapa>(
    `/explorar/trilhas/${encodeURIComponent(slug)}/mapa?pagina=${pagina}&limite=5`,
  );
} 