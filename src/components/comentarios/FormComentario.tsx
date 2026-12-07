"use client"

import { useState } from "react";

type FormComentarioProps = {
    onEnviar: (texto: string, contemSpoiler: boolean) => void;
    textoI?: string;
    spoilerI?: boolean;
    enviarB?: string;
    onCancelar?: () => void;
}

export function FormComentario({onEnviar, textoI = "", spoilerI = false, enviarB = "Enviar", onCancelar}: FormComentarioProps) {
    const [texto, setTexto] = useState(textoI);
    const [contemSpoiler, setSpoiler] = useState(spoilerI);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function enviar(){
        const limpo = texto.trim();
        if(limpo.length < 3 || limpo.length > 1000){
            setErro("O comentário deve ter entre 3 e 1000 caracteres");
            return;
        }

        setErro("");
        setEnviando(true);
        try{
            await onEnviar(limpo, contemSpoiler);
            setTexto("");
            setSpoiler(false);
        } catch(e){
            setErro((e as Error).message || "Erro ao comentar");
        }
        setEnviando(false);
    }

    return (
        <div>
            <textarea 
                className="form-comentario-texto"
                aria-label="Comentário"
                placeholder="Escreva algo..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />

            {erro && (
                <p className="form-comentario-erro" role="alert">{erro}</p>
            )}

            <div className="form-comentario-rodape">
                <div className="form-comentario-esquerda">
                    <span className="comentario-contador">
                        {texto.length}/1000
                    </span>
                    <button type="button"
                      aria-pressed={contemSpoiler}
                      className={contemSpoiler ? "spoilerBotao" : "spoilerBotaoSoQueNao"}
                      onClick={() => setSpoiler(!contemSpoiler)}>
                        SPOILER
                    </button>
                </div>
                <div className="form-comentario-esquerda">
                    {onCancelar && (
                        <button type="button" className="botao-revelar" onClick={onCancelar}>
                            Cancelar
                        </button>
                    )}
                    <button type="button" className="botao-revelar botao-principal" onClick={enviar} disabled={enviando}>
                        {enviando ? "Enviando..." : enviarB}
                    </button>
                </div>
            </div>
        </div>
    )
}