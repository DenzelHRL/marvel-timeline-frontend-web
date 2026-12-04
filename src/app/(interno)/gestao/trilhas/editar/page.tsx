import Link from "next/link";
import { listarEtapasPublicadasDaTrilha, listarTrilhas } from "../../../../../services/trilhas";
import { FormEditarTrilha } from "../FormEditarTrilha";
import { FormEditarEtapa } from "../FormEditarEtapa";
import { FormMoverEtapa } from "../FormMoverEtapa";
import styles from "./editar-trilhas.module.css";
import { FormRemoverEtapa } from "../FormRemoverEtapa";
import { FormArquivarTrilha } from "../FormArquivarTrilha";


export default async function EditarTrilhasPage() {
  const trilhas = await listarTrilhas().catch(() => null);

  const trilhasComEtapas = await Promise.all(
    (trilhas ?? []).map(async (trilha) => ({
      trilha,
      etapas: await listarEtapasPublicadasDaTrilha(trilha.slug).catch(() => null),
    })),
  );

  return (
    <main className={styles.pagina}>
      <h1>Editar trilhas publicadas</h1>
      <Link href="/gestao/trilhas">Voltar à gestão de trilhas</Link>

      {trilhas === null && (
        <p role="alert">Não foi possível carregar as trilhas.</p>
      )}
      {trilhas?.length === 0 && <p>Nenhuma trilha publicada.</p>}

       {trilhasComEtapas.map(({ trilha, etapas }) => (
        <FormEditarTrilha key={trilha.id} trilha={trilha}>
          <h2>Obras da trilha</h2>

          {etapas === null && (
            <p role="alert">Não foi possível carregar as obras desta trilha.</p>
          )}
          {etapas?.length === 0 && (
            <p>Nenhuma obra publicada vinculada à trilha.</p>
          )}
          {etapas && etapas.length > 0 && (
            <ol>
              {etapas.map((etapa, indice) => (
                <li key={etapa.id} value={etapa.posicao}>
                  {etapa.titulo}
                   <FormEditarEtapa trilhaId={trilha.id} etapa={etapa} />
                   <FormMoverEtapa
                        trilhaId={trilha.id}
                        trilhaSlug={trilha.slug}
                        etapaId={etapa.id}
                        podeSubir={indice > 0}
                        podeDescer={indice < etapas.length - 1}
                    />
                    <FormRemoverEtapa
                        trilhaId={trilha.id}
                        etapaId={etapa.id}
                        titulo={etapa.titulo}
                    />
                </li>
              ))}
            </ol>
          )}
        <FormArquivarTrilha trilhaId={trilha.id} nome={trilha.nome}/>
        </FormEditarTrilha>
      ))}
    </main>
  );
}