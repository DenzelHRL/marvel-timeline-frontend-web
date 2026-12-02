import { Card, CardContent, CardDescription, CardTitle } from "#components/ui/card";
import { useState } from "react";
import BotaoPaginacao from "./BotaoPaginacao";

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
    pagina: number;
    totalPag: number;
    voltarPag: () => void;
    avancarPag: () => void;
}

function PainelAcontecimentos({acontecimentos, pagina, totalPag, voltarPag, avancarPag}: PainelAcontecimentosProps){
    
    function listarAcontecimentos(){
        const lista= acontecimentos.map((a) => (
            <li key={a.id}>
                <Card className="acontecimento-card">
                    <details>
                        <summary className="acontecimento-titulo">{a.titulo}</summary>

                        <CardContent className="acontecimento-conteudo"> 
                            <p><strong>Categoria: </strong>{a.categoria}</p>
                            
                            <p><strong>Posição: </strong>{a.posicao}</p>

                            <p>{a.descricao || "Nenhuma descrição disponível."}</p>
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