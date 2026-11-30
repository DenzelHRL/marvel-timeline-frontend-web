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