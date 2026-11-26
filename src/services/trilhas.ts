export type EtapaMapa = {
  id: string;
  titulo: string;
};

type RespostaMapa = {
  dados: EtapaMapa[];
};

export async function buscarEtapasDaTrilha(slug: string): Promise<EtapaMapa[]> {
  const origem = process.env.MARVEL_API_URL ?? "http://localhost:3000";
  const url = new URL(`/explorar/trilhas/${encodeURIComponent(slug)}/mapa`, origem);
  const resposta = await fetch(url, { cache: "no-store" });

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar a trilha. HTTP ${resposta.status}`);
  }

  const mapa: RespostaMapa = await resposta.json();
  return mapa.dados;
}