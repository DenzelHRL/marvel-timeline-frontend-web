"use client";

import { useActionState } from "react";
import { criarTrilhaAction } from "./actions";
import { FormAdicionarEtapa } from "./FormAdicionarEtapa";
import { FormPublicarTrilha } from "./FormPublicarTrilha";
import Link from "next/link";
import type { ObraParaEtapa } from "../../../../services/trilhas";
import styles from "./editar/editar-trilhas.module.css";

export default function GestaoTrilhas({ obras }: { obras: ObraParaEtapa[] | null }) {
  const [estado, enviarFormulario, enviando] = useActionState(
    criarTrilhaAction,
    null,
  );

  return (
    <main className={styles.pagina}>
      <h1>Gestão de trilhas</h1>
      <Link href="/gestao/trilhas/editar">Editar trilhas publicadas</Link>
      <h2>Criar trilha em rascunho</h2>

      <form action={enviarFormulario}>
        <p>
          <label htmlFor="nome">Nome da trilha</label>
          <input id="nome" name="nome" maxLength={200} required />
        </p>

        <p>
          <label htmlFor="slug">Slug</label>
          <input
            id="slug"
            name="slug"
            placeholder="minha-trilha-marvel"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            maxLength={160}
            required
          />
        </p>

        <p>
          <label htmlFor="descricao">Descrição</label>
          <textarea id="descricao" name="descricao" required />
        </p>

        <button type="submit" disabled={enviando}>
          {enviando ? "Criando..." : "Criar rascunho"}
        </button>
      </form>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}

      {estado && "trilha" in estado && (
        <>
            <p role="status">A trilha {estado.trilha.nome} foi criada como rascunho.</p>
            {obras === null && <p role="alert">Não foi possível carregar as obras.</p>}
            {obras?.length === 0 && <p>Nenhuma obra disponível no catálogo.</p>}

            {obras && obras.length > 0 && (
            <FormAdicionarEtapa key={estado.trilha.id} trilhaId={estado.trilha.id} obras={obras} /> )}
            <FormPublicarTrilha key={estado.trilha.id} trilhaId={estado.trilha.id} trilhaSlug={estado.trilha.slug}/>
        </>
    )}
    </main>
  );
}