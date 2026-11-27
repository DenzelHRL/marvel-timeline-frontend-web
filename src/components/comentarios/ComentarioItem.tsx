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
                    <p>
                        Comentário com spoiler. 
                        <button onClick={() => setRevelado(true)} type="button">Revelar</button>
                    </p>
                </>
            ) : (
                <p>{texto}</p>
            )}
        </div>
    );
}