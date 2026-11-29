"use client"

import { useState } from "react";

type ComentarioItemProps = {
  texto: string;
  spoiler: boolean;
};

export function ComentarioItem  ({ texto, spoiler }: ComentarioItemProps)  {
    const [revelado, setRevelado] = useState(false);
    const oculto = spoiler && !revelado;
    return (
        <div>
            {oculto ? (
                <>
                    <p className="comentario-spoiler">
                        <button className="botao-revelar" onClick={() => setRevelado(true)} type="button">REVELAR SPOILER</button>
                    </p>
                </>
            ) : (
                <p className="comentario-texto">{texto}</p>
            )}
        </div>
    );
}