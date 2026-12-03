import { Card, CardContent, CardDescription, CardTitle } from "#components/ui/card";
import { useState } from "react";
import BotaoPaginacao from "./BotaoPaginacao";
import {ListaPersonagensApi} from "../types"

type AcontecimentoPainel = {
    id: string;
    titulo: string;
    categoria: string;
    posicao: number;
    descricao: string | null;
    contemSpoiler: boolean;
};

type PainelAcontecimentosProps = {
    acontecimentos: AcontecimentoPainel[];
    acontecimentoAbertoId: string | null;
    aoAbrirAcontecimento: (id: string | null) => void;
    resultadoElenco: ListaPersonagensApi | null;
    carregandoElenco: boolean;
    erroElenco: string | null;
    pagina: number;
    totalPag: number;
    voltarPag: () => void;
    avancarPag: () => void;
}

function PainelAcontecimentos({acontecimentos, acontecimentoAbertoId, aoAbrirAcontecimento, resultadoElenco, carregandoElenco, erroElenco, pagina, totalPag, voltarPag, avancarPag}: PainelAcontecimentosProps){
    
    function listarElenco(){
        return(
            <>
                {carregandoElenco && <p>Carregando elenco...</p>}
                {erroElenco && <p role="alert">{erroElenco}</p>}
                {!carregandoElenco && !erroElenco && resultadoElenco?.itens.length === 0 && (
                    <p>Nenhum personagem associado a este acontecimento.</p>
                )}
                {!carregandoElenco && !erroElenco && resultadoElenco && resultadoElenco.itens.length > 0 && (
                    <ul>
                        {resultadoElenco.itens.map((p) => (
                            <li key={p.id}>
                                {p.nome}
                            </li>
                        ))}
                    </ul>
                )}
            </>
        );
    }
    function listarAcontecimentos(){
        const lista= acontecimentos.map((a) => (
            <li key={a.id}>
                <Card className="acontecimento-card">
                    <details open={acontecimentoAbertoId === a.id} onToggle={
                        (e) =>{
                            if(e.currentTarget.open){
                                aoAbrirAcontecimento(a.id);
                            }else if(acontecimentoAbertoId === a.id){
                                aoAbrirAcontecimento(null);
                            }
                        }}>
                        <summary className="acontecimento-titulo">{a.titulo}</summary>

                        <CardContent className="acontecimento-conteudo"> 
                            <p><strong>Categoria: </strong>{a.categoria}</p>
                            
                            <p><strong>Posição: </strong>{a.posicao}</p>

                            <p>{a.descricao || "Nenhuma descrição disponível."}</p>

                            <p><strong>Personagens: </strong></p>
                            <div className="elenco-container">
                                {acontecimentoAbertoId == a.id && listarElenco()}
                            </div>
                        </CardContent>
                    </details>
                </Card>
            </li>
        ));
        if(lista.length === 0){
            return(
                <li><p className="nenhum-acontecimento">Nenhum acontecimento encontrado.</p></li>
            );
        }
        
        return(
            lista
        );
    }

    return(
        <section className="painel-acontecimentos">
            <h2>Acontecimentos</h2>
            <div className="personagens-container">
                <BotaoPaginacao pagina={pagina} totalPag={totalPag} voltarPag={voltarPag} avancarPag={avancarPag}/>
            </div>
            <ul>{listarAcontecimentos()}</ul>
        </section>
    );
}

export default PainelAcontecimentos;