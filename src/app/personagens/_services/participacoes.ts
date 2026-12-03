import {api} from "#lib/api/client";
import { ListaParticipacoesApi } from "../types";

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

export default listarParticipacoes;