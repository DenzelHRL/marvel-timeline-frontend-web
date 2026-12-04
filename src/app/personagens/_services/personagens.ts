import {api} from "#lib/api/client";
import {PersonagemApi, ListaPersonagensApi} from "../types"

export type CriarPersonagemApi ={
    slug: string;
    nome: string;
    descricaoPublica?: string | null;
    imagemUrl?: string | null;
};

export type EditarPersonagemApi ={
    slug?: string | null;
    nome?: string | null;
    descricaoPublica?: string | null;
    imagemUrl?: string | null;
};


async function listarPersonagens(nome: string, pagina: number, limite: number, signal: AbortSignal): Promise<ListaPersonagensApi>{
    const response = await api.get<ListaPersonagensApi>("/personagens", {
        params: {
            nome,
            pagina,
            limite
        },
        signal
    });

    return response.data;
}

async function criarPersonagem(dados: CriarPersonagemApi) {
    const response = await api.post<PersonagemApi>("/personagens", dados);
    return response.data;
}

async function editarPersonagem(id:string, dados: EditarPersonagemApi) {
    const response = await api.patch<PersonagemApi>(`/personagens/${id}`, dados);
    return response.data;
}

export {listarPersonagens, criarPersonagem, editarPersonagem};