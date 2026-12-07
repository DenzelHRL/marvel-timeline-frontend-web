import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "#components/ui/dialog";
import { SubmitEvent, useState } from "react";
import {ParticipacaoApi, PersonagemApi} from "../types"
import { AcontecimentoApi, CriarAcontecimentoApi } from "../_services/acontecimentos";
import "./formulario-modal.css";

type Props = {
    aberto: boolean;
    obraId: string;
    acontecimento: AcontecimentoApi | null;
    alterarAbertura: (aberto: boolean) => void;
    salvar: (dados: CriarAcontecimentoApi) => Promise<void>;

};
function FormAcontecimento({aberto, obraId, acontecimento, alterarAbertura,salvar}: Props){
    const [salvando, setSalvando]= useState(false);
    const [erro, setErro] = useState<string | null>(null);

    const editando = acontecimento !== null

    async function enviar(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        if(salvando) return;

        const formulario = new FormData(evento.currentTarget);
        const idDaObra = acontecimento?.obraId ?? obraId;
        const titulo= String(formulario.get("titulo") ?? "").trim();
        const descricao= String(formulario.get("descricao") ?? "").trim();
        const categoria= String(formulario.get("categoria") ?? "").trim();
        const posicao= Number(formulario.get("posicao") ?? -1);
    
        if(!idDaObra){
            setErro("Deve conter o ID da obra.");
            return;
        }
        if (!titulo || !categoria || (!editando && !descricao)) {
            setErro("Preencha o título, a categoria e a descrição ao criar");
            return;
        }

        if (!Number.isInteger(posicao) || posicao < 1) {
            setErro("Informe uma posição inteira a partir de 1");
            return;
        }

        setErro(null);
        setSalvando(true);

        try{
            await salvar({obraId: acontecimento?.obraId ?? obraId, titulo, descricao, spoiler: formulario.has("contemSpoiler"), categoria, posicao });
            alterarAbertura(false);
        }catch (e){
            setErro(e instanceof Error ? e.message : "Não foi possível salvar o acontecimento");
        }finally{
            setSalvando(false);
        }
    }

    return(
        <Dialog open={aberto} onOpenChange={(proxEstado) =>{
            if(!salvando) alterarAbertura(proxEstado);
        }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {editando ? "Editar acontecimento" : "Adicionar acontecimento"}
                    </DialogTitle>
                    <DialogDescription>
                        {acontecimento ? "Atualize os dados do acontecimento" : "Preencha os dados do novo acontecimento"}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={enviar} className="formulario-modal">

                    <label>
                        Título
                        <input type="text" name="titulo" className="caixa-texto" defaultValue={acontecimento?.titulo ?? ""} maxLength={200} required/>
                    </label>

                    <label>
                        Descrição
                        <textarea name="descricao" className="caixa-texto" defaultValue={acontecimento?.descricao ?? ""} required={!editando}/>
                    </label>

                    <label>
                        Posição
                        <input type="number" name="posicao" className="caixa-texto" defaultValue={acontecimento?.posicao ?? ""} min={1} step={1} required/>
                    </label>
                    
                    <label>
                        categoria
                        <input type="text" name="categoria" className="caixa-texto" defaultValue={acontecimento?.categoria ?? ""} maxLength={40} required/>
                    </label>

                    <label>
                        Spoiler
                        <input type="checkbox" name="contemSpoiler" defaultChecked={acontecimento?.contemSpoiler ?? false}/>
                    </label>


                    {erro && <p role="alert">{erro}</p>}

                    <DialogFooter>
                        <button type="submit" className="formulario-modal-salvar" disabled={salvando}>{salvando ? "Salvando..." : editando ? "Salvar alterações" : "Criar acontecimento"}</button>
                        <button type="button" className="formulario-modal-cancelar" disabled={salvando} onClick={() => alterarAbertura(false)}>Cancelar</button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default FormAcontecimento;