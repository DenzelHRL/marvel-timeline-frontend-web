"use client"

import './pageComent.css';
import SeloSpoiler from "./SeloSpoiler";
import { useState } from "react";
import {revelarTexto} from "../../services/comentarios";
import { FormComentario } from "./FormComentario";
import { ConfirmDialog } from "@/components/ConfirmDialog";

type ComentarioItemProps = {
  id: string;
  texto: string;
  spoiler: boolean;
  editavel: boolean;
  excluivel: boolean;
  onEditar: (id: string, texto: string, contemSpoiler: boolean) => Promise<void>;
  onExcluir: (id: string) => Promise<void>;
  admMode?: boolean;
  onOcultar?: (id: string) => Promise<void>;
  autor: string;
};

export function ComentarioItem({ id, texto, spoiler, editavel, excluivel, onEditar, onExcluir, admMode, onOcultar, autor }: ComentarioItemProps) {
  const [revelado, setRevelado] = useState<string | null>(null);
  const [editando, setEditando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const oculto = spoiler && revelado=== null;

  async function revelar() {
    setErro("");
    setCarregando(true);
    try {
      setRevelado(await revelarTexto(id));
    } catch (e) {
      setErro((e as Error).message);
    }
    setCarregando(false);
  }

  async function editar(textoAtt: string, spoilerAtt: boolean){
    await onEditar(id, textoAtt, spoilerAtt);
    if(revelado !== null) setRevelado(textoAtt);
    setEditando(false);
  }

  async function excluir() {
    setConfirmando(false);
    setErro("");
    setCarregando(true);
    try {
      await onExcluir(id);
    } catch (e) {
      setErro((e as Error).message);
    }
    setCarregando(false);
  }

  async function ocultar() {
    setErro("");
    setCarregando(true);
    try {
      await onOcultar?.(id);
    } catch (e) {
      setErro((e as Error).message);
    }
    setCarregando(false);
  }

  return (
    <div className={oculto ? "card-comentario card-spoiler" : "card-comentario"}>
      <p className="comentario-autor">{autor}</p>
        {spoiler && <SeloSpoiler />}

        {editando && (
          <FormComentario onEnviar={editar} 
            textoI={revelado ?? texto} 
            spoilerI={spoiler} 
            enviarB="Salvar" 
            onCancelar={() => setEditando(false)}     
          />
        )}

        {!editando && oculto && (
            <>
                <p className="comentario-spoiler">
                    <button className="botao-revelar" onClick={revelar} type="button" disabled={carregando}>
                      {carregando ? "CARREGANDO..." : "REVELAR SPOILER"}
                    </button>
                </p>
            </>
        )} 
        {!editando && !oculto && (
            <p className="comentario-texto">{revelado ?? texto}</p>
        )}
        {erro && (
            <p className="comentario-erro" role="alert">
                {erro}
            </p>
        )}
        {!editando && (
          <div className="comentario-botoes">
            {admMode && (
              <button type="button" className="botao-revelar botao-adm" onClick={ocultar} disabled={carregando}>
                Ocultar
              </button>
            )}

            {editavel && !oculto &&(
              <button type="button" className="botao-revelar" onClick={() => setEditando(true)} disabled={carregando}>
                Editar
              </button>
            )}
            {excluivel && (
              <button type="button" className="botao-revelar" onClick={() => setConfirmando(true)} disabled={carregando}>
                Excluir
              </button>
            )}
          </div>
        )}
        <ConfirmDialog 
          aberto={confirmando}
          titulo="Excluir comentário"
          mensagem="Deseja excluir o comentário?"
          textoConfirmar="Excluir"
          onCancelar={() => setConfirmando(false)} 
          onConfirmar={excluir}
          
        />
    </div>
  );
}