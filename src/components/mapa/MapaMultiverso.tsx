"use client";

import { useState } from "react";
import type { EtapaMapa } from "../../services/trilhas";
import { MarcadorObra } from "./MarcadorObra";

export function MapaMultiverso({ etapas }: { etapas: EtapaMapa[] }) {
  const [idSelecionado, setIdSelecionado] = useState<string | null>(null);
  const selecionada = etapas.find((etapa) => etapa.id === idSelecionado);

  return (
    <div>
      {etapas.map((etapa) => (
        <MarcadorObra
          key={etapa.id}
          titulo={etapa.titulo}
          selecionado={etapa.id === idSelecionado}
          onSelecionar={() => setIdSelecionado(etapa.id)}
        />
      ))}

      {selecionada && <p>Obra selecionada: {selecionada.titulo}</p>}
    </div>
  );
}