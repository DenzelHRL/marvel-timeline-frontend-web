"use client";
import { useState } from "react";
import { criarPersonagem, editarPersonagem } from "../_services/personagens";
import type {CriarPersonagemApi, EditarPersonagemApi} from "../_services/personagens"
import type {PersonagemApi, ListaPersonagensApi} from "../types"

export function useCriacaoEdicao(aoSalvar: () => void){
    const [formAberto, setFormAberto]= useState(false);
    const [personagemEmEdicao, setPersonagemEmEdicao] = useState<PersonagemApi | null>(null);
    const [versaoPersonagens, setVersaoPersonagens] = useState(0);

    function abrirCriacao(){
        setPersonagemEmEdicao(null);
        setFormAberto(true);
    }

    function abrirEdicao(personagem: PersonagemApi){      
        setPersonagemEmEdicao(personagem);
        setFormAberto(true);
    }

    async function salvarPersonagem(dados: CriarPersonagemApi): Promise<void>{
        if(personagemEmEdicao){
            const original = personagemEmEdicao;
            const alteracoes: EditarPersonagemApi = {};

            if(dados.nome !== original.nome){
                alteracoes.nome = dados.nome;
            }

            if(dados.slug !== original.slug){
                alteracoes.slug = dados.slug;
            }
            if(dados.descricaoPublica !== original.descricaoPublica && dados.descricaoPublica !== undefined){
                alteracoes.descricaoPublica = dados.descricaoPublica;
            }
            
            if(dados.imagemUrl !== original.imagemUrl && dados.imagemUrl !== undefined){
                alteracoes.imagemUrl = dados.imagemUrl;
            }

            if(Object.keys(alteracoes).length === 0) return;

            await editarPersonagem(original.id, alteracoes);
        }else{
            await criarPersonagem(dados);
        }

        aoSalvar();
    }

    return{formAberto, personagemEmEdicao, alterarAbertura: setFormAberto, 
        abrirCriacao, abrirEdicao, salvarPersonagem}
}