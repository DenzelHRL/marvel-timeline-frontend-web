"use client";

import axios from "axios";
import { useEffect, useState, type FormEvent } from "react";
import styles from "./FormModalObra.module.css";

export type ObraFormDados = {
  id?: string;
  titulo: string;
  slug: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  resumoSemSpoiler: string;
  resumoComSpoiler?: string | null;
  imagemUrl: string;
  serieId?: string | null;
  numeroTemporada?: number | null;
};

type FormModalObraProps = {
  aberto: boolean;
  obraInicial?: ObraFormDados | null;
  series?: { id: string; titulo: string }[];
  onSalvar: (dados: ObraFormDados) => Promise<void> | void;
  onFechar: () => void;
};

function lerMensagemErro(err: unknown) {
  if (axios.isAxiosError(err)) {
    const msg = err.response?.data?.message;
    if (Array.isArray(msg)) {
      return msg.join(", ");
    }
    if (typeof msg === "string" && msg) {
      return msg;
    }
  }
  return "Nao foi possivel salvar a obra.";
}

export function FormModalObra({
  aberto,
  obraInicial,
  series,
  onSalvar,
  onFechar,
}: FormModalObraProps) {
  const [titulo, setTitulo] = useState("");
  const [slug, setSlug] = useState("");
  const [tipo, setTipo] = useState<"FILME" | "TEMPORADA">("FILME");
  const [ano, setAno] = useState("");
  const [resumo, setResumo] = useState("");
  const [resumoSpoiler, setResumoSpoiler] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [serieId, setSerieId] = useState("");
  const [numeroTemporada, setNumeroTemporada] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!aberto) return;

    setErro("");
    setSalvando(false);
    if (obraInicial) {
      setTitulo(obraInicial.titulo);
      setSlug(obraInicial.slug);
      setTipo(obraInicial.tipo);
      setAno(String(obraInicial.anoLancamento));
      setResumo(obraInicial.resumoSemSpoiler);
      setResumoSpoiler(obraInicial.resumoComSpoiler || "");
      setImagemUrl(obraInicial.imagemUrl || "");
      setSerieId(obraInicial.serieId || "");
      setNumeroTemporada(
        obraInicial.numeroTemporada ? String(obraInicial.numeroTemporada) : ""
      );
    } else {
      setTitulo("");
      setSlug("");
      setTipo("FILME");
      setAno("");
      setResumo("");
      setResumoSpoiler("");
      setImagemUrl("");
      setSerieId("");
      setNumeroTemporada("");
    }
  }, [aberto, obraInicial]);

  if (!aberto) {
    return null;
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");

    if (!titulo.trim()) {
      setErro("Informe o titulo da obra.");
      return;
    }
    if (!slug.trim()) {
      setErro("Informe o slug da obra.");
      return;
    }

    const anoNumero = Number(ano);
    if (!ano || Number.isNaN(anoNumero) || anoNumero < 1900 || anoNumero > 2100) {
      setErro("Informe um ano de lancamento valido.");
      return;
    }

    if (!resumo.trim()) {
      setErro("Informe o resumo sem spoiler.");
      return;
    }

    let payload: ObraFormDados;

    if (tipo === "TEMPORADA") {
      if (!serieId.trim()) {
        setErro("Informe o ID da serie para a temporada.");
        return;
      }
      const numTemp = Number(numeroTemporada);
      if (!numeroTemporada || Number.isNaN(numTemp) || numTemp < 1) {
        setErro("Informe um numero de temporada valido.");
        return;
      }

      payload = {
        id: obraInicial?.id,
        titulo: titulo.trim(),
        slug: slug.trim(),
        tipo,
        anoLancamento: anoNumero,
        resumoSemSpoiler: resumo.trim(),
        resumoComSpoiler: resumoSpoiler.trim() || null,
        imagemUrl: imagemUrl.trim(),
        serieId: serieId.trim(),
        numeroTemporada: numTemp,
      };
    } else {
      payload = {
        id: obraInicial?.id,
        titulo: titulo.trim(),
        slug: slug.trim(),
        tipo,
        anoLancamento: anoNumero,
        resumoSemSpoiler: resumo.trim(),
        resumoComSpoiler: resumoSpoiler.trim() || null,
        imagemUrl: imagemUrl.trim(),
      };
    }

    setSalvando(true);
    try {
      await onSalvar(payload);
    } catch (err) {
      setErro(lerMensagemErro(err));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className={styles.fundo}>
      <div className={styles.caixa} role="dialog" aria-modal="true">
        <h2 className={styles.titulo}>
          {obraInicial ? "Editar obra" : "Nova obra"}
        </h2>

        <form className={styles.form} onSubmit={enviar}>
          <label className={styles.campo}>
            Titulo
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </label>

          <label className={styles.campo}>
            Slug
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </label>

          <label className={styles.campo}>
            Tipo
            <select
              value={tipo}
              onChange={(e) =>
                setTipo(e.target.value as "FILME" | "TEMPORADA")
              }
            >
              <option value="FILME">Filme</option>
              <option value="TEMPORADA">Temporada</option>
            </select>
          </label>

          <label className={styles.campo}>
            Ano de lancamento
            <input
              type="number"
              value={ano}
              onChange={(e) => setAno(e.target.value)}
            />
          </label>

          {tipo === "TEMPORADA" && (
            <>
              <label className={styles.campo}>
                Serie
                {series && series.length > 0 ? (
                  <select
                    value={serieId}
                    onChange={(e) => setSerieId(e.target.value)}
                  >
                    <option value="">Selecione...</option>
                    {series.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.titulo}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={serieId}
                    onChange={(e) => setSerieId(e.target.value)}
                  />
                )}
              </label>

              <label className={styles.campo}>
                Numero da temporada
                <input
                  type="number"
                  value={numeroTemporada}
                  onChange={(e) => setNumeroTemporada(e.target.value)}
                />
              </label>
            </>
          )}

          <label className={styles.campo}>
            URL da imagem (opcional)
            <input
              type="text"
              value={imagemUrl}
              onChange={(e) => setImagemUrl(e.target.value)}
            />
          </label>

          <label className={styles.campo}>
            Resumo sem spoiler
            <textarea
              rows={3}
              value={resumo}
              onChange={(e) => setResumo(e.target.value)}
            />
          </label>

          <label className={styles.campo}>
            Resumo com spoiler (opcional)
            <textarea
              rows={3}
              value={resumoSpoiler}
              onChange={(e) => setResumoSpoiler(e.target.value)}
            />
          </label>

          {erro && (
            <p className={styles.erro} role="alert">
              {erro}
            </p>
          )}

          <div className={styles.acoes}>
            <button
              type="button"
              className={styles.cancelar}
              disabled={salvando}
              onClick={onFechar}
            >
              Cancelar
            </button>
            <button type="submit" className={styles.salvar} disabled={salvando}>
              {salvando ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
