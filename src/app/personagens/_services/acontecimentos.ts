import {api} from "#lib/api/client";
import {ListaPersonagensApi} from "../types"

export type AcontecimentoApi ={
    id: string;
    obraId: string;
    titulo: string;
    categoria: string;
    posicao: number;
    descricao: string | null;
    contemSpoiler: boolean;
};

export type ListaAcontecimentosApi ={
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

export type CriarAcontecimentoApi ={
    obraId: string;
    titulo: string;
    categoria: string;
    posicao: number;
    descricao: string;
    spoiler: boolean;
};

export type AtualizarAcontecimentoApi ={
    titulo?: string;
    categoria?: string;
    posicao?: number;
    descricao?: string;
    spoiler?: boolean;
};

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

async function criarAcontecimento(dados: CriarAcontecimentoApi) {
    const response = await api.post<AcontecimentoApi>(`/obras/${dados.obraId}/acontecimentos`, {
        titulo: dados.titulo,
        categoria: dados.categoria,
        posicao: dados.posicao,
        descricao: dados.descricao,
        spoiler: dados.spoiler,
    });
    return response.data;
}

async function editarAcontecimento(id:string, dados: AtualizarAcontecimentoApi) {
    const response = await api.patch<AcontecimentoApi>(`/acontecimentos/${id}`, dados) ;
    return response.data;
}

async function remover(id:string): Promise<void> {
    await api.delete(`/acontecimentos/${id}`);
}


export {listarAcontecimentos, elencoAcontecimento, criarAcontecimento, editarAcontecimento, remover};