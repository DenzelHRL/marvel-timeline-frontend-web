"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buscarObraPorSlug, type Obra } from "@/services/obras";

export function DetalheObra({ slug }: { slug: string }) {
  const [obra, setObra] = useState<Obra | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [naoEncontrada, setNaoEncontrada] = useState(false);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);
  const [spoilerAberto, setSpoilerAberto] = useState(false);
  const [carregandoSpoiler, setCarregandoSpoiler] = useState(false);
  const [erroSpoiler, setErroSpoiler] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setNaoEncontrada(false);
      setErro("");
      setSpoilerAberto(false);
      setErroSpoiler("");

      try {
        const dados = await buscarObraPorSlug(slug);
        if (!cancelado) {
          setObra(dados);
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
      setObra(dados);
      setSpoilerAberto(true);
    } catch {
      setErroSpoiler("Nao foi possivel carregar o resumo com spoiler.");
    } finally {
      setCarregandoSpoiler(false);
    }
  }

  if (carregando) {
    return (
      <section>
        <p>Carregando obra...</p>
      </section>
    );
  }

  if (naoEncontrada) {
    return (
      <section>
        <h1>Obra nao encontrada</h1>
        <p>Essa obra nao existe ou nao esta publicada.</p>
        <Link href="/obras">Voltar para o catalogo</Link>
      </section>
    );
  }

  if (erro || !obra) {
    return (
      <section>
        <p>{erro || "Nao foi possivel carregar a obra."}</p>
        <button type="button" onClick={() => setTentativa((n) => n + 1)}>
          Tentar novamente
        </button>
      </section>
    );
  }

  return (
    <section>
      <p>
        <Link href="/obras">Voltar para o catalogo</Link>
      </p>

      <div>
        {obra.imagemUrl ? (
          <img src={obra.imagemUrl} alt={obra.titulo} />
        ) : (
          <p>Sem imagem</p>
        )}
      </div>

      <p>
        {obra.tipo} - {obra.anoLancamento}
      </p>
      <h1>{obra.titulo}</h1>
      <p>{obra.resumoSemSpoiler}</p>

      <div>
        {!spoilerAberto ? (
          <button
            type="button"
            disabled={carregandoSpoiler}
            onClick={revelarSpoiler}
          >
            {carregandoSpoiler ? "Carregando..." : "Revelar spoiler"}
          </button>
        ) : (
          <div>
            <h2>Resumo com spoiler</h2>
            <p>
              {obra.resumoComSpoiler ||
                "Nenhum resumo com spoiler cadastrado para esta obra."}
            </p>
          </div>
        )}

        {erroSpoiler && <p>{erroSpoiler}</p>}
      </div>
    </section>
  );
}
