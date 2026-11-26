import { MapaMultiverso } from "../../../components/mapa/MapaMultiverso";
import { buscarEtapasDaTrilha } from "../../../services/trilhas";

export default async function MapaPage() {
  const etapas = await buscarEtapasDaTrilha("curta").catch(() => null);

  return (
    <main>
      <h1>Mapa do Multiverso</h1>

      {etapas === null && <p>Não foi possível carregar a trilha.</p>}
      {etapas?.length === 0 && <p>Nenhuma obra nesta trilha.</p>}
      {etapas && etapas.length > 0 && <MapaMultiverso etapas={etapas} />}
    </main>
  );
}