type PersonagemPainel={
    id: string;
    nome: string;
    descricao: string | null;
    vinculo: boolean;
    papel?: string;
    descricaoParticipacao?: string | null;
    presencaESpoiler?: boolean;
};


function ImagemPersonagem(p: PersonagemPainel){
    const imagemPadrao = "/imagens/nao-encontrado.png";
    const formatosPermitidos = ["jpg", "png", "jpeg", "webp"];

    if(!p.id){
        console.log("ID do personagem não encontrado: ", p.nome);
        return(
            <img src={imagemPadrao} alt="Imagem não encontrada" className="personagem-imagem" />
        );
    }

    let indiceFormato= 0;

    function tratarErroImagem(e: React.SyntheticEvent<HTMLImageElement>){
        indiceFormato++;

        if(indiceFormato < formatosPermitidos.length){
            e.currentTarget.src = `/imagens/${p.id}.${formatosPermitidos[indiceFormato]}`;
        } else{
            e.currentTarget.onerror = null;
            e.currentTarget.src = imagemPadrao;
        }
    }

    return(
        <img src={`/imagens/${p.id}.${formatosPermitidos[0]}`}
            alt={p.nome}
            className="personagem-imagem"
            onError={tratarErroImagem}

        />
    );
}

export default ImagemPersonagem;