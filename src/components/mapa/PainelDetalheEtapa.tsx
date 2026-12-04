"use client";

import { useActionState } from "react";
import { marcarComoVistaAction, desmarcarComoVistaAction } from "../../app/(interno)/mapa/actions";
import type { EtapaMapa } from "../../services/trilhas";
import Link from "next/link";
import styles from "./mapa.module.css";

export function PainelDetalheEtapa({ etapa, vista, }: { etapa: EtapaMapa; vista:boolean | null; }) {
  const [erro, acao, salvando] = useActionState(marcarComoVistaAction, null);
  const [erroDesmarcar, acaoDesmarcar, desmarcando] = useActionState(desmarcarComoVistaAction, null);
  const categoria =
    etapa.prioridade === "PRINCIPAL" ? "Obra principal" : "Obra de contexto";

  return (
    <section className={styles.ficha} aria-label="Obra selecionada">
      <h2>{etapa.titulo}</h2>
      <p>Etapa {etapa.posicao} ({categoria})</p>
      <p>{etapa.resumoSemSpoiler}</p>
      <Link href={`/obras/${etapa.obraSlug}`}>Ver obra</Link>

      {etapa.justificativa && <p>{etapa.justificativa}</p>}
      {vista === true && (
        <>
          <p>Já visto</p>

          <form action={acaoDesmarcar}>
            <input type="hidden" name="obraId" value={etapa.obraId} />

            <button type="submit" disabled={desmarcando}>
              {desmarcando ? "Desmarcando..." : "Desmarcar"}
            </button>

            {erroDesmarcar && <p role="alert">{erroDesmarcar}</p>}
          </form>
        </>
      )}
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