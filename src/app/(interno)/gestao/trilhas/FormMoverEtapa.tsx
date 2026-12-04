"use client";

import { useActionState } from "react";
import { moverEtapaAction } from "./actions";

type FormMoverEtapaProps = {
  trilhaId: string;
  trilhaSlug: string;
  etapaId: string;
  podeSubir: boolean;
  podeDescer: boolean;
};

export function FormMoverEtapa({
  trilhaId,
  trilhaSlug,
  etapaId,
  podeSubir,
  podeDescer,
}: FormMoverEtapaProps) {
  const [estado, acao, movendo] = useActionState(moverEtapaAction, null);

  return (
    <form action={acao}>
      <input type="hidden" name="trilhaId" value={trilhaId} />
      <input type="hidden" name="trilhaSlug" value={trilhaSlug} />
      <input type="hidden" name="etapaId" value={etapaId} />

      <button type="submit" name="direcao" value="subir" disabled={movendo || !podeSubir}>
        Subir
      </button>
      <button type="submit" name="direcao" value="descer" disabled={movendo || !podeDescer}>
        Descer
      </button>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
      {estado && "sucesso" in estado && <p role="status">Ordem atualizada.</p>}
    </form>
  );
}