const origem = process.env.MARVEL_API_URL ?? "http://localhost:3000";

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

export type Trilha = {
  slug: string;
  nome: string;
  id: string;
  descricao: string | null;
};

type Pagina<T> = {
  dados: T[];
  pagina: number;
  totalPaginas: number;
  
};

async function consultarPagina<T>(caminho: string): Promise<Pagina<T>> {
  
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

export async function buscarEtapasDaTrilha(slug: string, pagina: number, limite = 5,) {
  return consultarPagina<EtapaMapa>(
    `/explorar/trilhas/${encodeURIComponent(slug)}/mapa?pagina=${pagina}&limite=${limite}`,
  );
}

export async function listarEtapasPublicadasDaTrilha(
  slug: string,
): Promise<EtapaMapa[]> {
  const primeira = await buscarEtapasDaTrilha(slug, 1, 50);
  const etapas = [...primeira.dados];

  for (let pagina = 2; pagina <= primeira.totalPaginas; pagina++) {
    const resultado = await buscarEtapasDaTrilha(slug, pagina, 50);
    etapas.push(...resultado.dados);
  }

  return etapas;
}

type DadosNovaTrilha = {
  nome: string;
  slug: string;
  descricao: string;
};

type TrilhaCriada = DadosNovaTrilha & {
  id: string;
  status: "RASCUNHO";
};

export async function criarTrilha(
  dados: DadosNovaTrilha,
  token: string,
): Promise<TrilhaCriada> {
  const resposta = await fetch(new URL("/trilhas", origem), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dados),
  });

  if (resposta.status === 409) {
    throw new Error("Já existe uma trilha com esse slug.");
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao criar a trilha. HTTP ${resposta.status}`);
  }

  return resposta.json();
}

type DadosNovaEtapa = {
  obraId: string;
  posicao: number;
  prioridade: EtapaMapa["prioridade"];
  justificativa?: string | null;
};

type EtapaCriada = {
  id: string;
  obraId: string;
  posicao: number;
};

export async function adicionarEtapa(
  trilhaId: string,
  dados: DadosNovaEtapa,
  token: string,
): Promise<EtapaCriada> {
  const caminho = `/trilhas/${encodeURIComponent(trilhaId)}/etapas`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dados),
  });

  if (resposta.status === 409) {
    throw new Error("Essa obra já está vinculada à trilha.");
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao adicionar a obra. HTTP ${resposta.status}`);
  }

  return resposta.json();
}

async function alterarStatusTrilha(
  trilhaId: string,
  status: "PUBLICADA" | "ARQUIVADA",
  token: string,
): Promise<void> {
  const caminho = `/trilhas/${encodeURIComponent(trilhaId)}/status`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  if (status === "PUBLICADA" && resposta.status === 400) {
    throw new Error(
      "Não foi possível publicar. Confira se a trilha tem uma etapa com uma obra publicada.",
    );
  }

  if (!resposta.ok) {
    const acao = status === "PUBLICADA" ? "publicar" : "arquivar";
    throw new Error(`Erro ao ${acao} a trilha. HTTP ${resposta.status}`);
  }
}

export async function publicarTrilha(
  trilhaId: string,
  token: string,
): Promise<void> {
  await alterarStatusTrilha(trilhaId, "PUBLICADA", token);
}

export async function arquivarTrilha(
  trilhaId: string,
  token: string,
): Promise<void> {
  await alterarStatusTrilha(trilhaId, "ARQUIVADA", token);
}

export async function editarTrilha(
  trilhaId: string,
  dados: { nome: string; descricao?: string },
  token: string,
): Promise<Trilha> {
  const caminho = `/trilhas/${encodeURIComponent(trilhaId)}`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao editar a trilha. HTTP ${resposta.status}`);
  }

  return resposta.json();
}

export async function editarEtapa(
  trilhaId: string,
  etapaId: string,
  dados: Pick<EtapaMapa, "prioridade" | "justificativa">,
  token: string,
): Promise<void> {
  const caminho =
    `/trilhas/${encodeURIComponent(trilhaId)}/etapas/${encodeURIComponent(etapaId)}`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao editar a etapa. HTTP ${resposta.status}`);
  }
}

export async function reordenarEtapas(
  trilhaId: string,
  etapaIds: string[],
  token: string,
): Promise<void> {
  const caminho = `/trilhas/${encodeURIComponent(trilhaId)}/ordem`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ etapaIds }),
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao reordenar as etapas. HTTP ${resposta.status}`);
  }
}

export async function removerEtapa(
  trilhaId: string,
  etapaId: string,
  token: string,
): Promise<void> {
  const caminho =
    `/trilhas/${encodeURIComponent(trilhaId)}/etapas/${encodeURIComponent(etapaId)}`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao remover a etapa. HTTP ${resposta.status}`);
  }
}

export type ObraParaEtapa = {
  id: string;
  titulo: string;
};

export async function listarObrasParaEtapa(): Promise<ObraParaEtapa[]> {
  const primeira = await consultarPagina<ObraParaEtapa>(
    "/obras?pagina=1&limite=50",
  );

  const obras = [...primeira.dados];

  for (let pagina = 2; pagina <= primeira.totalPaginas; pagina++) {
    const resposta = await consultarPagina<ObraParaEtapa>(
      `/obras?pagina=${pagina}&limite=50`,
    );

    obras.push(...resposta.dados);
  }

  return obras.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}