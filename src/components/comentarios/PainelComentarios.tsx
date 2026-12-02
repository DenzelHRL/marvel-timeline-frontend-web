import { ComentarioItem } from "./ComentarioItem";

type PainelComentariosProps = {
    comentarios: {
        id: string;
        texto: string;
        spoiler: boolean;
    }[];
    slug: string;
};

export async function PainelComentarios({ slug, comentarios }: PainelComentariosProps) {
    if (comentarios.length === 0) {
        return <p className="comentario-texto">Nenhum comentário.</p>;
    }

    return (
        <>
            <div className="obraLink">
                <a href={`api/p1//obras/${slug}`}  className="nomeObraLink">
                    <h3>← {slug}</h3>
                </a>
            </div>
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