import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "#components/ui/dialog";
import { SubmitEvent, useState } from "react";
import {ParticipacaoApi, PersonagemApi} from "../types"
import { CriarParticipacaoApi } from "../_services/participacoes";
import "./formulario-modal.css";

type CriarParticipacao ={
    personagemId: string;
    obraId: string,
    papel: string;
    descricaoPublica?: string | null;
    presencaESpoiler?: boolean;
    desfechoSpoiler?: string | null;
};
type Props = {
    aberto: boolean;
    obraId: string;
    personagens: PersonagemApi[];
    participacao: ParticipacaoApi | null;
    alterarAbertura: (aberto: boolean) => void;
    salvar: (dados: CriarParticipacaoApi) => Promise<void>;

};
function FormParticipacao({aberto, obraId, personagens, participacao, alterarAbertura,salvar}: Props){
    const [salvando, setSalvando]= useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function enviar(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        if(salvando) return;

        

        const formulario = new FormData(evento.currentTarget);
        const personagemId= participacao?.personagemId ?? String(formulario.get("personagemId") ?? "").trim();
        const idDaObra = participacao?.obraId ?? obraId;
        const papel= String(formulario.get("papel") ?? "").trim();
        const descricao= String(formulario.get("descricaoPublica") ?? "").trim();
        const presenca= Boolean(formulario.get("presencaESpoiler") ?? false);
        const desfecho= String(formulario.get("desfechoSpoiler") ?? "").trim();

        if(!personagemId || !idDaObra){
            setErro("Deve conter os IDs de personagem e obra.");
            return;
        }
        setErro(null);
        setSalvando(true);

        try{
            await salvar({personagemId, obraId: participacao?.obraId ?? obraId, papel, descricaoPublica: descricao || null, 
                presencaESpoiler: presenca || undefined, desfechoSpoiler: desfecho || null});
            alterarAbertura(false);
        }catch (e){
            setErro(e instanceof Error ? e.message : "Não foi possível salvar a participação");
        }finally{
            setSalvando(false);
        }
    }

    const editando = participacao !== null;

    return(
        <Dialog open={aberto} onOpenChange={(proxEstado) =>{
            if(!salvando) alterarAbertura(proxEstado);
        }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {editando ? "Editar participação" : "Vincular personagem"}
                    </DialogTitle>
                    <DialogDescription>
                        {participacao ? "Atualize os dados do participação" : "Preencha os dados do novo participação"}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={enviar} className="formulario-modal">
                    
                    {participacao ? (
                        <p>
                            Personagem:{" "}
                            <strong>
                            {personagens.find((p) => p.id === participacao.personagemId)?.nome ??
                                "Nome indisponível"}
                            </strong>
                        </p>
                        ) : (
                        <label>
                            Personagem
                            <select name="personagemId" className="caixa-selecao" defaultValue="" required>
                            <option value="">Selecione um personagem</option>
                            {personagens.map((p) => (
                                <option key={p.id} value={p.id}>{p.nome}</option>
                            ))}
                            </select>
                        </label>
                    )}

                    <label>
                        Papel na obra
                        <input type="text" name="papel" className="caixa-texto" defaultValue={participacao?.papel ?? "Participação"} maxLength={40} required/>
                    </label>

                    <label>
                        Descrição pública
                        <textarea name="descricaoPublica" className="caixa-texto" defaultValue={participacao?.descricaoPublica ?? ""}/>
                    </label>

                    <label>
                        <input type="checkbox" name="presencaESpoiler" defaultChecked={participacao?.presencaESpoiler ?? false}/>
                        {" "}A presença do personagem é um spoiler
                    </label>

                    <label>
                        Desfecho com spoiler
                        <textarea name="desfechoSpoiler" className="caixa-texto" defaultValue={participacao?.desfechoSpoiler ?? ""}/>
                    </label>


                    {erro && <p role="alert">{erro}</p>}

                    <DialogFooter>
                        <button type="submit" className="formulario-modal-salvar" disabled={salvando}>{salvando ? "Salvando..." : editando ? "Salvar alterações" : "Vincular"}</button>
                        <button type="button" className="formulario-modal-cancelar" disabled={salvando} onClick={() => alterarAbertura(false)}>Cancelar</button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default FormParticipacao;