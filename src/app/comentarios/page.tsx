import { ComentarioItem } from "../../components/comentarios/ComentarioItem";
import { PainelComentarios } from "../../components/comentarios/PainelComentarios";
import './pageComent.css'
import { buscarComentariosObra } from "../../services/comentarios";

export default async function ComentariosPage() {
  const slugTeste = "vingadores-guerra-infinita";
  const resposta = await buscarComentariosObra(slugTeste, 1);

  return (
    <main>
      <h1 className="titulo-comentarios">Comentários</h1>
      <PainelComentarios slug={slugTeste} 
        comentarios={resposta.dados.map((c) => ({
          id: c.id,
          texto: c.texto,
          spoiler: c.contemSpoiler,
        }))}
      />
    </main>
  );
}