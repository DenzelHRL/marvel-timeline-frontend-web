import {api} from "#lib/api/client";
import { relancarErroApi } from "../erros";
import { ListaParticipacoesApi, ParticipacaoApi } from "../types";

export type CriarParticipacaoApi = {
    personagemId: string;
    obraId: string,
    papel: string;
    descricaoPublica?: string | null;
    presencaESpoiler?: boolean;
    desfechoSpoiler?: string | null;
}

export type AtualizarParticipacaoApi ={
    papel?: string;
    descricaoPublica?: string | null;
    presencaESpoiler?: boolean;
    desfechoSpoiler?: string | null;
}

async function listarParticipacoes(obraSlug: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaParticipacoesApi>{
    
    const response = await api.get<ListaParticipacoesApi>(`/obras/${obraSlug}/participacoes`, {
        params: {
            pagina,
            limite
        },
        signal
    });
    
    return response.data;
}

async function vincularParticipacao(dados: CriarParticipacaoApi) {
    try{
        const response = await api.post<ParticipacaoApi>(`/obras/${dados.obraId}/participacoes`, {
            personagemId: dados.personagemId,
            papel: dados.papel,
            descricao_publica: dados.descricaoPublica,
            presenca_e_spoiler: dados.presencaESpoiler,
            desfecho_spoiler: dados.desfechoSpoiler,
        });
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function editarParticipacao(id:string, dados: AtualizarParticipacaoApi) {
    try{
        const response = await api.patch<ParticipacaoApi>(`/participacoes/${id}`, dados);
        return response.data;
    }catch (e){
        relancarErroApi(e);
    }
}

async function remover(id:string): Promise<void> {
    try{
        await api.delete(`/participacoes/${id}`);
    }catch (e){
        relancarErroApi(e);
    }
}


export {listarParticipacoes, vincularParticipacao, editarParticipacao, remover};
