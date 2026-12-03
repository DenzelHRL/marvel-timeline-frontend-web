"use client"

import SeloSpoiler from "./SeloSpoiler";
import { useState } from "react";
import {revelarTexto} from "../../services/comentarios";

type ComentarioItemProps = {
  id: string;
  texto: string;
  spoiler: boolean;
};

export function ComentarioItem({ id, texto, spoiler }: ComentarioItemProps) {
  const [revelado, setRevelado] = useState<string | null>(null);
  const oculto = spoiler && revelado=== null;

  async function revelar(){
    const textoCerto = await revelarTexto(id).catch(() => null);
    if(textoCerto === null)
      alert("Erro ao revelar o spoiler");
    else{
      setRevelado(textoCerto);
    }
  }

  return (
    <div className={oculto ? "card-comentario card-spoiler" : "card-comentario"}>
        {spoiler && <SeloSpoiler />}
        {oculto ? (
            <>
                <p className="comentario-spoiler">
                    <button className="botao-revelar" onClick={revelar} type="button">
                        REVELAR SPOILER
                    </button>
                </p>
            </>
        ) : (
            <p className="comentario-texto">{revelado ?? texto}</p>
        )}
    </div>
  );
}