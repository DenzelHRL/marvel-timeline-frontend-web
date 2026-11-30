"use client";

import { useActionState } from "react";
import { marcarComoVistaAction } from "../../app/(interno)/mapa/actions";
import type { EtapaMapa } from "../../services/trilhas";

export function PainelDetalheEtapa({ etapa, vista, }: { etapa: EtapaMapa; vista:boolean | null; }) {
  const [erro, acao, salvando] = useActionState(marcarComoVistaAction, null);
  const categoria =
    etapa.prioridade === "PRINCIPAL" ? "Obra principal" : "Obra de contexto";

  return (
    <section aria-label="Obra selecionada">
      <h2>{etapa.titulo}</h2>
      <p>Etapa {etapa.posicao} ({categoria})</p>
      <p>{etapa.resumoSemSpoiler}</p>

      {etapa.justificativa && <p>{etapa.justificativa}</p>}
      {vista === true && <p>Já visto</p>}
      {vista === false && (
      <form action={acao}>
        <input type="hidden" name="obraId" value={etapa.obraId} />

        <button type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : "Marcar como visto"}
        </button>

        {erro && <p role="alert">{erro}</p>}
      </form>
    )}
    </section>
  );
}