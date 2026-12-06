"use client";

import { comCartaz } from "@/data/cartazes";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buscarObraPorSlug, type Obra } from "@/services/obras";
import styles from "./DetalheObra.module.css";

export function DetalheObra({ slug }: { slug: string }) {
  const [obra, setObra] = useState<Obra | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [naoEncontrada, setNaoEncontrada] = useState(false);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);
  const [spoilerAberto, setSpoilerAberto] = useState(false);
  const [carregandoSpoiler, setCarregandoSpoiler] = useState(false);
  const [erroSpoiler, setErroSpoiler] = useState("");
  const [imagemComErro, setImagemComErro] = useState(false);

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setNaoEncontrada(false);
      setErro("");
      setSpoilerAberto(false);
      setErroSpoiler("");
      setImagemComErro(false);

      try {
        const dados = await buscarObraPorSlug(slug);
        if (!cancelado) {
          setObra(comCartaz(dados));
        }
      } catch (err) {
        if (cancelado) return;
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setNaoEncontrada(true);
        } else {
          setErro("Nao foi possivel carregar os detalhes da obra.");
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [slug, tentativa]);

  async function revelarSpoiler() {
    setCarregandoSpoiler(true);
    setErroSpoiler("");

    try {
      const dados = await buscarObraPorSlug(slug, true);
      setObra(comCartaz(dados));
      setSpoilerAberto(true);
    } catch {
      setErroSpoiler("Nao foi possivel carregar o resumo com spoiler.");
    } finally {
      setCarregandoSpoiler(false);
    }
  }

  if (carregando) {
    return (
      <section className={styles.pagina}>
        <p className={styles.estado}>Carregando obra...</p>
      </section>
    );
  }

  if (naoEncontrada) {
    return (
      <section className={styles.pagina}>
        <div className={styles.estado}>
          <h1>Obra nao encontrada</h1>
          <p>Essa obra nao existe ou nao esta publicada.</p>
          <Link href="/obras" className={styles.voltar}>
            Voltar para o catalogo
          </Link>
        </div>
      </section>
    );
  }

  if (erro || !obra) {
    return (
      <section className={styles.pagina}>
        <div className={styles.estado}>
          <p>{erro || "Nao foi possivel carregar a obra."}</p>
          <button
            type="button"
            className={styles.botao}
            onClick={() => setTentativa((n) => n + 1)}
          >
            Tentar novamente
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.pagina}>
      <Link href="/obras" className={styles.voltar}>
        Voltar para o catalogo
      </Link>

      <div className={styles.painel}>
        <div className={styles.capa}>
          {obra.imagemUrl && !imagemComErro ? (
            <img
              src={obra.imagemUrl}
              alt={obra.titulo}
              onError={() => setImagemComErro(true)}
            />
          ) : (
            <span>Sem imagem</span>
          )}
        </div>

        <div className={styles.info}>
          <p className={styles.meta}>
            {obra.tipo} - {obra.anoLancamento}
          </p>
          <h1 className={styles.titulo}>{obra.titulo}</h1>
          <p className={styles.resumo}>{obra.resumoSemSpoiler}</p>

          <div className={styles.blocoSpoiler}>
            {!spoilerAberto ? (
              <button
                type="button"
                className={styles.botao}
                disabled={carregandoSpoiler}
                onClick={revelarSpoiler}
              >
                {carregandoSpoiler ? "Carregando..." : "Revelar spoiler"}
              </button>
            ) : (
              <div className={styles.caixaSpoiler}>
                <h2>Resumo com spoiler</h2>
                <p>
                  {obra.resumoComSpoiler ||
                    "Nenhum resumo com spoiler cadastrado para esta obra."}
                </p>
              </div>
            )}

            {erroSpoiler && <p className={styles.erro}>{erroSpoiler}</p>}
          </div>

          <Link
            href={`/obras/${obra.slug}/comentarios`}
            className={styles.linkComentarios}
          >
            Ver comentarios
          </Link>
        </div>
      </div>
    </section>
  );
}
