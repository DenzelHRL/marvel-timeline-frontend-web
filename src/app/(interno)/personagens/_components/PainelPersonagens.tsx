"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "#components/ui/dialog";
import BotaoPaginacao from "./BotaoPaginacao";
import "./personagens.css";
import CardPersonagem from "./CardPersonagem";

export type PersonagemPainel={
    id: string;
    nome: string;
    descricao: string | null;
    slug: string;
    vinculo: boolean;
    papel?: string;
    descricaoParticipacao?: string | null;
    presencaESpoiler?: boolean;
};

type PainelPersonagensProps = {
    personagens: PersonagemPainel[];
    obraSelecionada: boolean;
    aoSelecionarPersonagem: (id: string) => void;
    pagina: number;
    totalPag: number;
    voltarPag: () => void;
    avancarPag: () => void;
    aoEditar?: (id: string) => void;
};

function PainelPersonagens({personagens, obraSelecionada, aoSelecionarPersonagem, pagina, totalPag, voltarPag, avancarPag, aoEditar}: PainelPersonagensProps){
    const [cardSelecionado, setCardSelecionado] = useState<PersonagemPainel | null> (null);
    const [personagemPopUpAtivado, setPersonagemSelecionado] = useState<PersonagemPainel | null> (null);

    function listarPersonagens(){
        const lista = personagens.map((p) => {
            const selecionado = cardSelecionado?.id === p.id;

            return(
                <li key={p.id}>
                    <CardPersonagem personagem={p} obraSelecionada={obraSelecionada} selecionado={selecionado} 
                        exibirAcoes={selecionado && !personagemPopUpAtivado?.id} 
                        aoSelecionar={() => {setCardSelecionado(p); aoSelecionarPersonagem(p.id);}}
                        aoVerDetalhes={() => setPersonagemSelecionado(p)}
                        aoEditar={aoEditar ? () => aoEditar(p.id) : undefined}
                    />
                </li>
            )
        })
        if (lista.length === 0){
            return(
                <li><p className="nenhum-personagem">Nenhum personagem encontrado.</p></li>
            )
        }

        return lista;
    }

    function popUpPersonagem(){
        // Lembrar de voltar aqui *******
        return(
            <Dialog open={personagemPopUpAtivado !== null} onOpenChange={(aberto: any) => {
                if(!aberto) setPersonagemSelecionado(null);
            }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {personagemPopUpAtivado?.nome}
                        </DialogTitle>
                        <DialogDescription>
                            {personagemPopUpAtivado?.descricao ? personagemPopUpAtivado?.descricao : "Nenhuma descrição disponível."}
                        </DialogDescription>
                    </DialogHeader>
                    {obraSelecionada && (personagemPopUpAtivado?.vinculo ?(
                        <>
                            {personagemPopUpAtivado?.papel && (
                                <p>Papel na Obra: {personagemPopUpAtivado.papel}</p>
                            )}
                            {personagemPopUpAtivado?.descricaoParticipacao ? (
                                <p>Descrição da Participação: {personagemPopUpAtivado.descricaoParticipacao}</p>
                            ) : (
                                <p>Não há descrição disponível.</p>
                            )}
                        </>
                    ): (
                        <p>Este personagem não tem participação nesta obra.</p>
                    ))}
                </DialogContent>
            </Dialog>
        );
    }

    return(
        <section className="painel-personagens">
            <h2>Personagens</h2>
            <div className="personagens-container">
                <BotaoPaginacao pagina={pagina} totalPag={totalPag} voltarPag={voltarPag} avancarPag={avancarPag}/>
                <ul>{listarPersonagens()}</ul>
            </div>
            {popUpPersonagem()}
        </section>
    );
}

export default PainelPersonagens;