import { ComentarioItem } from "../../components/comentarios/ComentarioItem";
import { PainelComentarios } from "../../components/comentarios/PainelComentarios";

export default async function ComentariosPage() {
  return (
    <>
    <main>
      <h1>Comentários</h1>
      <PainelComentarios comentarios={[
        { id: "1", texto: "Filme Labubu", spoiler: false }, 
        { id: "2", texto: "Todos morrem", spoiler: true }, 
        { id: "3", texto: "spoiler", spoiler: true }]} 
      />
    </main>
    </>
  );
}