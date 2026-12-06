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

function erroApi(acao: string, e: unknown) {
    const status = axios.isAxiosError(e) ? e.response?.status : undefined;
    if (status === 403) return new Error(`${acao}: sem permissão (erro 403).`);
    if (status === 404) return new Error(`${acao}: não encontrado (erro 404).`);
    if (status) return new Error(`${acao} (erro ${status}).`);
    return new Error(`${acao}: sem resposta do servidor.`);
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
    const resposta = await api.post(
        `/obras/${encodeURIComponent(obraId)}/comentarios`, 
        { texto, contemSpoiler }
    ).catch((e) => { 
        throw erroApi("Não foi possível publicar o comentário", e)
    });
    return resposta.data;
}

export async function listarComentarios(slug: string, pagina: number, contemSpoiler: string, usuarioId: string) {
    const resposta = await api.get<RespostaComentarios>(
        `/obras/${encodeURIComponent(slug)}/comentarios`, 
        {
            params: {pagina, limite: 10, contemSpoiler: contemSpoiler || undefined, usuarioId: usuarioId || undefined}
        }
    ).catch((e) => { 
        throw erroApi("Não foi possível carregar os comentários", e)
    });
    return resposta.data;
}

export async function editarComentario(id: string, texto: string, contemSpoiler: boolean) {
    await api.patch(
        `/comentarios/${encodeURIComponent(id)}`, 
        { texto, contemSpoiler }
    ).catch((e) => { 
        throw erroApi("Não foi possível editar o comentário", e); 
    });
}

export async function excluirComentario(id: string) {
    await api.delete(
        `/comentarios/${encodeURIComponent(id)}`
    ).catch((e) => { 
        throw erroApi("Não foi possível excluir o comentário", e); 
    });
}

export async function admComentario(id: string, status: "OCULTO" | "PUBLICADO") {
    await api.patch(
        `/admin/comentarios/${encodeURIComponent(id)}/moderacao`, 
        { status}
    ).catch((e) => { 
        throw erroApi("Não foi possível moderar o comentário", e); 
    });
}

export async function admListaComents(pagina: number, status: string, contemSpoiler: string) {
    const resposta = await api.get<RespostaComentarios>(
        "/admin/comentarios", 
        {
            params: { pagina, limite: 10, status: status || undefined, contemSpoiler: contemSpoiler || undefined }
        }
    ).catch((e) => { 
        throw erroApi("Não foi possível carregar a fila de moderação", e); 
    });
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

export async function meusComentarios(pagina: number) {
    const resposta = await api.get<RespostaComentarios>(
        "/usuarios/me/comentarios", 
        { params: { pagina, limite: 10 } }
    ).catch((e) => { 
        throw erroApi("Não foi possível carregar seus comentários", e); 
    });
    return resposta.data;
}