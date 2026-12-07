import { Card, CardContent, CardDescription, CardTitle } from "#components/ui/card";
import { useState } from "react";
import BotaoPaginacao from "./BotaoPaginacao";
import {ListaPersonagensApi} from "../types"
import { DialogContent, DialogHeader, Dialog, DialogTitle, DialogDescription, DialogFooter } from "#components/ui/dialog";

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
    aoEditar?: (id: string) => void;
    aoVincular?: () => void;
    aoRemover?: (id: string) => Promise<boolean>;
    removendo?: boolean;
    erroRemocao?: string | null;
    aoVincularPersonagem?: (id: string) => void;
    aoRemoverPersonagem?: (id: string, personagemId: string) => Promise<boolean>;
    removendoVinculo?: boolean;
    erroRemocaoVinculo?: string | null;
}

function PainelAcontecimentos({acontecimentos, acontecimentoAbertoId, 
    aoAbrirAcontecimento, resultadoElenco, carregandoElenco, erroElenco, pagina, totalPag, 
    voltarPag, avancarPag, aoEditar, aoVincular, aoRemover, aoVincularPersonagem, aoRemoverPersonagem, removendo, erroRemocao, removendoVinculo, erroRemocaoVinculo}: PainelAcontecimentosProps){
    
    const [acontecimentoSelecionada, setAcontecimentoSelecionada] = useState<AcontecimentoPainel | null>(null);
    const podeAbrirAcoes = Boolean(aoEditar || aoRemover || aoVincularPersonagem);
    const [vinculoSelecionado, setVinculoSelecionado] = useState<{acontecimentoId: string; personagemId: string; nome: string;} | null>(null);

    function listarElenco(acontecimentoId: string){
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
                                {aoRemoverPersonagem ? (
                                    <button type="button" className="botao-painel botao-painel--compacto"  aria-haspopup="dialog"
                                        onClick={() => setVinculoSelecionado({acontecimentoId, personagemId: p.id, nome: p.nome})}
                                    >
                                    {p.nome}
                                    </button>
                                ) : (
                                    <span>{p.nome}</span>
                                )}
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
                    <details open={acontecimentoAbertoId === a.id } onToggle={
                        (e) =>{
                            if(e.currentTarget.open){
                                aoAbrirAcontecimento(a.id);
                            }else if(acontecimentoAbertoId === a.id){
                                aoAbrirAcontecimento(null);
                            }
                        }}>
                        <summary className="acontecimento-titulo">
                            {podeAbrirAcoes ? (
                                <button type="button" className="botao-painel botao-painel--compacto" aria-haspopup="dialog" onClick={() => {setAcontecimentoSelecionada(a);}}>
                                    {a.titulo}
                                </button>
                            ) : (
                                <strong>{a.titulo}</strong>
                            )}
                        </summary>

                        <CardContent className="acontecimento-conteudo"> 
                            <p><strong>Categoria: </strong>{a.categoria}</p>
                            
                            <p><strong>Posição: </strong>{a.posicao}</p>

                            <p>{a.descricao || "Nenhuma descrição disponível."}</p>

                            <p><strong>Personagens: </strong></p>
                            <div className="elenco-container">
                                {acontecimentoAbertoId === a.id && listarElenco(a.id)}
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

    function popUp(){
        return(
            <Dialog open={acontecimentoSelecionada !== null && podeAbrirAcoes} onOpenChange={(aberto) => {if (!aberto) setAcontecimentoSelecionada(null);}}>
                {
                    acontecimentoSelecionada  && (
                        <DialogContent>
                            <DialogHeader>
                                
                                <DialogTitle>
                                    {acontecimentoSelecionada.titulo}
                                </DialogTitle>
                                
                                <DialogDescription>
                                    {acontecimentoSelecionada.descricao}
                                </DialogDescription>
                            
                            </DialogHeader>

                            <DialogFooter>
                                { aoEditar &&(
                                    <button type="button" disabled={removendo} onClick={() => {const id = acontecimentoSelecionada.id; setAcontecimentoSelecionada(null); aoEditar(id);}}>
                                        Editar acontecimento
                                    </button>
                                )}

                                {aoRemover &&(
                                    <button type="button" disabled={removendo} onClick={async () => {
                                            const removida = await aoRemover(acontecimentoSelecionada.id);
                                            if(removida){
                                                setAcontecimentoSelecionada(null);
                                            }
                                        }}
                                    >
                                        {removendo ? "Removendo…" : "Remover"}
                                    </button>
                                )}

                                {aoVincularPersonagem && (
                                    <button type="button" className="botao-painel botao-painel--principal" disabled={removendo}
                                        onClick={() => {
                                            const id = acontecimentoSelecionada.id;
                                            setAcontecimentoSelecionada(null);
                                            aoVincularPersonagem(id);
                                        }}>
                                            Vincular personagem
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

    function popUpRemover(){
        return(
            <Dialog
                open={vinculoSelecionado !== null && Boolean(aoRemoverPersonagem)}
                onOpenChange={(aberto) => {
                    if (!aberto && !removendoVinculo) {
                    setVinculoSelecionado(null);
                    }
                }}
                >
                {vinculoSelecionado && aoRemoverPersonagem && (
                    <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Remover vínculo</DialogTitle>
                        <DialogDescription>
                        Remover {vinculoSelecionado.nome} do elenco deste acontecimento?
                        </DialogDescription>
                    </DialogHeader>

                    {erroRemocaoVinculo && <p role="alert">{erroRemocaoVinculo}</p>}

                    <DialogFooter>
                        <button
                        type="button"
                        className="botao-painel"
                        disabled={removendoVinculo}
                        onClick={() => setVinculoSelecionado(null)}
                        >
                        Cancelar
                        </button>

                        <button
                        type="button"
                        className="botao-painel botao-painel--perigo"
                        disabled={removendoVinculo}
                        onClick={async () => {
                            const removido = await aoRemoverPersonagem(
                            vinculoSelecionado.acontecimentoId,
                            vinculoSelecionado.personagemId,
                            );

                            if (removido) {
                            setVinculoSelecionado(null);
                            }
                        }}
                        >
                        {removendoVinculo ? "Removendo…" : "Remover vínculo"}
                        </button>
                    </DialogFooter>
                    </DialogContent>
                )}
            </Dialog>
        )
    }

    return(
        <section className="painel-acontecimentos">
            <h2>Acontecimentos</h2>
            {/* <div className="personagens-container">
                <BotaoPaginacao pagina={pagina} totalPag={totalPag} voltarPag={voltarPag} avancarPag={avancarPag}/>
            </div> */}
            <div className="obra-acontecimentos">
                {carregandoElenco && ( <p>Carregando elenco...</p>)}

                {erroElenco && ( <p role="alert">{erroElenco}</p>)}

                {!carregandoElenco && !erroElenco && acontecimentos.length === 0 && (
                    <p>Nenhum acontecimento encontrado.</p>
                )}
                {!carregandoElenco && !erroElenco && acontecimentos.length > 0 && (
                    <>
                        <ul>{listarAcontecimentos()}</ul>
                    </>
                )}
                {aoVincular && (
                    <button type="button" className="botao-painel botao-painel--compacto" onClick={aoVincular}>
                        Adicionar Acontecimento
                    </button>
                )}
            </div>
            {popUp()}
            {popUpRemover()}
        </section>
    );
}

export default PainelAcontecimentos;