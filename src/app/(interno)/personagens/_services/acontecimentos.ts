import {api} from "#lib/api/client";
import {ListaPersonagensApi} from "../types"
import { relancarErroApi } from "@/app/(interno)/personagens/erros";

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

export type VincularAcontecimentoApi = {
    acontecimentoId: string;
    personagemId: string;
}

async function listarAcontecimentos(obraSlug: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaAcontecimentosApi>{
    try{
        const response = await api.get<ListaAcontecimentosApi>(`/obras/${obraSlug}/acontecimentos`, {
            params: {
                pagina,
                limite
            },
            signal
        });
    
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function elencoAcontecimento(acontecimentoId: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaPersonagensApi>{
    try{
        const response = await api.get<ListaPersonagensApi>(`/acontecimentos/${acontecimentoId}/personagens`, {
            params: {
                pagina,
                limite
            },
            signal
        });
    
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function criarAcontecimento(dados: CriarAcontecimentoApi) {
    try{
        const response = await api.post<AcontecimentoApi>(`/obras/${dados.obraId}/acontecimentos`, {
            titulo: dados.titulo,
            categoria: dados.categoria,
            posicao: dados.posicao,
            descricao: dados.descricao,
            spoiler: dados.spoiler,
        });
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function editarAcontecimento(id:string, dados: AtualizarAcontecimentoApi) {
    try{
        const response = await api.patch<AcontecimentoApi>(`/acontecimentos/${id}`, dados) ;
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function remover(id:string): Promise<void> {
    try{
        await api.delete(`/acontecimentos/${id}`);
    }catch (e){
        relancarErroApi(e);
    }
}

async function vincularPersonagemAcontecimento(id: string, personagemId: string) {
    try{
        const response = await api.post<VincularAcontecimentoApi>(`acontecimentos/${id}/personagens`, {personagemId});
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function removerPersonagem(id:string, personagemId: string): Promise<void> {
    try{
        await api.delete(`/acontecimentos/${id}/personagens/${personagemId}`);
    }catch (e){
        relancarErroApi(e);
    }
}

export {listarAcontecimentos, elencoAcontecimento, criarAcontecimento, editarAcontecimento, remover, vincularPersonagemAcontecimento, removerPersonagem};