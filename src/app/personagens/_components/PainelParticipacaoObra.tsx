import "./participacao.css";
import {ParticipacaoPainel} from "../types";
import BotaoPaginacao from "./BotaoPaginacao";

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
}

function PainelParticipacaoObra({obra, obraSeleciona, participacoes, carregandoParticipacoes, 
    erroParticipacoes, pagina, totalPag, voltarPag, avancarPag}: PainelProps){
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
                                    <strong>{part.nome}</strong>
                                    {" – "}
                                    {part.papel}
                                </li>
                            ))}
                        </ul>
                        <BotaoPaginacao pagina={pagina} totalPag={totalPag} voltarPag={voltarPag} avancarPag={avancarPag}/>
                    </>
                )}
                
            </div>
        </section>
    );
}

export default PainelParticipacaoObra;