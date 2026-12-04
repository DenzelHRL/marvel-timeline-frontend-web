import {Card, CardContent, CardDescription, CardTitle} from "@/components/ui/card"
import ImagemPersonagem from "./ImagemPersonagem";
import type { PersonagemPainel } from "./PainelPersonagens";

type Props = {
    personagem: PersonagemPainel;
    obraSelecionada: boolean;
    selecionado: boolean;
    exibirAcoes: boolean;
    aoSelecionar: () => void;
    aoVerDetalhes: () => void;
    aoEditar?: (id: string) => void;
};

export default function CardPersonagem({personagem, obraSelecionada, selecionado, exibirAcoes, aoSelecionar, aoVerDetalhes, aoEditar}: Props){
    return(
        <Card className="personagem-card">
            <button type="button" className="personagem-card-botao" aria-label={`Ver detalhes de ${personagem.nome}`} aria-pressed={selecionado} 
            onClick={aoSelecionar} onDoubleClick={aoVerDetalhes}>
                <CardContent className="personagem-conteudo"> 
                    <div className="personagens-texto">
                        <ImagemPersonagem slug={personagem.slug} nome={personagem.nome}/>
                        <div className="personagem-dados">
                            <CardTitle><strong>{personagem.nome ? personagem.nome : "Nome não disponível"}</strong></CardTitle>
                            <CardDescription>{personagem.descricao ? personagem.descricao : "Nenhuma descrição disponível."}</CardDescription>
                        </div>
                    </div>
                    {obraSelecionada && (personagem.vinculo ? (
                        <span className="etiqueta-vinculo" aria-label="Personagem vinculado">Vinculado</span>
                    ) : (
                        <span className="etiqueta-vinculo" aria-label="Personagem não vinculado">Não Vinculado</span>
                    ))}
                </CardContent>
            </button>
            {exibirAcoes && (
                <>
                    <button type="button" onClick={aoVerDetalhes}>
                        Ver Detalhes de {personagem.nome}
                    </button>
                    {aoEditar && (
                        <button type="button" onClick={() => aoEditar(personagem.id)}>
                            Editar
                        </button>
                    )}
                    {}
                </>
            )}
        </Card>
    );
}