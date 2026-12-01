import { ComentarioItem } from "../../components/comentarios/ComentarioItem";
import { PainelComentarios } from "../../components/comentarios/PainelComentarios";
import './pageComent.css'
import { buscarComentariosObra } from "../../services/comentarios";

export default async function ComentariosPage() {
  const resposta = await buscarComentariosObra("vingadores-guerra-infinita", 1);

  return (
    <main>
      <h1 className="titulo-comentarios">Comentários</h1>
      <PainelComentarios
        comentarios={resposta.dados.map((c) => ({
          id: c.id,
          texto: c.texto,
          spoiler: c.contemSpoiler,
        }))}
      />
    </main>
  );
}