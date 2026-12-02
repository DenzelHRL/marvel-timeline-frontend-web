import {api} from "#lib/api/client";

type AcontecimentoApi ={
    id: string;
    obraId: string;
    titulo: string;
    categoria: string;
    posicao: number;
    descricao: string | null;
    contemSpoiler: boolean;
};

type ListaAcontecimentosApi ={
    obra: {
        id: string;
        titulo: string;
        slug: string;
    };
    itens: AcontecimentoApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPaginas: number;
    };
}

async function listarAcontecimentos(obraSlug: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaAcontecimentosApi>{
    
    const response = await api.get<ListaAcontecimentosApi>(`/obras/${obraSlug}/acontecimentos`, {
        params: {
            pagina,
            limite
        },
        signal
    });
    
    return response.data;
}

async function elencoAcontecimento(acontecimentoId: string, signal: AbortSignal): Promise<AcontecimentoApi>{
    const response = await api.get<AcontecimentoApi>(`/acontecimentos/${acontecimentoId}`, {signal});
    
    return response.data;
}

export {listarAcontecimentos, elencoAcontecimento}