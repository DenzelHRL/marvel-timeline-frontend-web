"use client";
import { useEffect, useState } from "react";
import {listarPersonagens} from "../_services/personagens";

type PersonagemApi ={
    id: string;
    slug: string;
    nome: string;
    descricaoPublica: string | null;
    imagemUrl: string | null;
};

type ListaPersonagensApi ={
    itens: PersonagemApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPag: number;
    };
};

export function usePersonagens(nome: string, pagina: number){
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
    }, [nome, pagina]);

    return{resultadoPersonagem, carregandoPersonagem, erroPersonagem};
}