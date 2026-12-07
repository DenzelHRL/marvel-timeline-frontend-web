"use client";
import { useEffect, useState } from "react";
import { listarParticipacoes } from "../_services/participacoes";

type IndiceVinculos = {
  obraSlug: string;
  versao: number;
  ids: Set<string>;
};

export function useIdsPersonagensVinculados(obraSlug: string, versaoParticipacoes: number) {
  const [indice, setIndice] = useState<IndiceVinculos | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
        setIndice(null);
        setErro(null);
        if (!obraSlug) return;

        const controlador = new AbortController();

        async function carregarVinculos() {
        try {
            const limite = 50;
            const primeira = await listarParticipacoes(obraSlug, 1, limite, controlador.signal);
            const ids = new Set(primeira.itens.map((item) => item.personagemId));

            for (let pagina = 2; pagina <= primeira.meta.totalPaginas; pagina++) {
                const resposta = await listarParticipacoes(obraSlug, pagina, limite, controlador.signal);

                for (const item of resposta.itens) {
                    ids.add(item.personagemId);
                }
            }

            if (!controlador.signal.aborted) {
            setIndice({ obraSlug, versao: versaoParticipacoes, ids });
            }
        } catch {
            if (!controlador.signal.aborted) {
            setErro("Não foi possível verificar os vínculos desta obra.");
            }
        }
        }

        void carregarVinculos();

        return () => controlador.abort();
    }, [obraSlug, versaoParticipacoes]);

  const idsVinculados = indice?.obraSlug === obraSlug && indice.versao === versaoParticipacoes ? indice.ids : null;

  return { idsVinculados, erroVinculos: erro };
}