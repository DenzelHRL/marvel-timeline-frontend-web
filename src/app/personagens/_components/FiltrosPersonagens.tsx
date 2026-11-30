"use client";
import { Input } from "@base-ui/react";

type FiltroVinculo = "todos" | "vinculado" | "sem-vinculo";
type ObraOpcao ={
    slug: string;
    titulo: string;
}
type FiltrosPersonagensProps = {
    nome: string;
    obraSlug: string;
    obraSelecionada: boolean;
    obras: ObraOpcao[];
    vinculo: FiltroVinculo;
    aoAlterarNome: (novoNome: string) => void;
    aoAlterarObra: (novoSlug: string) => void;
    aoAlterarVinculo: (novoVinculo: FiltroVinculo) => void;
}


function FiltrosPersonagens({ nome, obraSlug, obraSelecionada, vinculo, obras ,aoAlterarNome, aoAlterarObra, aoAlterarVinculo}: FiltrosPersonagensProps){
    
    function buscarPersonagem(){
        return(
            <Input type="search" placeholder="Buscar personagem" aria-label="Buscar personagem pelo nome" value={nome} onChange={(e) => aoAlterarNome(e.target.value)}/>
        );
    }
    
    function filtrarPorObra(){
        return(
            <select value ={obraSlug} name="filtrar-por-obra" id="filtrar-por-obra" onChange={(e) => aoAlterarObra(e.target.value)}>
                <option value="">Filtrar por obra</option>
                {obras.map((o) => (
                    <option key={o.slug} value={o.slug}>{o.titulo}</option>
                ))}
            </select>
        );
    }

    function filtrarPorVinculo(){
        return(
            <select value={vinculo} name="filtrar-por-vinculo" id="filtrar-por-vinculo" disabled={!obraSelecionada} onChange={(e) => aoAlterarVinculo(e.target.value as FiltroVinculo)}>
                <option value="todos">Filtrar por vínculo</option>
                <option value="vinculado">Vinculado</option>
                <option value="sem-vinculo">Sem vínculo</option>
            </select>
        );
    }

    return(
        <div className="filtros-personagens">
            <h3 className="filtros-titulo">Filtros</h3>
            <section className="busca-personagens" aria-label="Buscar personagem pelo nome">
                <label htmlFor="buscar-personagem">
                    Buscar personagem
                    {buscarPersonagem()}
                </label>
            </section>
            <section className="filtro-por-obra" aria-label="Filtrar personagens por obra">
                <label htmlFor="filtrar-por-obra">
                    Filtrar por obra
                    {filtrarPorObra()}
                </label>
            </section>
            <section className="filtro-por-vinculo" aria-label="Filtrar personagens por vínculo">
                <label htmlFor="filtrar-por-vinculo">
                    Filtrar por vínculo
                    {filtrarPorVinculo()}
                </label>
            </section>
        </div>
    );
}

export default FiltrosPersonagens;