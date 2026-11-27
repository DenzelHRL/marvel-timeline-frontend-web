import type { EtapaMapa } from "../../services/trilhas";

export function PainelDetalheEtapa({ etapa }: { etapa: EtapaMapa }) {
  const categoria =
    etapa.prioridade === "PRINCIPAL" ? "Obra principal" : "Obra de contexto";

  return (
    <section aria-label="Obra selecionada">
      <h2>{etapa.titulo}</h2>
      <p>Etapa {etapa.posicao} ({categoria})</p>
      <p>{etapa.resumoSemSpoiler}</p>

      {etapa.justificativa && <p>{etapa.justificativa}</p>}
    </section>
  );
}