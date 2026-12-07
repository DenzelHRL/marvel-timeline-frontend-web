"use client";
import { useEffect, useState } from "react";
import {listarPersonagens} from "../_services/personagens";
import {ListaPersonagensApi} from "../types"

export function usePersonagens(nome: string, pagina: number, versaoPersonagens: number){
    const [resultadoPersonagem, setResultado]= useState<ListaPersonagensApi | null>(null);
    const [carregandoPersonagem, setCarregando]= useState(false);
    const [erroPersonagem, setErro]= useState<string | null>(null);

    useEffect(() => {
        const controlador = new AbortController();

        async function carregarPersonagens(){
            setCarregando(true);
            setErro(null);
            setResultado(null);

            try{
                const resposta = await listarPersonagens(nome.trim(), pagina, 10, controlador.signal);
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

        void carregarPersonagens();

        return() =>{
            controlador.abort();
        };
    }, [nome, pagina, versaoPersonagens]);

    return{resultadoPersonagem, carregandoPersonagem, erroPersonagem};
}