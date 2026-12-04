import {api} from "#lib/api/client";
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
    const response = await api.post<ParticipacaoApi>(`/obras/${dados.obraId}/participacoes`, {
        personagemId: dados.personagemId,
        papel: dados.papel,
        descricao_publica: dados.descricaoPublica,
        presenca_e_spoiler: dados.presencaESpoiler,
        desfecho_spoiler: dados.desfechoSpoiler,
    });
    return response.data;
}

async function editarParticipacao(id:string, dados: AtualizarParticipacaoApi) {
    const response = await api.patch<ParticipacaoApi>(`/participacoes/${id}`, dados);
    return response.data;
}

async function removerParticipacao(id:string): Promise<void> {
    await api.delete(`/participacoes/${id}`);
}


export {listarParticipacoes, vincularParticipacao, editarParticipacao, removerParticipacao};
