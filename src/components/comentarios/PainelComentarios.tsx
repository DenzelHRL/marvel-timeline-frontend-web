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
            <div>
                {comentarios.length} resultado(s)
            </div>
            <div>
                {comentarios.map((c) => (
                    <ComentarioItem key={c.id} texto={c.texto} spoiler={c.spoiler} />
                ))}
            </div>
        </>
    )
}