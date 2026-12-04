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

export type ParticipacaoApi = {
  id: string;
  obraId: string;
  personagemId: string;
  papel: string;
  descricaoPublica: string | null;
  presencaESpoiler: boolean;
  desfechoSpoiler?: string | null;
};

export type ListaParticipacoesApi = {
  obra: {
    id: string;
    titulo: string;
    slug: string;
  };
  itens: ParticipacaoApi[];
  meta: {
    pagina: number;
    limite: number;
    total: number;
    totalPaginas: number;
  };
};

export type ParticipacaoPainel = {
  id: string;
  personagemId: string;
  nome: string;
  slug: string | null;
  papel: string;
  descricaoPublica: string | null;
  presencaESpoiler: boolean;
};