import { ComentarioItem } from "./ComentarioItem";

type PainelComentariosProps = {
    comentarios: {
        id: string;
        texto: string;
        spoiler: boolean;
    }[];
};

export function PainelComentarios({ comentarios }: PainelComentariosProps) {
    if (comentarios.length === 0) {
        return <p className="comentario-texto">Nenhum comentário.</p>;
    }

    return (
        <>
        <div className="quantidade-comentarios">
            {comentarios.length} resultado(s)
          </div>
          <div>
            {comentarios.map((c) => (
             <ComentarioItem key={c.id} id={c.id} texto={c.texto} spoiler={c.spoiler} />
            ))}
          </div>
        </>
    );
}