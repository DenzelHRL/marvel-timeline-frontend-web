import { ComentarioItem } from "@/components/comentarios/ComentarioItem";
import { PainelComentarios } from "@/components/comentarios/PainelComentarios";
import './pageComent.css'
import { buscarObra } from "@/services/comentarios";

export default async function ComentariosPage({params}: {params: Promise<{ slug: string }>}) {
  const { slug } = await params;
  const obra = await buscarObra(slug);

  return (
    <section>
      <h1 className="titulo-comentarios">Comentários</h1>
      <PainelComentarios slug={slug} tituloObra={obra.titulo} obraId={obra.id} />
    </section>
  );
}