"use client";
import { useState } from "react";
import { vincularParticipacao, editarParticipacao } from "../_services/participacoes";
import type {CriarParticipacaoApi, AtualizarParticipacaoApi} from "../_services/participacoes"
import type { ListaParticipacoesApi, ParticipacaoApi } from "../types";

export function useVincularEditar(aoSalvar: () => void){
    const [formAberto, setFormAberto]= useState(false);
    const [participacaoEmEdicao, setParticipacaoEmEdicao] = useState<ParticipacaoApi | null>(null);

    function abrirCriacao(){
        setParticipacaoEmEdicao(null);
        setFormAberto(true);
    }

    function abrirEdicao(participacao: ParticipacaoApi){      
        setParticipacaoEmEdicao(participacao);
        setFormAberto(true);
    }

    async function salvarParticipacao(dados: CriarParticipacaoApi): Promise<void>{
        if(participacaoEmEdicao){
            const original = participacaoEmEdicao;
            const alteracoes: AtualizarParticipacaoApi = {};
            if(dados.obraId !== original.obraId){
                throw new Error("A obra é fixo na edição da participação");
            }

            if(dados.papel !== original.papel){
                alteracoes.papel = dados.papel;
            }

            if(dados.descricaoPublica !== original.descricaoPublica && dados.descricaoPublica !== undefined){
                alteracoes.descricaoPublica = dados.descricaoPublica;
            }
            
            if(dados.desfechoSpoiler !== original.desfechoSpoiler && dados.desfechoSpoiler !== undefined){
                alteracoes.desfechoSpoiler = dados.desfechoSpoiler;
            }

            if(dados.presencaESpoiler !== original.presencaESpoiler && dados.presencaESpoiler !== undefined){
                alteracoes.presencaESpoiler = dados.presencaESpoiler;
            }

            if(Object.keys(alteracoes).length === 0) return;

            await editarParticipacao(original.id, alteracoes);
        }else{
            await vincularParticipacao(dados);
        }

        aoSalvar();
    }

    return{formAberto, participacaoEmEdicao, alterarAbertura: setFormAberto, 
        abrirCriacao, abrirEdicao, salvarParticipacao}
}