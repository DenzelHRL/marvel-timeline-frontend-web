"use client";
import { useState } from "react";
import {Card, CardContent, CardDescription, CardTitle} from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "#components/ui/dialog";
import BotaoPaginacao from "./BotaoPaginacao";
import ImagemPersonagem from "./ImagemPersonagem";
import "./personagens.css";

type PersonagemPainel={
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
        const lista = personagens.map((p) => (
            <li key={p.id}>
                <Card className="personagem-card">
                    <button type="button" className="personagem-card-botao" aria-label={`Ver detalhes de ${p.nome}`} aria-pressed={cardSelecionado?.id === p.id} onClick={() => {
                        setCardSelecionado(p); aoSelecionarPersonagem(p.id)}} onDoubleClick={() => setPersonagemSelecionado(p)}>
                        <CardContent className="personagem-conteudo"> 
                            <div className="personagens-texto">
                                <ImagemPersonagem slug={p.slug} nome={p.nome}/>
                                <div className="personagem-dados">
                                    <CardTitle><strong>{p.nome ? p.nome : "Nome não disponível"}</strong></CardTitle>
                                    <CardDescription>{p.descricao ? p.descricao : "Nenhuma descrição disponível."}</CardDescription>
                                </div>
                            </div>
                            {obraSelecionada && (p.vinculo ? (
                                <span className="etiqueta-vinculo" aria-label="Personagem vinculado">Vinculado</span>
                            ) : (
                                <span className="etiqueta-vinculo" aria-label="Personagem não vinculado">Não Vinculado</span>
                            ))}
                        </CardContent>
                    </button>
                    {cardSelecionado?.id === p.id && !personagemPopUpAtivado?.id && (
                        <>
                            <button type="button" onClick={() => setPersonagemSelecionado(p)}>
                                Ver Detalhes de {p.nome}
                            </button>
                            {aoEditar && (
                                <button type="button" onClick={() => aoEditar(p.id)}>
                                    Editar
                                </button>
                            )}
                        </>
                    )}
                </Card>
            </li>
        ))

        if(lista.length === 0){
            return(
                <li><p className="nenhum-personagem">Nenhum personagem encontrado.</p></li>
            );
        }
        
        return(
            lista
        );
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