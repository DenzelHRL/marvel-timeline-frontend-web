import styles from "./mapa.module.css";
type MarcadorObraProps = {
  titulo: string;
   posicao: number,
  selecionado: boolean;
  onSelecionar: () => void;
}

export function MarcadorObra({
  titulo,
  posicao,
  selecionado,
  onSelecionar,
}: MarcadorObraProps) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={onSelecionar}
      className={styles.cartaz}
    >
      <span>{posicao} - </span>
      <strong>{titulo}</strong>
    </button>
  );
}