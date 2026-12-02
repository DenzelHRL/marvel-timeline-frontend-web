import "./participacao.css";

type PersonagemResumo ={
    id: string;
    nome: string;   
};

type AcontecimentoResumo = {
    id: string;
    titulo: string;
};

type ObraPainel = {
    titulo: string;
    ano: number;
    tipo: string;
    resumo: string;
    personagensPrincipais: PersonagemResumo[];
    acontecimentos: AcontecimentoResumo[];
};

type PainelProps = {
    obra: ObraPainel | null;
    obraSeleciona: boolean;
}

function PainelParticipacaoObra({obra, obraSeleciona}: PainelProps){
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
                <ul>
                    {obra.personagensPrincipais.map((p) => (
                        <li key={p.id}>
                            {p.nome}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="acontecimentos">
                <h4>Acontecimentos</h4>
                <ul>
                    {obra.acontecimentos.map((a) => (
                        <li key={a.id}>
                            {a.titulo}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default PainelParticipacaoObra;