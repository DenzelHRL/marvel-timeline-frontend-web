"use client";

import { useState } from "react";
import { MarcadorObra } from "../../../components/mapa/MarcadorObra";

const titulos = ["Homem de Ferro", "Vingadores: Guerra Infinita"];

export default function MapaPage() {
    const [obraSelecionada, setObraSelecionada] = useState<string | null>(null);

    return (
        <main>
        <h1>Mapa do Multiverso</h1>
        {titulos.map((titulo) => (
        <MarcadorObra
          key={titulo}
          titulo={titulo}
          selecionado={obraSelecionada === titulo}
          onSelecionar={() => setObraSelecionada(titulo)}
        />
      ))}

      {obraSelecionada && <p>Obra selecionada: {obraSelecionada}</p>}
    </main>
    );
}