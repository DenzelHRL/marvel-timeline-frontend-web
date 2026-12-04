import axios from "axios";
import { api } from "../lib/api/client";

export type ComentarioApi = {
    id: string;
    obraId: string;
    usuarioId: string;
    texto: string;
    contemSpoiler: boolean;
    status: "PUBLICADO" | "OCULTO" | "REMOVIDO";
    criadoEm: string;
    atualizadoEm: string;
};

export type ObraApi = {
    id: string;
    slug: string;
    titulo: string;
};

type Pagina<T> = {
    dados: T[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPaginas: number;
    };
};

async function consultarPagina<T>(endpoint: string): Promise<Pagina<T>> {
    const p1 = process.env.MARVEL_API_URL ?? "http://localhost:3000";
    const resposta = await fetch(new URL(endpoint, p1), { cache: "no-store"});

    if (!resposta.ok) {
        throw new Error(`Erro ao consultar a API. HTTP ${resposta.status}`);
    }

    return resposta.json();
}

export async function buscarComentariosObra(slug: string, pagina: number) {
    return consultarPagina<ComentarioApi>(
        `/obras/${encodeURIComponent(slug)}/comentarios?pagina=${pagina}&limite=20`,
    );
}

export async function buscarObra(slug: string): Promise<ObraApi> {
    const p1 = process.env.MARVEL_API_URL ?? "http://localhost:3000";
    const resposta = await fetch(new URL(`/obras/${encodeURIComponent(slug)}`, p1), { cache: "no-store" });

    if (!resposta.ok) {
        throw new Error(`Erro ao consultar a API. HTTP ${resposta.status}`);
    }

    return resposta.json();
}

export async function revelarTexto(id: string) {
    const resposta = await fetch(`/api/p1/comentarios/${encodeURIComponent(id)}?revelarSpoilers=true`, {cache: "no-store"});
 
    if (!resposta.ok) {
        throw new Error(`Erro ao consultar a API. HTTP ${resposta.status}`);
    }

    const comentario: ComentarioApi = await resposta.json();
    return comentario.texto;
}

export async function postComentario(obraId: string, texto: string, contemSpoiler: boolean) {
    try {
        const resposta = await api.post(
            `/obras/${encodeURIComponent(obraId)}/comentarios`,
            { texto, contemSpoiler },
        );
        return resposta.data;
    } catch (e) {
        if (axios.isAxiosError(e) && e.response?.status === 403) {
            throw new Error("Você não tem permissão para comentar.");
        }
        throw new Error("Não foi possível publicar o comentário.");
    }
}