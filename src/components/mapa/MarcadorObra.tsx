import styles from "./mapa.module.css";
import { useState } from "react";
type MarcadorObraProps = {
  titulo: string;
  imagemUrl: string | null;
  posicao: number,
  selecionado: boolean;
  onSelecionar: () => void;
}

export function MarcadorObra({
  titulo,
  imagemUrl,
  posicao,
  selecionado,
  onSelecionar,
}: MarcadorObraProps) {
   const [imagemComErro, setImagemComErro] = useState<string | null>(null);

  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={onSelecionar}
      className={styles.cartaz}
    >
      <span>
        {posicao}
        {selecionado && (<span className={styles.marcadorDestino} aria-hidden="true" />
      )}
      </span>
       {imagemUrl && imagemUrl !== imagemComErro ? (
        <img
          src={imagemUrl}
          alt=""
          className={styles.imagemCartaz}
          onError={() => setImagemComErro(imagemUrl)}
        />
        ) : (
      <span aria-hidden="true" className={styles.simboloCartaz}>🎬</span>
        )}
      <strong>{titulo}</strong>
    </button>
  );
}