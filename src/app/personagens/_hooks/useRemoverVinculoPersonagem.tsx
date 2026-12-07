"use client"
import { useRef, useState } from "react";
import { removerPersonagem } from "../_services/acontecimentos";

export function useRemoverVinculoPersonagem() {
    const [processandoRemocaoVinculo, setProcessando]= useState(false);
    const [erroRemocaoVinculoPersonagem, setErro]= useState<string | null>(null);
    const removendo = useRef(false);
    
    async function removerVinculoPersonagem(acontecimentoId: string, personagemId: string): Promise<boolean>{
        if (removendo.current) return false;

        removendo.current = true;
        setProcessando(true);
        setErro(null);
        
        try{
            await removerPersonagem(acontecimentoId, personagemId);
            return true;
            }catch{
                setErro("Não foi possível remover o vínculo");
                return false;
            }finally{
                removendo.current = false;
                setProcessando(false);
            }
    }

    return {removerVinculoPersonagem, processandoRemocaoVinculo, erroRemocaoVinculoPersonagem};
}