import { MapaMultiverso } from "../../../components/mapa/MapaMultiverso";
import { buscarEtapasDaTrilha, listarTrilhas } from "../../../services/trilhas";

type MapaPageProps = {
  searchParams: Promise<{ trilha?: string | string[] }>;
};

export default async function MapaPage({ searchParams }: MapaPageProps) {
  const { trilha } = await searchParams;
  const trilhas = await listarTrilhas().catch(() => null);
  const ativa =
    trilhas?.find((item) => item.slug === trilha) ??
    trilhas?.find((item) => item.slug === "curta") ??
    trilhas?.[0];
  
  const etapas = ativa
  ? await buscarEtapasDaTrilha(ativa.slug).catch(() => null)
  : null;

  return (
    <main>
      <h1>Mapa do Multiverso</h1>

      {trilhas === null && <p>Não foi possível carregar as trilhas.</p>}
      {trilhas?.length === 0 && <p>Nenhuma trilha publicada.</p>}

      {trilhas && ativa && (
        <>
          <form action="/mapa" method="get">
            <label htmlFor="trilha">Trilha</label>
            <select id="trilha" name="trilha" defaultValue={ativa.slug}>
              {trilhas.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.nome}
                </option>
              ))}
            </select>
            <button type="submit">Abrir trilha</button>
          </form>

      {etapas === null && <p>Não foi possível carregar as obras.</p>}
          {etapas?.length === 0 && <p>Nenhuma obra nesta trilha.</p>}
          {etapas && etapas.length > 0 && (
            <MapaMultiverso key={ativa.slug} etapas={etapas} />
          )}
        </>
      )}
    </main>
  );
}