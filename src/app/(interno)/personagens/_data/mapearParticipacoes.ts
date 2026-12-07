import {ParticipacaoApi,ParticipacaoPainel,PersonagemApi} from "../types";

export function mapearParticipacoes(participacoes: ParticipacaoApi[], personagens: PersonagemApi[]): ParticipacaoPainel[] {
    return participacoes.map((part) =>{
        const personagem = personagens.find((i) => i.id === part.personagemId);

        return{
            id: part.id,
            personagemId: part.personagemId,
            nome: personagem?.nome ?? "Nome indisponível",
            slug: personagem?.slug ?? null,
            papel: part.papel,
            descricaoPublica: part.descricaoPublica,
            presencaESpoiler: part.presencaESpoiler,
        };
    });
}