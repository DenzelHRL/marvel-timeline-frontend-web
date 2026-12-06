"use client"

import{useEffect, useState} from "react"
import { useAuth } from "@/contexts/AuthContext"
import { ComentarioItem } from "@/components/comentarios/ComentarioItem"
import { meusComentarios, type RespostaComentarios, excluirComentario, editarComentario } from "@/services/comentarios"
import "../../obras/[slug]/comentarios/pageComent.css"

export default function MeusComentariosPage() {
    const {hasPermission} = useAuth();
    const [pagina, setPagina] = useState(1);
    const [resposta, setResposta] = useState<RespostaComentarios | null>(null);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(true);

    const totalPag = resposta?.meta.totalPaginas ?? 1;

    async function carregar() {
        setCarregando(true);
        try {
            setResposta(await meusComentarios(pagina));
            setErro("");
        } catch (e) {
            setErro((e as Error).message);
        }
        setCarregando(false);
    }

    useEffect(() => {
        carregar();
    }, [pagina]);

    async function editar(id: string, texto: string, contemSpoiler: boolean){
        await editarComentario(id, texto, contemSpoiler);
        await carregar();
    }

    async function excluir(id: string){
        await excluirComentario(id);
        if(resposta?.dados.length === 1 && pagina > 1){
            setPagina(pagina - 1);
        } else {
            await carregar();
        }
    }

    return (
        <section>
            <a href="/conta">← Voltar</a>

            <h1 className="titulo-comentarios">Meus Comentários</h1>

            {erro && (
                <>
                    <p role="alert">{erro}</p>
                    <button type="button" className="botao-revelar" onClick={carregar}>Tentar Novamente</button>
                </>
            )}

            {carregando && (
                <p>Carregando...</p>
            )}

            {resposta?.dados.length === 0 && !carregando && (
                <p>Thanos te transformou em pó ou você já saiu de Guerra Infinita? Comente!<br /><span>Você ainda não comentou</span></p>
            )}

            {resposta && resposta.dados.length > 0 && (
                <>
                    <div className="quantidade-comentarios">
                        {resposta.meta.total} comentário(s)
                    </div>
                    {resposta.dados.map((c) => (
                        <ComentarioItem key={c.id} id={c.id} texto={c.texto} spoiler={c.contemSpoiler && c.status === "PUBLICADO"} 
                            autor={"Você"} editavel={hasPermission("comentarios:editar_proprio")} 
                            excluivel={hasPermission("comentarios:remover_proprio")}
                            onEditar={editar} onExcluir={excluir}
                        />
                    ))}
                </>
            )}

            <div className="paginacao">
                <button type="button" className="botao-revelar" onClick={() => setPagina(pagina - 1)} disabled={pagina <= 1}>
                    Anterior
                </button>
                <span>Página {pagina} de {totalPag}</span>
                <button type="button" className="botao-revelar" onClick={() => setPagina(pagina + 1)} disabled={pagina >= totalPag}>
                    Próximo
                </button>
            </div>
        </section>
    )

}