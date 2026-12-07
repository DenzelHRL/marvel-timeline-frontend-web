import { MapaMultiverso } from "../../../components/mapa/MapaMultiverso";
import { buscarEtapasDaTrilha, listarTrilhas } from "../../../services/trilhas";
import { BarraProgresso } from "../../../components/mapa/BarraProgresso";
import { LinkGestaoTrilhas } from "../../../components/mapa/LinkGestaoTrilhas";
import { buscarResumoProgresso, listarObrasConcluidas } from "../../../services/progresso";
import Form from "next/form";
import Link from "next/link";
import styles from "../../../components/mapa/mapa.module.css";
import { getSessionToken } from "@/lib/auth-server";

type MapaPageProps = {
  searchParams: Promise<{
    trilha?: string | string[];
    pagina?: string | string[];
  }>;
};

export default async function MapaPage({ searchParams }: MapaPageProps) {
  const { trilha, pagina } = await searchParams;
  const numero = typeof pagina === "string" ? Number(pagina) : 1;
  const paginaAtual = Number.isSafeInteger(numero) && numero > 0 ? numero : 1;
  const trilhas = await listarTrilhas().catch(() => null);
  const ativa =
    trilhas?.find((item) => item.slug === trilha) ??
    trilhas?.find((item) => item.slug === "curta") ??
    trilhas?.[0];
  
  const mapa = ativa
  ? await buscarEtapasDaTrilha(ativa.slug, paginaAtual, 3).catch(() => null)
  : null;
  
  const token = await getSessionToken();

  const [progresso, obrasConcluidas] = ativa && token
  ? await Promise.all([
      buscarResumoProgresso(ativa.slug, token).catch(() => null),
      listarObrasConcluidas(token).catch(() => null),
    ])
  : [null, null];

  return (
    <section className={styles.paginaMapa} aria-labelledby="titulo-mapa">
      <header className={styles.topoMapa}>
        <div className={styles.tituloMapa}>
          <h1 id="titulo-mapa">Mapa do Multiverso</h1>
          {trilhas && ativa && (
            <Form action="/mapa" className={styles.seletorTrilha}>
              <label htmlFor="trilha">Trilha</label>
              <select id="trilha" name="trilha" defaultValue={ativa.slug}>
                {trilhas.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.nome}
                  </option>
                ))}
              </select>
              <button type="submit">Abrir trilha</button>
            </Form>
          )}
          <LinkGestaoTrilhas />
        </div>
        {progresso && <BarraProgresso {...progresso} />}
        {ativa && token && !progresso && (
          <p className={styles.avisoMapa} role="alert">
            Não foi possível carregar seu progresso.
          </p>
        )}
      </header>

      {trilhas === null && (
        <p className={styles.avisoMapa} role="alert">
          Não foi possível carregar as trilhas.
        </p>
      )}
      {trilhas?.length === 0 && (
        <p className={styles.avisoMapa}>Nenhuma trilha publicada.</p>
      )}

      {ativa && mapa === null && (
        <p className={styles.avisoMapa} role="alert">
          Não foi possível carregar as obras.
        </p>
      )}
      {mapa?.totalPaginas === 0 && (
        <p className={styles.avisoMapa}>Nenhuma obra nesta trilha.</p>
      )}

      {ativa && mapa && mapa.totalPaginas > 0 && (
        <>
          {mapa.dados.length > 0 ? (
            <MapaMultiverso
              key={`${ativa.slug}-${mapa.pagina}`}
              etapas={mapa.dados}
              obrasConcluidas={obrasConcluidas}
            />
          ) : (
            <p className={styles.avisoMapa}>Esta página não existe nesta trilha.</p>
          )}

          <nav className={styles.paginacao} aria-label="Paginação do mapa">
            {mapa.pagina > 1 ? (
              <Link
                href={{
                  pathname: "/mapa",
                  query: {
                    trilha: ativa.slug,
                    pagina: Math.min(mapa.pagina - 1, mapa.totalPaginas),
                  },
                }}
              >
                Anterior
              </Link>
            ) : (
              <button type="button" disabled>Anterior</button>
            )}

            {mapa.pagina <= mapa.totalPaginas && (
              <span>Página {mapa.pagina} de {mapa.totalPaginas}</span>
            )}

            {mapa.pagina < mapa.totalPaginas ? (
              <Link
                href={{
                  pathname: "/mapa",
                  query: { trilha: ativa.slug, pagina: mapa.pagina + 1 },
                }}
              >
                Próximo
              </Link>
            ) : (
              <button type="button" disabled>Próximo</button>
            )}
          </nav>
        </>
      )}
    </section>
  );
}
