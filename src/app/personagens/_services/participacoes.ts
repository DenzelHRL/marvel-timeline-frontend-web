import {api} from "#lib/api/client";

type ParticipacaoApi ={
    papel: string;
    presencaESpoiler: string;
    nome: string;
    slug: string;
    incluirSpoilers: boolean;
}

type ListaParticipacoesApi ={
    itens: ParticipacaoApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPag: number;
    };
}