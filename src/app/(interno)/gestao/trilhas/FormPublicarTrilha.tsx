"use client";

import Link from "next/link";
import { useActionState } from "react";
import { publicarTrilhaAction } from "./actions";

type FormPublicarTrilhaProps = {
  trilhaId: string;
  trilhaSlug: string;
};

export function FormPublicarTrilha({
  trilhaId,
  trilhaSlug,
}: FormPublicarTrilhaProps) {
  const [estado, publicar, publicando] = useActionState(
    publicarTrilhaAction,
    null,
  );

  if (estado && "publicada" in estado) {
    return (
      <section>
        <p role="status">Trilha publicada com sucesso.</p>
        <Link href={`/mapa?trilha=${encodeURIComponent(trilhaSlug)}`}>
          Abrir trilha no mapa
        </Link>
      </section>
    );
  }

  return (
    <form action={publicar}>
      <input type="hidden" name="trilhaId" value={trilhaId} />

      <button type="submit" disabled={publicando}>
        {publicando ? "Publicando..." : "Publicar trilha"}
      </button>

      {estado && "erro" in estado && <p role="alert">{estado.erro}</p>}
    </form>
  );
}