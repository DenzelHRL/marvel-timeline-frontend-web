"use client";
import { useState } from "react";
import {vincularPersonagemAcontecimento} from "../_services/acontecimentos"
import type {VincularAcontecimentoApi} from "../_services/acontecimentos"


export function useVincularPersonagemAcontecimento(aoVincular: () => void){
    const [formAberto, setFormAberto] = useState(false);

    function abrirCriacao(){
        setFormAberto(true);
    }

    async function salvarVinculoAcontecimento({acontecimentoId, personagemId}: VincularAcontecimentoApi): Promise<void>{
        if(!acontecimentoId || !personagemId){
            throw new Error("Informe o acontecimento e o personagem");
        }

        await vincularPersonagemAcontecimento(acontecimentoId, personagemId);
        aoVincular();
    }

    return{formAberto, alterarAbertura: setFormAberto, abrirCriacao, salvarVinculoAcontecimento}
}