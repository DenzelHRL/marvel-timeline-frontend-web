"use client";

import { useState } from "react";
import styles from "./obras.module.css";

type Obra = {
  id: string;
  slug: string;
  titulo: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  imagemUrl: string | null;
  resumoSemSpoiler: string;
};

const obras: Obra[] = [
  {
    id: "1",
    slug: "homem-de-ferro-2008",
    titulo: "Homem de Ferro",
    tipo: "FILME",
    anoLancamento: 2008,
    imagemUrl: null,
    resumoSemSpoiler: "Tony Stark cria uma armadura para escapar de um cativeiro e muda sua historia.",
  },
  {
    id: "2",
    slug: "loki-temporada-1",
    titulo: "Loki - Temporada 1",
    tipo: "TEMPORADA",
    anoLancamento: 2021,
    imagemUrl: null,
    resumoSemSpoiler: "Loki e levado por uma organizacao que controla a linha do tempo.",
  },
];

export default function ObrasPage() {
  const [tipo, setTipo] = useState("");
  const [ano, setAno] = useState("");

  const filtradas = obras.filter((item) => {
    if (tipo && item.tipo !== tipo) return false;
    if (ano && String(item.anoLancamento) !== ano.trim()) return false;
    return true;
  });

  function limpar() {
    setTipo("");
    setAno("");
  }

  return (
    <main className={styles.pagina}>
      <div className={styles.topo}>
        <h1 className={styles.titulo}>Catalogo de obras</h1>

        <div className={styles.filtros}>
          <label className={styles.campo}>
            Tipo
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="">Todos</option>
              <option value="FILME">Filme</option>
              <option value="TEMPORADA">Temporada</option>
            </select>
          </label>

          <label className={styles.campo}>
            Ano
            <input
              type="number"
              placeholder="ex: 2008"
              value={ano}
              onChange={(e) => setAno(e.target.value)}
            />
          </label>

          <button type="button" className={styles.limpar} onClick={limpar}>
            Limpar
          </button>
        </div>
      </div>

      {filtradas.length === 0 ? (
        <p className={styles.vazio}>Nenhuma obra encontrada.</p>
      ) : (
        <ul className={styles.grade}>
          {filtradas.map((obra) => (
            <li key={obra.id} className={styles.card}>
              <div className={styles.capa}>
                {obra.imagemUrl ? (
                  <img src={obra.imagemUrl} alt={obra.titulo} />
                ) : (
                  <span>Sem imagem</span>
                )}
              </div>
              <div className={styles.info}>
                <span className={styles.meta}>
                  {obra.tipo} - {obra.anoLancamento}
                </span>
                <h2>{obra.titulo}</h2>
                <p className={styles.resumo}>{obra.resumoSemSpoiler}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
