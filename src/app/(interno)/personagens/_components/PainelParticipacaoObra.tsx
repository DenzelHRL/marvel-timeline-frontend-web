import "./participacao.css";
import {ParticipacaoPainel} from "../types";
import BotaoPaginacao from "./BotaoPaginacao";
import { useState } from "react";
import { DialogContent, DialogHeader, Dialog, DialogTitle, DialogDescription, DialogFooter } from "#components/ui/dialog";

type ObraPainel = {
    titulo: string;
    ano: number;
    tipo: string;
    resumo: string;
};

type PainelProps = {
    obra: ObraPainel | null;
    obraSeleciona: boolean;
    participacoes: ParticipacaoPainel[];
    carregandoParticipacoes: boolean;
    erroParticipacoes: string | null;
    pagina: number;
    totalPag: number;
    voltarPag: () => void;
    avancarPag: () => void;
    aoEditar?: (id: string) => void;
    aoVincular?: () => void;
    aoRemover?: (id: string) => Promise<boolean>;
    removendo?: boolean;
    erroRemocao?: string | null;
}

function PainelParticipacaoObra({obra, obraSeleciona, participacoes, carregandoParticipacoes, 
    erroParticipacoes, pagina, totalPag, voltarPag, avancarPag, aoEditar, aoVincular, aoRemover, removendo, erroRemocao}: PainelProps){

    const [participacaoSelecionada, setParticipacaoSelecionada] = useState<ParticipacaoPainel | null>(null);

    const podeAbrirAcoes = Boolean(aoEditar || aoRemover);
    if(!obra){
        return(
            <section className="painel-participacao-obra">
                <h2>Participações na obra</h2>
                {obraSeleciona ? (
                    <p>A obra não foi encontrada.</p>
                ) : (
                    <p>Selecione uma obra ou personagem para ver os detalhes.</p>
                )}
            </section>
        );
    }

    function popUp(){
        return(
            <Dialog open={participacaoSelecionada !== null && podeAbrirAcoes} onOpenChange={(aberto) => {if (!aberto) setParticipacaoSelecionada(null);}}>
                {
                    participacaoSelecionada  && (
                        <DialogContent>
                            <DialogHeader>
                                
                                <DialogTitle>
                                    {participacaoSelecionada.nome}
                                </DialogTitle>
                                
                                <DialogDescription>
                                    {participacaoSelecionada.papel} • {obra?.titulo}
                                </DialogDescription>
                            
                            </DialogHeader>

                            <DialogFooter>
                                { aoEditar &&(
                                    <button type="button" disabled={removendo} onClick={() => {const id = participacaoSelecionada.id; setParticipacaoSelecionada(null); aoEditar(id);}}>
                                        Editar participação
                                    </button>
                                )}

                                {aoRemover &&(
                                    <button type="button" disabled={removendo} onClick={async () => {
                                            const removida = await aoRemover(participacaoSelecionada.id);
                                            if(removida){
                                                setParticipacaoSelecionada(null);
                                            }
                                        }}
                                    >
                                        {removendo ? "Removendo…" : "Remover vínculo"}
                                    </button>
                                )}
                                {erroRemocao && <p role="alert">{erroRemocao}</p>}
                            </DialogFooter>
                        </DialogContent>
                    )
                }
            </Dialog>

        );
    }
    
    return(
        <section className="painel-participacao-obra">
            <h2>Participações na obra</h2>
            {/* Resolvido, implementar o básico e se pá adiciona o botão SE tiver tempo */}
            <div className="informacao-obra">
                <h3>{obra.titulo}</h3>
                <p className="tipo-obra">{obra.tipo} • {obra.ano}</p>
                <p className="descricao">{obra.resumo}</p>
            </div>
            <div className="personagens-obra">
                <h4>Personagens na obra</h4>
                {carregandoParticipacoes && ( <p>Carregando participações...</p>)}

                {erroParticipacoes && ( <p role="alert">{erroParticipacoes}</p>)}

                {!carregandoParticipacoes && !erroParticipacoes && participacoes.length === 0 && (
                    <p>Nenhuma participação encontrada.</p>
                )}

                {!carregandoParticipacoes && !erroParticipacoes && participacoes.length > 0 && (
                    <>
                        <ul>
                            {participacoes.map((part) => (
                                <li key={part.id}>
                                    { podeAbrirAcoes ? (
                                        <button type="button" className="botao-painel botao-painel--compacto" aria-haspopup="dialog" onClick={() => {setParticipacaoSelecionada(part);}}>
                                            {part.nome}
                                        </button>
                                    ) : (
                                        <strong>{part.nome}</strong>
                                    )}
                                    {" – "}
                                    {part.papel}
                                </li>
                            ))}
                        </ul>
                        <BotaoPaginacao pagina={pagina} totalPag={totalPag} voltarPag={voltarPag} avancarPag={avancarPag}/>
                    </>
                )}

                {aoVincular && (
                    <button type="button" className="botao-painel botao-painel--compacto" onClick={aoVincular}>
                        Vincular personagem
                    </button>
                )}
            </div>
            {popUp()}
        </section>
    );
}

export default PainelParticipacaoObra;