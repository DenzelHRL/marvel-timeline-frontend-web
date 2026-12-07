"use client";
import { useEffect, useState } from "react";
import {listarParticipacoes} from "../_services/participacoes"
import { ListaParticipacoesApi } from "../types";

export default function useParticipacoes(obraSlug: string, pagina: number, versaoParticipacoes: number){
    const [resultadoParticipacao, setResultado]= useState<ListaParticipacoesApi | null>(null);
    const [carregandoParticipacao, setCarregando]= useState(false);
    const [erroParticipacao, setErro]= useState<string | null>(null);

    useEffect(() => {
        if(!obraSlug){
            setCarregando(false);
            setErro(null);
            setResultado(null);
            return;
        }
        const controlador = new AbortController();

        async function carregarParticipacoes(){
            setCarregando(true);
            setErro(null);
            setResultado(null);

            try{
                const resposta = await listarParticipacoes(obraSlug, pagina, 10, controlador.signal);
                if(!controlador.signal.aborted){
                    setResultado(resposta);
                }
            }catch{
                if(!controlador.signal.aborted){
                    setErro("Não foi possível carregar as participações.");
                }
            }finally{
                if(!controlador.signal.aborted){
                    setCarregando(false);
                }
            }
        }

        void carregarParticipacoes();

        return() =>{
            controlador.abort();
        };
    }, [obraSlug, pagina, versaoParticipacoes]);

    return{resultadoParticipacao, carregandoParticipacao, erroParticipacao};
    
}