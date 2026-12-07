"use client"
import { useEffect, useState } from "react";
import {elencoAcontecimento} from "../_services/acontecimentos";
import {ListaPersonagensApi} from "../types"

export function useElencoAcontecimento(acontecimentoId: string | null, pagina: number, versaoElenco: number){
    const [resultadoElenco, setResultado]= useState<ListaPersonagensApi | null>(null);
    const [carregandoElenco, setCarregando]= useState(false);
    const [erroElenco, setErro]= useState<string | null>(null);

    useEffect(() => {
        const controlador = new AbortController();

        async function carregarAcontecimentos(){
            if(!acontecimentoId){
                setCarregando(false);
                setErro(null);
                setResultado(null);
                return
            }
            setCarregando(true);
            setErro(null);
            setResultado(null);

            try{
                const resposta = await elencoAcontecimento(acontecimentoId, pagina, 10, controlador.signal);
                if(!controlador.signal.aborted){
                    setResultado(resposta);
                }
            }catch{
                if(!controlador.signal.aborted){
                    setErro("Não foi possível carregar os personagens.");
                }
            }finally{
                if(!controlador.signal.aborted){
                    setCarregando(false);
                }
            }
        }

        void carregarAcontecimentos();

        return() =>{
            controlador.abort();
        };
    }, [acontecimentoId, pagina, versaoElenco]);

    return{resultadoElenco, carregandoElenco, erroElenco};
}