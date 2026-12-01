import {api} from "#lib/api/client";

type PersonagemApi ={
    id: string;
    slug: string;
    nome: string;
    descricaoPublica: string | null;
    imagemUrl: string | null;
};

type ListaPersonagensApi ={
    itens: PersonagemApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPag: number;
    };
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

export {listarPersonagens};