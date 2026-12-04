"use client";

import { useActionState } from "react";
import { arquivarTrilhaAction } from "./actions";

type FormArquivarTrilhaProps = {
  trilhaId: string;
  nome: string;
};

export function FormArquivarTrilha({ trilhaId, nome }: FormArquivarTrilhaProps) {
  const [estado, acao, arquivando] = useActionState(arquivarTrilhaAction, null);

  return (
    <form
      action={acao}
      onSubmit={(evento) => {
        if (!window.confirm(`Arquivar "${nome}" e retirá-la do mapa público?`)) {
          evento.preventDefault();
        }
      }}
    >
      <input type="hidden" name="trilhaId" value={trilhaId} />

      <button type="submit" disabled={arquivando}>
        {arquivando ? "Arquivando..." : "Arquivar trilha"}
      </button>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
    </form>
  );
}