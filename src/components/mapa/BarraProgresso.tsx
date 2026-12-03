type BarraProgressoProps = {
  concluidas: number;
  totalObras: number;
  percentualConclusao: number;
};

export function BarraProgresso({
  concluidas,
  totalObras,
  percentualConclusao,
}: BarraProgressoProps) {
  return (
    <div>
      <p>
        {concluidas} de {totalObras} obras concluídas ({percentualConclusao}%)
      </p>
      <progress
        aria-label="Progresso da trilha"
        value={percentualConclusao}
        max={100}
      />
    </div>
  );
}