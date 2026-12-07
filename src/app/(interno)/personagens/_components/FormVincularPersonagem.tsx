import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "#components/ui/dialog";
import { SubmitEvent, useState } from "react";
import {ParticipacaoApi, PersonagemApi} from "../types"
import { AcontecimentoApi, CriarAcontecimentoApi } from "../_services/acontecimentos";
import "./formulario-modal.css";

type Props = {
    aberto: boolean;
    personagens: PersonagemApi[];
    alterarAbertura: (aberto: boolean) => void;
    salvar: (personagemId: string) => Promise<void>;

};
function FormVincularPersonagem({aberto, personagens, alterarAbertura,salvar}: Props){
    const [salvando, setSalvando]= useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function enviar(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        if(salvando) return;

        const formulario = new FormData(evento.currentTarget);
        const personagemId= String(formulario.get("personagemId") ?? "").trim();

        if(!personagemId){
            setErro("Deve conter os IDs de personagem e obra.");
            return;
        }
        
        setErro(null);
        setSalvando(true);

        try{
            await salvar(personagemId);
            alterarAbertura(false);
        }catch (e){
            setErro(e instanceof Error ? e.message : "Não foi possível vincular");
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
                        Vincular personagem
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={enviar} className="formulario-modal">

                    <label>
                        Personagem
                            <select name="personagemId" className="caixa-selecao" defaultValue="" required>
                            <option value="">Selecione um personagem</option>
                            {personagens.map((p) => (
                                <option key={p.id} value={p.id}>{p.nome}</option>
                            ))}
                            </select>
                    </label>

                    {erro && <p role="alert">{erro}</p>}

                    <DialogFooter>
                        <button type="submit" className="formulario-modal-salvar" disabled={salvando}>{salvando ? "Salvando..." : "Vincular"}</button>
                        <button type="button" className="formulario-modal-cancelar" disabled={salvando} onClick={() => alterarAbertura(false)}>Cancelar</button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default FormVincularPersonagem;