"use client";

import { useEffect, useState } from "react";
import { listarPersonagens } from "../_services/personagens";
import { PersonagemApi } from "../types";

export default function useCatalogoPersonagens(versaoPersonagens: number){
    const [personagensCatalogo, setPersonagensCatalogo]= useState<PersonagemApi[]>([]);
    const [carregandoCatalogo, setCarregando] = useState(true);
    const [erroCatalogo, setErro] = useState<string | null>(null);

    useEffect(() => {
        const controlador = new AbortController();

        async function carregarCatalogo() {
            setCarregando(true);
            setErro(null);

            try{
                const primeiraPag = await listarPersonagens("", 1, 50, controlador.signal);

                const personagens = [...primeiraPag.itens];

                for(let pg= 2; pg <= primeiraPag.meta.totalPag; pg++){
                    const resposta = await listarPersonagens("", pg, 50, controlador.signal);
                    personagens.push(...resposta.itens);
                }
                if (!controlador.signal.aborted) {
                    setPersonagensCatalogo(personagens);
                }
            }catch{
                if (!controlador.signal.aborted) {
                    setErro("Não foi possível carregar os nomes dos personagens.");
                }
            }finally{
                if (!controlador.signal.aborted) {
                    setCarregando(false);
                }

            }
        }
        void carregarCatalogo();

        return () => {
            controlador.abort();
        }
    }, [versaoPersonagens]);
    return {personagensCatalogo, carregandoCatalogo, erroCatalogo};

}