"use client";

import type { ReactNode } from "react";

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
    <div>
      {data.length === 0 ? (
        <p>Nenhum registro encontrado.</p>
      ) : (
        <table>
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

      <div>
        <button
          type="button"
          onClick={() => onMudarPagina(pagina - 1)}
          disabled={pagina <= 1}
        >
          Anterior
        </button>

        <span>
          {" "}
          Pagina {pagina} de {totalPaginas || 1}{" "}
        </span>

        <button
          type="button"
          onClick={() => onMudarPagina(pagina + 1)}
          disabled={pagina >= totalPaginas}
        >
          Proximo
        </button>
      </div>
    </div>
  );
}
