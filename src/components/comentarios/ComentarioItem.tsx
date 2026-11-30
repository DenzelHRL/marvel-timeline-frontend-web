"use client"
import SeloSpoiler from "./SeloSpoiler";
import { useState } from "react";

type ComentarioItemProps = {
  texto: string;
  spoiler: boolean;
};

export function ComentarioItem  ({ texto, spoiler }: ComentarioItemProps)  {
    const [revelado, setRevelado] = useState(false);
    const oculto = spoiler && !revelado;
    return (
        <div className={oculto ? "card-comentario card-spoiler" : "card-comentario"}>
            {spoiler && <SeloSpoiler />}
            {oculto ? (
                <>
                    <span className="comentario-spoiler">
                        <button className="botao-revelar" onClick={() => setRevelado(true)} type="button">REVELAR SPOILER</button>
                    </span> 
                </>
            ) : (
                <p className="comentario-texto">{texto}</p>
            )}
        </div>
    );
}