import { MapaMultiverso } from "../../../components/mapa/MapaMultiverso";
import { buscarEtapasDaTrilha, listarTrilhas } from "../../../services/trilhas";
import { BarraProgresso } from "../../../components/mapa/BarraProgresso";
import { buscarResumoProgresso, listarObrasConcluidas } from "../../../services/progresso";
import { cookies } from "next/headers";
import styles from "../../../components/mapa/mapa.module.css";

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
  
  const token = (await cookies()).get("token")?.value;

  const [progresso, obrasConcluidas] = ativa && token
  ? await Promise.all([
      buscarResumoProgresso(ativa.slug, token).catch(() => null),
      listarObrasConcluidas(token).catch(() => null),
    ])
  : [null, null];

  return (
    <main className={styles.paginaMapa}>
      <h1>Mapa do Multiverso</h1>

      {trilhas === null && <p>Não foi possível carregar as trilhas.</p>}
      {trilhas?.length === 0 && <p>Nenhuma trilha publicada.</p>}

      {trilhas && ativa && (
        <>
          <form action="/mapa" method="get">
            <label htmlFor="trilha">Trilha</label>
            <select id="trilha" name="trilha" defaultValue={ativa.slug}>
              {trilhas.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.nome}
                </option>
              ))}
            </select>
            <button type="submit">Abrir trilha</button>
          </form>
          {progresso && <BarraProgresso {...progresso} />}
          {token && !progresso && (
            <p>Não foi possível carregar seu progresso.</p>
          )}

      {mapa === null && <p>Não foi possível carregar as obras.</p>}
      {mapa?.totalPaginas === 0 && <p>Nenhuma obra nesta trilha.</p>}

      {mapa && mapa.totalPaginas > 0 && (
        <>
          {mapa.dados.length > 0 ? (
            <MapaMultiverso
              key={`${ativa.slug}-${mapa.pagina}`}
              etapas={mapa.dados}
              obrasConcluidas={obrasConcluidas}
            />
          ) : (
            <p>Esta página não existe nesta trilha.</p>
          )}

          <form action="/mapa" method="get" aria-label="Paginação do mapa">
            <input type="hidden" name="trilha" value={ativa.slug} />

            <button
              type="submit"
              name="pagina"
              value={Math.min(mapa.pagina - 1, mapa.totalPaginas)}
              disabled={mapa.pagina <= 1}
            >
              Anterior
            </button>

            {mapa.pagina <= mapa.totalPaginas && (
              <span> Página {mapa.pagina} de {mapa.totalPaginas} </span>
            )}

            <button
              type="submit"
              name="pagina"
              value={mapa.pagina + 1}
              disabled={mapa.pagina >= mapa.totalPaginas}
            >
              Próximo
            </button>
          </form>
        </>
      )}
      </>
      )}
    </main>
  );
}