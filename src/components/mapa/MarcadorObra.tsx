type MarcadorObraProps = {
  titulo: string;
  selecionado: boolean;
  onSelecionar: () => void;
}

export function MarcadorObra({
  titulo,
  selecionado,
  onSelecionar,
}: MarcadorObraProps) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={onSelecionar}
      style={{ fontWeight: selecionado ? "bold" : "normal" }}
    >
      {titulo}
    </button>
  );
}