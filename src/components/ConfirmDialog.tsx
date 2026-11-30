"use client";

type ConfirmDialogProps = {
  aberto: boolean;
  titulo: string;
  mensagem: string;
  textoConfirmar?: string;
  onConfirmar: () => void;
  onCancelar: () => void;
};

export function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = "Confirmar",
  onConfirmar,
  onCancelar,
}: ConfirmDialogProps) {
  if (!aberto) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true">
      <h2>{titulo}</h2>
      <p>{mensagem}</p>
      <div>
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="button" onClick={onConfirmar}>
          {textoConfirmar}
        </button>
      </div>
    </div>
  );
}
