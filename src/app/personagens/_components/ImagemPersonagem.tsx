import { useEffect, useState } from "react";
import "./ImagemPersonagem.css";

type ImgProp={
    slug: string;
    nome: string;
}

const imagemPadrao = "/imagens/nao-encontrado.png";
const formatosPermitidos = ["jpg", "png", "jpeg", "webp"];

function ImagemPersonagem({slug, nome}: ImgProp){
    const [indiceFormato, setIndiceFormato] = useState(0);
    const[imgMontada, setMontada] = useState(false);
    
    const caminhoImg = slug && indiceFormato < formatosPermitidos.length ? `/imagens/${slug}.${formatosPermitidos[indiceFormato]}` : imagemPadrao;

    useEffect(() => {
        setMontada(true);
    }, []);

    if(!imgMontada) {
        return null;
    }
    
    function tentarProxima(){
        setIndiceFormato((i) => Math.min(i+1, formatosPermitidos.length));
    }

    return(
        <img src={caminhoImg} alt={nome} className="personagem-imagem" onError={tentarProxima}/>
    )
}

export default ImagemPersonagem;