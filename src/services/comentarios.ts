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

export type RespostaComentarios = Pagina<ComentarioApi>;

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

export async function listarComentarios(slug: string, pagina: number, contemSpoiler: string, usuarioId: string) {
    const resposta = await api.get<RespostaComentarios>(
        `/obras/${encodeURIComponent(slug)}/comentarios`,
        {
            params: {
                pagina,
                limite: 10,
                contemSpoiler: contemSpoiler || undefined,
                usuarioId: usuarioId || undefined,
            },
        },
    );
    return resposta.data;
}

export async function editarComentario(id: string, texto: string, contemSpoiler: boolean) {
    await api.patch(`/comentarios/${encodeURIComponent(id)}`, { texto, contemSpoiler })
        .catch(() => {
            throw new Error("Não foi possível editar o comentário.");
        });
}

export async function excluirComentario(id: string) {
    await api.delete(`/comentarios/${encodeURIComponent(id)}`)
        .catch(() => {
            throw new Error("Não foi possível excluir o comentário.");
        });
}

export async function admComentario(id: string, status: "OCULTO" | "PUBLICADO") {
    await api.patch(`/admin/comentarios/${encodeURIComponent(id)}/moderacao`, { status})
        .catch(() => {
            throw new Error("Não foi possível moderar o comentário.");
        })

}

export async function admListaComents(pagina: number, status:string, contemSpoiler: string){
    const resposta = await api.get<RespostaComentarios>(`/admin/comentarios`, {
        params: {
            pagina, limite: 10, status: status || undefined, contemSpoiler: contemSpoiler || undefined
        }
    })
    return resposta.data;
}

export async function buscarNomes(ids: string[]) {
    const nomes: string[] = [];

    for (const id of ids) {
        try {
            const resposta = await api.get(`/admin/usuarios/${encodeURIComponent(id)}`);
            nomes.push(resposta.data.nome);
        } catch {
            nomes.push("Usuário");
        }
    }
    return nomes;
}

export async function meusComentarios(pagina: number){
    const resposta = await api.get<RespostaComentarios>("usuarios/me/comentarios", {
        params: { pagina, limite: 10}
    });
    return resposta.data;
}