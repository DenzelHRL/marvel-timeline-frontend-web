import { ComentarioItem } from "@/components/comentarios/ComentarioItem";
import { PainelComentarios } from "@/components/comentarios/PainelComentarios";
import './pageComent.css'
import { buscarComentariosObra, buscarObra } from "@/services/comentarios";

export default async function ComentariosPage({params}: {params: Promise<{ slug: string }>;}) {
  const { slug } = await params;
  const obra = await buscarObra(slug);
  const resposta = await buscarComentariosObra(slug, 1);

  return (
    <main>
      <h1 className="titulo-comentarios">Comentários</h1>
      <PainelComentarios slug={slug} obraId={obra.id} tituloObra={obra.titulo}
        comentarios={resposta.dados.map((c) => ({
          id: c.id,
          texto: c.texto,
          spoiler: c.contemSpoiler,
        }))}
      />
    </main>
  );
}