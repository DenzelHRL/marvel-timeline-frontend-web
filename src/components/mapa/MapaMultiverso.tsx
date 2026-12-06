"use client";

import { obterCartaz } from "@/data/cartazes";
import { useState } from "react";
import type { EtapaMapa } from "../../services/trilhas";
import { MarcadorObra } from "./MarcadorObra";
import { PainelDetalheEtapa } from "./PainelDetalheEtapa";
import styles from "./mapa.module.css";

export function MapaMultiverso({ etapas, obrasConcluidas, }: { etapas: EtapaMapa[]; obrasConcluidas: string[] | null; }) {
  const [idSelecionado, setIdSelecionado] = useState<string | null>(null);
  const selecionada = etapas.find((etapa) => etapa.id === idSelecionado);

  return (
    <div className={styles.composicao} data-com-selecao={Boolean(selecionada)}>
    <div className={styles.cartazes}>
      {etapas.map((etapa) => (
        <MarcadorObra
          key={etapa.id}
          titulo={etapa.titulo}
          imagemUrl={obterCartaz(etapa.obraSlug, etapa.imagemUrl)}
          posicao={etapa.posicao}
          selecionado={etapa.id === idSelecionado}
          onSelecionar={() => setIdSelecionado(etapa.id)}
        />
      ))}
    </div>
    
     {selecionada && (<PainelDetalheEtapa key={selecionada.id} etapa={selecionada}
     vista={obrasConcluidas?.includes(selecionada.obraId) ?? null}/>)}
    </div>
  );
}