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
  const origem = process.env.MARVEL_API_URL ?? "http://localhost:3000";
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