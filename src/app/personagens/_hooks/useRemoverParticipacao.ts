import { useEffect, useRef, useState } from "react";
import {removerParticipacao} from "../_services/participacoes"


export function useRemoverParticipacao() {
    const [processandoRemocao, setProcessando]= useState(false);
    const [erroRemocao, setErro]= useState<string | null>(null);
    const removendo = useRef(false);
    
    async function remover(id: string): Promise<boolean> {
        if(removendo.current) return false;

        removendo.current = true;
        setProcessando(true);
        setErro(null);
        
        try{
                await removerParticipacao(id);
                return true;
            }catch{
                setErro("Não foi possível Remover a participação.");
                return false;
            }finally{
                removendo.current = false;
                setProcessando(false);
            }
    }

    return {remover, processandoRemocao, erroRemocao};
}