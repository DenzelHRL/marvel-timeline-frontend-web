"use client";
import { useState } from "react";
import {criarAcontecimento, editarAcontecimento} from "../_services/acontecimentos"
import type {CriarAcontecimentoApi, AtualizarAcontecimentoApi, AcontecimentoApi} from "../_services/acontecimentos"

export function useCriarEditarAcontecimento(aoSalvar: () => void){
    const [formAberto, setFormAberto]= useState(false);
    const [acontecimentoEmEdicao, setAcontecimentoEmEdicao] = useState<AcontecimentoApi | null>(null);

    function abrirCriacao(){
        setAcontecimentoEmEdicao(null);
        setFormAberto(true);
    }

    function abrirEdicao(participacao: AcontecimentoApi){      
        setAcontecimentoEmEdicao(participacao);
        setFormAberto(true);
    }

    async function salvarAcontecimento(dados: CriarAcontecimentoApi): Promise<void>{
        if(acontecimentoEmEdicao){
            const original = acontecimentoEmEdicao;
            const alteracoes: AtualizarAcontecimentoApi = {};
            
            if(dados.obraId !== original.obraId){
                throw new Error("A obra é fixo na edição da participação");
            }

            if(dados.categoria !== original.categoria && dados.categoria !== undefined){
                alteracoes.categoria = dados.categoria;
            }

            if(dados.titulo !== original.titulo && dados.titulo !== undefined){
                alteracoes.titulo = dados.titulo;
            }

            if(dados.posicao !== original.posicao && dados.posicao !== undefined){
                alteracoes.posicao = dados.posicao;
            }

            if(dados.descricao !== original.descricao && dados.descricao !== undefined){
                alteracoes.descricao = dados.descricao;
            }
            
            if(dados.spoiler  !== original.contemSpoiler){
                alteracoes.spoiler  = dados.spoiler ;
            }

            if(Object.keys(alteracoes).length === 0) return;

            await editarAcontecimento(original.id, alteracoes);
        }else{
            await criarAcontecimento(dados);
        }

        aoSalvar();
    }

    return{formAberto, acontecimentoEmEdicao, alterarAbertura: setFormAberto, 
        abrirCriacao, abrirEdicao, salvarAcontecimento}
}