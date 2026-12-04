"use client";

import type { ReactNode } from "react";
import styles from "./DataTable.module.css";

export type Coluna<T> = {
  key: keyof T & string;
  header: string;
};

type DataTableProps<T extends { id: string }> = {
  columns: Coluna<T>[];
  data: T[];
  pagina: number;
  totalPaginas: number;
  onMudarPagina: (novaPagina: number) => void;
  renderAcoes?: (item: T) => ReactNode;
};

export function DataTable<T extends { id: string }>({
  columns,
  data,
  pagina,
  totalPaginas,
  onMudarPagina,
  renderAcoes,
}: DataTableProps<T>) {
  return (
    <div className={styles.caixa}>
      {data.length === 0 ? (
        <p className={styles.vazio}>Nenhum registro encontrado.</p>
      ) : (
        <table className={styles.tabela}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.header}</th>
              ))}
              {renderAcoes && <th>Acoes</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                {columns.map((col) => (
                  <td key={col.key}>{String(item[col.key] ?? "-")}</td>
                ))}
                {renderAcoes && <td>{renderAcoes(item)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className={styles.paginacao}>
        <button
          type="button"
          className={styles.botao}
          onClick={() => onMudarPagina(pagina - 1)}
          disabled={pagina <= 1}
        >
          Anterior
        </button>

        <span>
          Pagina {pagina} de {totalPaginas || 1}
        </span>

        <button
          type="button"
          className={styles.botao}
          onClick={() => onMudarPagina(pagina + 1)}
          disabled={pagina >= totalPaginas}
        >
          Proximo
        </button>
      </div>
    </div>
  );
}
