import { useEffect, useState } from "react";
import {listarAcontecimentos} from "../_services/acontecimentos";

type AcontecimentoApi ={
    id: string;
    obraId: string;
    titulo: string;
    categoria: string;
    posicao: number;
    descricao: string | null;
    contemSpoiler: boolean;
};

type ListaAcontecimentosApi ={
    obra: {
        id: string;
        titulo: string;
        slug: string;
    };
    itens: AcontecimentoApi[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
        totalPaginas: number;
    };
}

export function useListaAcontecimentos(obraSlug: string, pagina: number){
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
    }, [obraSlug, pagina]);

    return{resultadoAcontecimento, carregandoAcontecimento, erroAcontecimento};
}