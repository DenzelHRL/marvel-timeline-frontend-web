"use client"

import { ComentarioItem } from "./ComentarioItem";

type PainelComentariosProps = {
  comentarios: 
    {
        id: string;
        texto: string;
        spoiler: boolean;
    }[]
};

export function PainelComentarios({ comentarios }: PainelComentariosProps) {
    if (comentarios.length === 0) {
        return <p>Nenhum comentário.</p>;
    }

    return (
        <>
            <div className="quantidade-comentarios">
                {comentarios.length} resultado(s)
            </div>
            <div>
                {comentarios.map((c) => (
                    <div className="card-comentario" key={c.id}>
                        <ComentarioItem texto={c.texto} spoiler={c.spoiler} />
                    </div>
                ))}
            </div>
        </>
    )
}