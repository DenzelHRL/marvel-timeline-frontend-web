"use client"

import {useEffect, useState} from "react"
import { useAuth } from "@/contexts/AuthContext"
import { DataTable, type Coluna } from "@/components/DataTable"
import { admListaComents, admComentario, type RespostaComentarios, buscarNomes } from "@/services/comentarios"
import "@/components/comentarios/pageComent.css"

type ComentL = {
    id: string;
    texto: string;
    spoiler: string;
    status: string;
    criadoEm: string;
    autor: string
}

const colunas: Coluna<ComentL>[] = [
    {key: "texto", header: "Comentário"},
    {key: "spoiler", header: "Spoiler"},
    {key: "status", header: "Status"},
    {key: "criadoEm", header: "Criado em"},
    { key: "autor", header: "Autor" }
]

export default function ADMcomentPage() {
    const {hasPermission} = useAuth();
    const podeSim = hasPermission("comentarios:moderar");
    const [pagina, setPagina] = useState(1);
    const [status, setStatus] = useState("");
    const [spoiler, setSpoiler] = useState("");
    const [resposta, setResposta] = useState<RespostaComentarios | null>(null);
    const [erro, setErro] = useState("");
    const [nomes, setNomes] = useState<string[]>([]);
    const [carregando, setCarregando] = useState(false);

    async function carregar() {
        setCarregando(true);
        try {
            const nova = await admListaComents(pagina, status, spoiler);
            if (hasPermission("usuarios:consultar_todos")) {
                setNomes(await buscarNomes(nova.dados.map((c) => c.usuarioId)))
            }
            setResposta(nova)
            setErro("")
        } catch (e) {
            setErro((e as Error).message);
        }
        setCarregando(false);
    }

    useEffect(() => {
        if(podeSim) carregar();
    }, [podeSim, pagina, status, spoiler])

    async function alterar(id: string, statusAtt: "OCULTO" | "PUBLICADO"){
        try{
            await admComentario(id, statusAtt);
            await carregar();
        } catch(e){
            setErro((e as Error).message);
        }
    }

    if(!podeSim) return <p>Acesso restrito</p>

    const linhas: ComentL[] = (resposta?.dados ?? []).map((c, i) => ({
        id: c.id,
        texto: c.texto,
        spoiler: c.contemSpoiler ? "SIM" : "NÃO",
        status: c.status,
        criadoEm: new Date(c.criadoEm).toLocaleDateString('pt-BR'),
        autor: nomes[i] ?? "Usuário",
    }));

    return (
        <section>
            <h1 className="titulo-comentarios">Moderação de comentários</h1>
            <a href="/conta" className="nomeObraLink">← Voltar</a>
            <div className="card-comentario filtro-comentarios">
                <label>
                    Status:{" "}
                    <select value={status} onChange={(e) => {setStatus(e.target.value); setPagina(1)}}>
                        <option value="">Todos</option>
                        <option value="PUBLICADO">Publicado</option>
                        <option value="OCULTO">Oculto</option>
                        <option value="REMOVIDO">Removido</option>
                    </select>
                </label>{" "}
                <label>
                    Spoiler:{" "}
                    <select value={spoiler} onChange={(e) => {setSpoiler(e.target.value); setPagina(1)}}>
                        <option value="">Todos</option>
                        <option value="true">Com spoiler</option>
                        <option value="false">Sem spoiler</option>
                    </select>
                </label>
            </div>

            {erro && <p className="comentario-erro" role="alert">{erro}</p>}
            {carregando && <p className="comentario-texto">Carregando...</p>}

            {resposta && (
                <DataTable columns={colunas} data={linhas} pagina={pagina} totalPaginas={resposta.meta.totalPaginas} onMudarPagina={setPagina}
                    renderAcoes={(linha) => {
                        if(linha.status === "PUBLICADO"){
                            return (
                                <button type="button" className="botao-revelar" onClick={() => alterar(linha.id, "OCULTO")}>
                                    Ocultar
                                </button>
                            )
                        }
                        if(linha.status === "OCULTO"){
                            return (
                                <button type="button" className="botao-revelar" onClick={() => alterar(linha.id, "PUBLICADO")}>
                                    Publicar
                                </button>
                            )
                        }
                        return null
                    }}
                />
            )}
        </section>
    )

}