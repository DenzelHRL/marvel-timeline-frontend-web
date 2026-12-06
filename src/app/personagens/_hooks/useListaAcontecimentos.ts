import { useEffect, useState } from "react";
import {listarAcontecimentos} from "../_services/acontecimentos";
import type {AcontecimentoApi, ListaAcontecimentosApi} from "../_services/acontecimentos";

export function useListaAcontecimentos(obraSlug: string, pagina: number, versaoAcontecimentos: number){
    const [resultadoAcontecimento, setResultado]= useState<ListaAcontecimentosApi | null>(null);
    const [carregandoAcontecimento, setCarregando]= useState(false);
    const [erroAcontecimento, setErro]= useState<string | null>(null);

    useEffect(() => {
        const controlador = new AbortController();

        async function carregarAcontecimentos(){
            setCarregando(true);
            setErro(null);
            setResultado(null);

            try{
                const resposta = await listarAcontecimentos(obraSlug, pagina, 10, controlador.signal);
                if(!controlador.signal.aborted){
                    setResultado(resposta);
                }
            }catch{
                if(!controlador.signal.aborted){
                    setErro("Não foi possível carregar os acontecimentos.");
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
    }, [obraSlug, pagina, versaoAcontecimentos]);

    return{resultadoAcontecimento, carregandoAcontecimento, erroAcontecimento};
}