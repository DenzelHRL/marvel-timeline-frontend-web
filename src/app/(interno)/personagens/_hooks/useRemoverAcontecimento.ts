"use client";
import { useEffect, useRef, useState } from "react";
import {remover} from "../_services/acontecimentos"


export function useRemoverAcontecimento() {
    const [processandoRemocaoAcontecimento, setProcessando]= useState(false);
    const [erroRemocaoAcontecimento, setErro]= useState<string | null>(null);
    const removendo = useRef(false);
    
    async function removerAcontecimento(id: string): Promise<boolean> {
        if(removendo.current) return false;

        removendo.current = true;
        setProcessando(true);
        setErro(null);
        
        try{
                await remover(id);
                return true;
            }catch{
                setErro("Não foi possível Remover o acontecimento.");
                return false;
            }finally{
                removendo.current = false;
                setProcessando(false);
            }
    }

    return {removerAcontecimento, processandoRemocaoAcontecimento, erroRemocaoAcontecimento};
}