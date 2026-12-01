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