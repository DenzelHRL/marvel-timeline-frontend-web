"use client"

import { ComentarioItem } from "./ComentarioItem";
import { useRouter } from "next/navigation";
import { FormComentario } from "./FormComentario";
import {postComentario} from "../../services/comentarios";
import Link from "next/link";
import { useAuth } from "../../contexts/AuthContext";

type PainelComentariosProps = {
    comentarios: {
        id: string;
        texto: string;
        spoiler: boolean;
    }[];
    slug: string;
    obraId: string;
    tituloObra: string;
};

export function PainelComentarios({ slug, obraId, comentarios, tituloObra }: PainelComentariosProps) {

    const router = useRouter();
    const { hasPermission } = useAuth();

    async function comentar(texto: string, contemSpoiler: boolean) {
        await postComentario(obraId, texto, contemSpoiler);
        router.refresh();
    }

    return (
        <>
            <div className="obraLink">
                <Link href={`/obras/${slug}`} className="nomeObraLink">
                    <h3>← {tituloObra}</h3>
                </Link>
            </div>

            {hasPermission("comentarios:criar") && (
                <div className="card-comentario">
                    <FormComentario onEnviar={comentar} />
                </div>
            )}
            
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