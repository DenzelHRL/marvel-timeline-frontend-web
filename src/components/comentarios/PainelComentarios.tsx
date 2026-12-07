"use client"

import { ComentarioItem } from "./ComentarioItem";
import { useRouter } from "next/navigation";
import { FormComentario } from "./FormComentario";
import {listarComentarios, postComentario, type RespostaComentarios, editarComentario, excluirComentario, admComentario, buscarNomes} from "../../services/comentarios";
import Link from "next/link";
import { useAuth } from "../../contexts/AuthContext";
import { useEffect, useState } from "react";

type PainelComentariosProps = {
    slug: string;
    obraId: string;
    tituloObra: string;
};

export function PainelComentarios({ slug, tituloObra, obraId }: PainelComentariosProps) {

    const router = useRouter();
    const { account, hasPermission } = useAuth();
    const [pagina, setPagina] = useState(1);
    const [spoiler, setSpoiler] = useState("");
    const [meusComent, setMeusComent] = useState(false);
    const [resposta, setResposta] = useState<RespostaComentarios | null>(null);
    const [erro, setErro] = useState("");
    const [nomes, setNomes] = useState<string[]>([]);
    const [carregando, setCarregando] = useState(true);

    const totalPaginas = resposta?.meta.totalPaginas ?? 1;

    async function carregar() {
        setCarregando(true);
        try {
            const usuarioId = meusComent && account ? account.id : "";
            const nova = await listarComentarios(slug, pagina, spoiler, usuarioId);
            if (hasPermission("usuarios:consultar_todos")) {
                setNomes(await buscarNomes(nova.dados.map((c) => c.usuarioId)));
            }
            setResposta(nova);
            setErro("");
        } catch (e) {
            setErro((e as Error).message);
        }
        setCarregando(false);
    }

    useEffect(() => {
        carregar();
    }, [slug, pagina, spoiler, meusComent]);

    async function comentar(texto: string, contemSpoiler: boolean) {
        await postComentario(obraId, texto, contemSpoiler);
        await carregar();
    }

    async function editar(id: string, texto: string, contemSpoiler: boolean) {
        await editarComentario(id, texto, contemSpoiler);
        await carregar();
    }

    async function excluir(id: string) {
        await excluirComentario(id);
        if(resposta?.dados.length === 1 && pagina > 1){
            setPagina(pagina - 1);
        } else {
            await carregar();
        }
    }

    async function ocultar(id: string) {
        await admComentario(id, "OCULTO");
        if(resposta?.dados.length === 1 && pagina > 1){
            setPagina(pagina - 1);
        } else {
            await carregar();
        }
    }

    return (
        <>
            <div className="obraLink">
                <Link href={`/obras/${slug}`} className="nomeObraLink">
                    <h3>← {tituloObra}</h3>
                </Link>
            </div>
            
            <div className="comentarios-layout">
                <div className="comentarios-coluna">
                    {hasPermission("comentarios:criar") && (
                        <div className="card-comentario">
                            <FormComentario onEnviar={comentar} />
                        </div>
                    )}

                    <header className="card-comentario filtro-comentarios">
                        <label>
                            Comentários: {" "}
                            <select
                                value={spoiler}
                                onChange={(e) => {
                                    setSpoiler(e.target.value);
                                    setPagina(1);
                                }}
                            >
                                <option value="">Todos</option>
                                <option value="true">Com spoiler</option>
                                <option value="false">Sem spoiler</option>
                            </select>
                        </label>

                        <button
                            type="button"
                            aria-pressed={meusComent}
                            className={meusComent ? "spoilerBotao" : "spoilerBotaoSoQueNao"}
                            onClick={() => {
                                setMeusComent(!meusComent);
                                setPagina(1);
                            }}
                        >
                            Meus comentários
                        </button>
                    </header>

                    {erro && (
                        <>
                            <p className="comentario-texto" role="alert">{erro}</p>
                            <button type="button" className="botao-revelar" onClick={carregar}>
                                Tentar de novo
                            </button>
                        </>
                    )}

                    {carregando && (
                        <p className="comentario-texto">Carregando...</p>
                    )}

                    {resposta?.dados.length === 0 && !carregando && (
                        <p className="comentario-texto">Nenhum comentário.</p>
                    )}

                    {resposta && resposta.dados.length > 0 && (
                        <>
                            <div className="quantidade-comentarios">
                                {resposta.meta.total} comentário(s)
                            </div>
                            {resposta.dados.map((c, i) => (
                                <ComentarioItem key={c.id} id={c.id} texto={c.texto} spoiler={c.contemSpoiler} 
                                    editavel={c.usuarioId === account?.id && hasPermission("comentarios:editar_proprio")}
                                    excluivel={c.usuarioId === account?.id && hasPermission("comentarios:remover_proprio")}
                                    onEditar={editar} onExcluir={excluir} onOcultar={ocultar} admMode={hasPermission("comentarios:moderar")}
                                    autor={account && account.id === c.usuarioId ? account.nome : (nomes[i] ?? "Usuário")}
                                />
                            ))}
                        </>
                    )}

                    <div className="paginacao">
                        <button
                            type="button"
                            className="botao-revelar"
                            onClick={() => setPagina(pagina - 1)}
                            disabled={pagina <= 1}
                        >
                            Anterior
                        </button>

                        <span>
                            Página {pagina} de {totalPaginas}
                        </span>

                        <button
                            type="button"
                            className="botao-revelar"
                            onClick={() => setPagina(pagina + 1)}
                            disabled={pagina >= totalPaginas}
                        >
                            Próximo
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}