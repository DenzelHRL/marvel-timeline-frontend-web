import { ComentarioItem } from "../../components/comentarios/ComentarioItem";

export default async function ComentariosPage() {
  return (
    <main>
      <h1>Comentários</h1>
      <ComentarioItem texto="Filme Labubu" spoiler={false} />
      <ComentarioItem texto="Todos morrem" spoiler={true} />
      <ComentarioItem texto="spoiler" spoiler={true} />
    </main>
  );
}