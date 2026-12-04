"use client";

import { useActionState } from "react";
import { removerEtapaAction } from "./actions";

type FormRemoverEtapaProps = {
  trilhaId: string;
  etapaId: string;
  titulo: string;
};

export function FormRemoverEtapa({
  trilhaId,
  etapaId,
  titulo,
}: FormRemoverEtapaProps) {
  const [estado, acao, removendo] = useActionState(removerEtapaAction, null);

  return (
    <form
      action={acao}
      onSubmit={(evento) => {
        if (!window.confirm(`Remover "${titulo}" desta trilha?`)) {
          evento.preventDefault();
        }
      }}
    >
      <input type="hidden" name="trilhaId" value={trilhaId} />
      <input type="hidden" name="etapaId" value={etapaId} />

      <button type="submit" disabled={removendo}>
        {removendo ? "Removendo..." : "Remover da trilha"}
      </button>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
    </form>
  );
}