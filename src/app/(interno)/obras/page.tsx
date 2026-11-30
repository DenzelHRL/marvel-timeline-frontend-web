type Obra = {
  id: string;
  slug: string;
  titulo: string;
  tipo: "FILME" | "TEMPORADA";
  anoLancamento: number;
  imagemUrl: string | null;
  resumoSemSpoiler: string;
};

const obras: Obra[] = [
  {
    id: "1",
    slug: "homem-de-ferro-2008",
    titulo: "Homem de Ferro",
    tipo: "FILME",
    anoLancamento: 2008,
    imagemUrl: null,
    resumoSemSpoiler: "Tony Stark cria uma armadura para escapar de um cativeiro e muda sua historia.",
  },
  {
    id: "2",
    slug: "loki-temporada-1",
    titulo: "Loki - Temporada 1",
    tipo: "TEMPORADA",
    anoLancamento: 2021,
    imagemUrl: null,
    resumoSemSpoiler: "Loki e levado por uma organizacao que controla a linha do tempo.",
  },
];

export default function ObrasPage() {
  return (
    <main>
      <h1>Catalogo de obras</h1>

      <ul>
        {obras.map((obra) => (
          <li key={obra.id}>
            {obra.imagemUrl ? (
              <img src={obra.imagemUrl} alt={obra.titulo} />
            ) : (
              <p>Sem imagem</p>
            )}
            <h2>{obra.titulo}</h2>
            <p>
              {obra.tipo} - {obra.anoLancamento}
            </p>
            <p>{obra.resumoSemSpoiler}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
