"use client";
import { useEffect, useRef, useState } from "react";
import {remover} from "../_services/participacoes"


export function useRemoverParticipacao() {
    const [processandoRemocaoParticipacao, setProcessando]= useState(false);
    const [erroRemocaoParticipacao, setErro]= useState<string | null>(null);
    const removendo = useRef(false);
    
    async function removerParticipacao(id: string): Promise<boolean> {
        if(removendo.current) return false;

        removendo.current = true;
        setProcessando(true);
        setErro(null);
        
        try{
                await remover(id);
                return true;
            }catch{
                setErro("Não foi possível Remover a participação.");
                return false;
            }finally{
                removendo.current = false;
                setProcessando(false);
            }
    }

    return {removerParticipacao, processandoRemocaoParticipacao, erroRemocaoParticipacao};
}