"use client";

import { useActionState, useState } from "react";
import type { EtapaMapa } from "../../../../services/trilhas";
import { editarEtapaAction } from "./actions";

type FormEditarEtapaProps = {
  trilhaId: string;
  etapa: EtapaMapa;
};

export function FormEditarEtapa({ trilhaId, etapa }: FormEditarEtapaProps) {
  const [estado, acao, salvando] = useActionState(editarEtapaAction, null);
  const [prioridade, setPrioridade] = useState<string>(etapa.prioridade);
  const [justificativa, setJustificativa] = useState(etapa.justificativa ?? "");

  return (
    <form action={acao}>
      <input type="hidden" name="trilhaId" value={trilhaId} />
      <input type="hidden" name="etapaId" value={etapa.id} />

      <label>
        Prioridade
        <select
          name="prioridade"
          value={prioridade}
          onChange={(evento) => setPrioridade(evento.target.value)}
        >
          <option value="PRINCIPAL">Principal</option>
          <option value="CONTEXTO">Contexto</option>
        </select>
      </label>

      <label>
        Justificativa
        <textarea
          name="justificativa"
          value={justificativa}
          onChange={(evento) => setJustificativa(evento.target.value)}
        />
      </label>

      <button type="submit" disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar etapa"}
      </button>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
      {estado && "sucesso" in estado && <p role="status">Etapa salva.</p>}
    </form>
  );
}