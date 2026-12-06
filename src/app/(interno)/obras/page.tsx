"use client";

import { comCartaz } from "@/data/cartazes";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { listarObras, type Obra } from "@/services/obras";
import styles from "./obras.module.css";

export default function ObrasPage() {
  const { hasPermission } = useAuth();
  const podeGerenciar = hasPermission("obras:editar");

  const [obras, setObras] = useState<Obra[]>([]);
  const [tipo, setTipo] = useState("");
  const [ano, setAno] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);
  const [imgErro, setImgErro] = useState<string[]>([]);

  const limite = 8;

  useEffect(() => {
    const anoTexto = ano.trim();
    const anoNumero = Number(anoTexto);

    if (
      anoTexto &&
      (anoTexto.length < 4 ||
        Number.isNaN(anoNumero) ||
        anoNumero < 1900 ||
        anoNumero > 2100)
    ) {
      return;
    }

    let cancelado = false;

    async function buscar() {
      setCarregando(true);
      setErro("");

      try {
        const res = await listarObras({
          tipo: tipo ? (tipo as "FILME" | "TEMPORADA") : undefined,
          anoLancamento: anoTexto ? anoNumero : undefined,
          pagina,
          limite,
        });

        if (cancelado) return;

        setObras(res.dados.map(comCartaz));
        setTotalPaginas(res.totalPaginas);
      } catch {
        if (cancelado) return;
        setErro("Nao foi possivel carregar as obras.");
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    buscar();

    return () => {
      cancelado = true;
    };
  }, [tipo, ano, pagina, tentativa]);

  function mudarTipo(novoTipo: string) {
    setTipo(novoTipo);
    setPagina(1);
  }

  function mudarAno(novoAno: string) {
    setAno(novoAno);
    setPagina(1);
  }

  function limpar() {
    setTipo("");
    setAno("");
    setPagina(1);
  }

  return (
    <section className={styles.pagina}>
      <div className={styles.topo}>
        <h1 className={styles.titulo}>Catalogo de obras</h1>

        <div className={styles.filtros}>
          <label className={styles.campo}>
            Tipo
            <select value={tipo} onChange={(e) => mudarTipo(e.target.value)}>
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
              onChange={(e) => mudarAno(e.target.value)}
            />
          </label>

          <button type="button" className={styles.limpar} onClick={limpar}>
            Limpar
          </button>

          {podeGerenciar && (
            <Link href="/gestao/obras" className={styles.limpar}>
              Gerenciar obras
            </Link>
          )}
        </div>
      </div>

      {carregando ? (
        <p className={styles.vazio}>Carregando obras...</p>
      ) : erro ? (
        <div className={styles.vazio}>
          <p>{erro}</p>
          <button
            type="button"
            className={styles.limpar}
            onClick={() => setTentativa((n) => n + 1)}
          >
            Tentar novamente
          </button>
        </div>
      ) : obras.length === 0 ? (
        <p className={styles.vazio}>Nenhuma obra encontrada.</p>
      ) : (
        <>
          <ul className={styles.grade}>
            {obras.map((obra) => (
              <li key={obra.id} className={styles.card}>
                <div className={styles.capa}>
                  {obra.imagemUrl && !imgErro.includes(obra.id) ? (
                    <img
                      src={obra.imagemUrl}
                      alt={obra.titulo}
                      onError={() => setImgErro([...imgErro, obra.id])}
                    />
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
                  <Link href={`/obras/${obra.slug}`} className={styles.meta}>
                    Ver detalhes
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.paginacao}>
            <button
              type="button"
              className={styles.limpar}
              disabled={pagina <= 1}
              onClick={() => setPagina((p) => p - 1)}
            >
              Anterior
            </button>

            <span>
              Pagina {pagina} de {totalPaginas || 1}
            </span>

            <button
              type="button"
              className={styles.limpar}
              disabled={pagina >= totalPaginas}
              onClick={() => setPagina((p) => p + 1)}
            >
              Proximo
            </button>
          </div>
        </>
      )}
    </section>
  );
}
