export type PersonagemApi ={
    id: string;
    slug: string;
    nome: string;
    descricaoPublica: string | null;
    imagemUrl: string | null;
};

export type ListaPersonagensApi={
    itens: PersonagemApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPag: number;
    };
}