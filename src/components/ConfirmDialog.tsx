"use client";

import styles from "./ConfirmDialog.module.css";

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
    <div className={styles.fundo}>
      <div className={styles.caixa} role="dialog" aria-modal="true">
        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.mensagem}>{mensagem}</p>
        <div className={styles.acoes}>
          <button type="button" className={styles.cancelar} onClick={onCancelar}>
            Cancelar
          </button>
          <button type="button" className={styles.confirmar} onClick={onConfirmar}>
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
