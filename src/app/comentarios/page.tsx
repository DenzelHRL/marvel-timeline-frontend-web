import { ComentarioItem } from "../../components/comentarios/ComentarioItem";
import { PainelComentarios } from "../../components/comentarios/PainelComentarios";
import './pageComent.css'
import { buscarComentariosObra } from "../../services/comentarios";

export default async function ComentariosPage() {
  const slugTeste = "vingadores-guerra-infinita";
  const obraIdteste = "f24798fe-bffc-488c-9875-852ea10209b7";
  const resposta = await buscarComentariosObra(slugTeste, 1);

  return (
    <main>
      <h1 className="titulo-comentarios">Comentários</h1>
      <PainelComentarios slug={slugTeste} obraId={obraIdteste}
        comentarios={resposta.dados.map((c) => ({
          id: c.id,
          texto: c.texto,
          spoiler: c.contemSpoiler,
        }))}
      />
    </main>
  );
}