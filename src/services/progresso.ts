const origem = process.env.MARVEL_API_URL ?? "http://localhost:3000";

type ResumoProgresso = {
  totalObras: number;
  concluidas: number;
  percentualConclusao: number;
};

export async function buscarResumoProgresso(
  slug: string,
  token: string,
): Promise<ResumoProgresso> {
  const caminho = `/usuarios/me/trilhas/${encodeURIComponent(slug)}/progresso`;

  const resposta = await fetch(new URL(caminho, origem), {
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar o progresso. HTTP ${resposta.status}`);
  }

  return resposta.json();
}

export async function marcarObraComoVista(
  obraId: string,
  token: string,
): Promise<void> {
  const caminho = `/usuarios/me/progresso/${encodeURIComponent(obraId)}`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status: "CONCLUIDO" }),
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao marcar a obra como vista. HTTP ${resposta.status}`);
  }
}

type PaginaObrasConcluidas = {
  dados: { obraId: string }[];
  meta: { totalPaginas: number };
};

export async function listarObrasConcluidas(token: string): Promise<string[]> {
  const obrasConcluidas = new Set<string>();
  let pagina = 1;
  let totalPaginas: number;

  do {
    const url = new URL("/usuarios/me/progresso", origem);
    url.search = new URLSearchParams({
      status: "CONCLUIDO",
      pagina: String(pagina),
      limite: "50",
    }).toString();

    const resposta = await fetch(url, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!resposta.ok) {
      throw new Error(`Erro ao consultar obras concluídas. HTTP ${resposta.status}`);
    }

    const { dados, meta }: PaginaObrasConcluidas = await resposta.json();
    for (const { obraId } of dados) {
      obrasConcluidas.add(obraId);
    }

    totalPaginas = meta.totalPaginas;
    pagina += 1;
  } while (pagina <= totalPaginas);

  return [...obrasConcluidas];
}

export async function desmarcarObraComoVista(
  obraId: string,
  token: string,
): Promise<void> {
  const caminho = `/usuarios/me/progresso/${encodeURIComponent(obraId)}`;

  const resposta = await fetch(new URL(caminho, origem), {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!resposta.ok && resposta.status !== 404) {
    throw new Error(`Erro ao desmarcar a obra. HTTP ${resposta.status}`);
  }
}