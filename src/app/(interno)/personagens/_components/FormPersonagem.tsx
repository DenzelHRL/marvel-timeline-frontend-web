import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "#components/ui/dialog";
import { SubmitEvent, useState } from "react";
import {PersonagemApi} from "../types"
import "./formulario-modal.css";
type CriarPersonagem ={
    slug: string;
    nome: string;
    descricaoPublica?: string | null;
    imagemUrl?: string | null;
};
type Props = {
    aberto: boolean;
    personagem: PersonagemApi | null;
    alterarAbertura: (aberto: boolean) => void;
    salvar: (dados: CriarPersonagem) => Promise<void>
};
function FormPersonagem({aberto, personagem, alterarAbertura, salvar}: Props){
    const [salvando, setSalvando]= useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function enviar(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        if(salvando) return;

        const formulario= new FormData(evento.currentTarget);
        const nome= String(formulario.get("nome") ?? "").trim();
        const slug= String(formulario.get("slug") ?? "").trim();
        const descricao= String(formulario.get("descricaoPublica") ?? "").trim();
        const imagemUrl= String(formulario.get("imagemUrl") ?? "").trim();

        if(!nome){
            setErro("Informe o nome do personagem.");
            return;
        }
        if(imagemUrl && !/^https?:\/\//i.test(imagemUrl)){
            setErro("A URL da imagem deve começar com http:// ou https://.");
            return;
        }
        setErro(null);
        setSalvando(true);

        try{
            await salvar({nome, slug, descricaoPublica: descricao || null, imagemUrl: imagemUrl || null});
            alterarAbertura(false);
        }catch (e){
            setErro(e instanceof Error ? e.message : "Não foi possível salvar o personagem");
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
                        {personagem ? "Editar personagem" : "Adicionar personagem"}
                    </DialogTitle>
                    <DialogDescription>
                        {personagem ? "Atualize os dados do personagem" : "Preencha os dados do novo personagem"}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={enviar} className="formulario-modal">
                    <label htmlFor="personagem-nome">Nome do Personagem</label>
                    <input type="text" name="nome" id="personagem-nome" className="caixa-texto" defaultValue={personagem?.nome ?? ""} required maxLength={200}/>

                    <label htmlFor="personagem-slug">Slug do Personagem</label>
                    <input type="text" name="slug" id="personagem-slug" className="caixa-texto" defaultValue={personagem?.slug ?? ""} 
                        title="Use letras minúsculas, números e hífens entre palavras" required maxLength={160} pattern={"[a-z0-9]+(?:\\x2D[a-z0-9]+)*"} 
                    />

                    <label htmlFor="personagem-descricao" >Descrição do Personagem</label>
                    <textarea id="personagem-descricao" name="descricaoPublica" className="caixa-texto" defaultValue={personagem?.descricaoPublica ?? ""}/>

                    <label htmlFor="personagem-imagem">Imagem do Personagem</label>
                    <input type="url" id="personagem-imagem" name="imagemUrl" className="caixa-texto" defaultValue={personagem?.imagemUrl ?? ""}/>

                    {erro && <p role="alert">{erro}</p>}

                    <DialogFooter>
                        <button type="submit" disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</button>
                        <button type="button" disabled={salvando} onClick={() => alterarAbertura(false)}>Cancelar</button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default FormPersonagem;