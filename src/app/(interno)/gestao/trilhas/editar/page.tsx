import Link from "next/link";
import { listarTrilhas } from "../../../../../services/trilhas";
import { FormEditarTrilha } from "../FormEditarTrilha";

export default async function EditarTrilhasPage() {
  const trilhas = await listarTrilhas().catch(() => null);

  return (
    <main>
      <h1>Editar trilhas publicadas</h1>
      <Link href="/gestao/trilhas">Voltar à gestão de trilhas</Link>

      {trilhas === null && (
        <p role="alert">Não foi possível carregar as trilhas.</p>
      )}
      {trilhas?.length === 0 && <p>Nenhuma trilha publicada.</p>}

      {trilhas?.map((trilha) => (
        <FormEditarTrilha key={trilha.id} trilha={trilha} />
      ))}
    </main>
  );
}