"use client"

import { ComentarioItem } from "./ComentarioItem";
import { useRouter } from "next/navigation";
import { FormComentario } from "./FormComentario";
import {postComentario} from "../../services/comentarios";

type PainelComentariosProps = {
    comentarios: {
        id: string;
        texto: string;
        spoiler: boolean;
    }[];
    slug: string;
    obraId: string;
};

export function PainelComentarios({ slug, obraId, comentarios }: PainelComentariosProps) {

    const router = useRouter();
    async function comentar(texto: string, contemSpoiler: boolean) {
        await postComentario(obraId, texto, contemSpoiler);
        router.refresh();
    }

    return (
        <>
            <div className="obraLink">
                <a href={`/obras/${slug}`}  className="nomeObraLink">
                    <h3>← {slug}</h3>
                </a>
            </div>
            <div className="card-comentario">
                <FormComentario onEnviar={comentar} />
            </div>
            {comentarios.length === 0 ? (
                <p className="comentario-texto">Nenhum comentário.</p>
            ) : (
                <>
                    <div className="quantidade-comentarios">
                        {comentarios.length} comentário(s)
                    </div>
                    <div>
                        {comentarios.map((c) => (
                            <ComentarioItem key={c.id} id={c.id} texto={c.texto} spoiler={c.spoiler} />
                        ))}
                    </div>
                </>
            )}
        </>
    );
}