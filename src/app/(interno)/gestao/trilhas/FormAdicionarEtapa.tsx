"use client";

import { useActionState } from "react";
import { adicionarEtapaAction } from "./actions";

export function FormAdicionarEtapa({ trilhaId }: { trilhaId: string }) {
  const [estado, enviar, enviando] = useActionState(adicionarEtapaAction, null);

  return (
    <section>
      <h2>Adicionar obra à trilha</h2>

      <form action={enviar}>
        <input type="hidden" name="trilhaId" value={trilhaId} />

        <p>
          <label htmlFor="obraId">ID da obra</label>
          <input id="obraId" name="obraId" required />
        </p>

        <p>
          <label htmlFor="posicao">Posição</label>
          <input
            id="posicao"
            name="posicao"
            type="number"
            min={1}
            step={1}
            defaultValue={1}
            required
          />
        </p>

        <p>
          <label htmlFor="prioridade">Prioridade</label>
          <select id="prioridade" name="prioridade">
            <option value="PRINCIPAL">Principal</option>
            <option value="CONTEXTO">Contexto</option>
          </select>
        </p>

        <p>
          <label htmlFor="justificativa">Justificativa (opcional)</label>
          <textarea id="justificativa" name="justificativa" />
        </p>

        <button type="submit" disabled={enviando}>
          {enviando ? "Adicionando..." : "Adicionar obra"}
        </button>
      </form>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
      {estado && "etapa" in estado && (
        <p role="status">Obra adicionada na posição {estado.etapa.posicao}.</p>
      )}
    </section>
  );
}