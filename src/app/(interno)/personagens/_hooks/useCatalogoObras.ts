"use client";
import { useEffect, useState } from "react";
import { listarObras, type Obra } from "@/services/obras";

export function useCatalogoObras() {
  const [obras, setObras] = useState<Obra[]>([]);
  const [carregandoObras, setCarregandoObras] = useState(true);
  const [erroObras, setErroObras] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;

    async function carregarObras() {
      try {
        const limite = 50;
        const primeira = await listarObras({ pagina: 1, limite });
        if (!ativo) return;

        const catalogo = [...primeira.dados];

        for (let pagina = 2; pagina <= primeira.totalPaginas; pagina++) {
          const resposta = await listarObras({ pagina, limite });
          if (!ativo) return;

          catalogo.push(...resposta.dados);
        }

        setObras(catalogo);
      } catch {
        if (ativo) setErroObras("Não foi possível carregar as obras.");
      } finally {
        if (ativo) setCarregandoObras(false);
      }
    }

    void carregarObras();

    return () => {
      ativo = false;
    };
  }, []);

  return { obras, carregandoObras, erroObras };
}