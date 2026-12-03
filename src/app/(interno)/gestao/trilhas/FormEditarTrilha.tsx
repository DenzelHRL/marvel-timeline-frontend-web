"use client";

import { useActionState, useState } from "react";
import type { Trilha } from "../../../../services/trilhas";
import { editarTrilhaAction } from "./actions";

export function FormEditarTrilha({ trilha }: { trilha: Trilha }) {
  const [nome, setNome] = useState(trilha.nome);
  const [descricao, setDescricao] = useState(trilha.descricao ?? "");
  const [estado, salvar, salvando] = useActionState(editarTrilhaAction, null);
  const trilhaSalva = estado && "trilha" in estado ? estado.trilha : trilha;

  return (
    <details>
      <summary>{trilhaSalva.nome}</summary>

      <form action={salvar}>
        <input type="hidden" name="trilhaId" value={trilha.id} />

        <p>
          <label>
            Nome da trilha
            <input
              name="nome"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              maxLength={200}
              required
            />
          </label>
        </p>

        <p>
          <label>
            Descrição
            <textarea
              name="descricao"
              value={descricao}
              onChange={(evento) => setDescricao(evento.target.value)}
            />
          </label>
        </p>

        <button type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar alterações"}
        </button>

        {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
        {estado && "trilha" in estado && (
          <p role="status">Alterações salvas.</p>
        )}
      </form>
    </details>
  );
}