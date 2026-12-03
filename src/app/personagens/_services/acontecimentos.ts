import {api} from "#lib/api/client";
import {ListaPersonagensApi} from "../types"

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

async function elencoAcontecimento(acontecimentoId: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaPersonagensApi>{
    const response = await api.get<ListaPersonagensApi>(`/acontecimentos/${acontecimentoId}/personagens`, {
        params: {
            pagina,
            limite
        },
        signal
    });
    
    return response.data;
}

export {listarAcontecimentos, elencoAcontecimento}