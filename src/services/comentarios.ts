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

export async function revelarTexto(id: string) {
    const resposta = await fetch(`/api/p1/comentarios/${encodeURIComponent(id)}?revelarSpoilers=true`, {cache: "no-store"});
 
    if (!resposta.ok) {
        throw new Error(`Erro ao consultar a API. HTTP ${resposta.status}`);
    }

    const comentario: ComentarioApi = await resposta.json();
    return comentario.texto;
}

export async function postComentario(obraId: string, texto: string, contemSpoiler: boolean) {
    const resposta = await fetch(`/api/p1/obras/${encodeURIComponent(obraId)}/comentarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4OTY2ZmY3NS05MGY3LTQ3MDQtOGViYy1iOTI2MDcyNDk4OGQiLCJpYXQiOjE3OTYyNjM1MDksImV4cCI6MTc5NjI2NzEwOX0.kXlQ5XzOntFVHBGqXTz6HlZ-iqpw3cr7NAsAObg8dc4`,
        },//Token provisório pra teste
        body: JSON.stringify({ texto, contemSpoiler }),
    });
    if(resposta.status === 401){
        throw new Error("Sem autorização.");//seria leuma boao ferecer a tela de login depois
    }
    if(resposta.status === 403){
        throw new Error("Sem permissão.");
    }
    if(!resposta.ok){
        const corpo = await resposta.json().catch(() => null)
        const msg = Array.isArray(corpo?.message) ? corpo.message.join(" ") : corpo?.message
        throw new Error(msg ?? `Erro ao comentar. HTTP ${resposta.status}`);
    }
    return resposta.json()
}