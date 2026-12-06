"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { DataTable, type Coluna } from "@/components/DataTable";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";


import {
  listarUsuariosAdmin,
  alterarStatusUsuario,
  type UsuarioAdmin,
} from "@/services/usuarios-admin";


type LinhaUsuario = {
    id: string;
    nome: string;
    email: string;
    situacao: string;
    criadoEm: string;
    ativo: boolean;
}

const colunas: Coluna<LinhaUsuario>[] = [
    {key: "nome", header: "Nome"},
    {key: "email", header: "E-mail"},
    {key: "situacao", header: "Situacao"},
    {key: "criadoEm", header: "Criado em"}   
];

function formatarData(dataIso: string): string {
    const data = new Date(dataIso);

    if(Number.isNaN(data.getTime())){
        return "-";
    }

    return data.toLocaleDateString("pt-BR");
}

export default function GestaoUsuariosPage(){
    const {hasPermission} = useAuth();
    const podeConsultar = hasPermission("usuarios:consultar_todos");
    const podeAlterarStatus = hasPermission("usuarios:alterar_status");
    const podeEditarUsuario = hasPermission("usuarios:editar");

    const [ nome, setNome] = useState("");
    const [ email, setEmail] = useState("");
    const [ filtrosAplicados, setFiltrosAplicados] = useState({
        nome: "",
        email:""
    });

    const [ usuarios, setUsuarios] = useState<UsuarioAdmin[]>([]);
    const [ pagina, setPagina] = useState(1);
    const [ totalPaginas, setTotalPaginas] = useState(1);
    const [ total, setTotal] = useState(0);
    const [ carregando, setCarregando] = useState(true);
    const [ erro, setErro] = useState("");

    const [salvandoStatus, setSalvandoStatus] = useState(false);
    const [erroAcao, setErroAcao] = useState("");

    useEffect(() => {
        let cancelado = false;

        if(!podeConsultar){
            setCarregando(false);
            return;
        }

        setCarregando(true);
        setErro("");

        listarUsuariosAdmin({
            nome: filtrosAplicados.nome || undefined,
            email: filtrosAplicados.email || undefined,
            pagina,
            limite:20 
        })
        .then((resposta) => {
            if(cancelado) return;

            setUsuarios(resposta.dados);
            setTotal(resposta.total);
            setTotalPaginas(resposta.totalPaginas);
        })
        .catch(() => {
            if(cancelado) return;

            setUsuarios([]);
            setErro("Não foi possível carregar os usuários.");
        })
        .finally(() => {
            if(!cancelado){
                setCarregando(false);
            }
        });

        return () => {
            cancelado = true;
        };

    }, [podeConsultar, filtrosAplicados, pagina]);

    function handleBuscar(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setPagina(1);
        setFiltrosAplicados({
        nome: nome.trim(),
        email: email.trim(),
        });
    }

    function handleLimparFiltros() {
        setNome("");
        setEmail("");
        setPagina(1);
        setFiltrosAplicados({ nome: "", email: "" });
    }

    async function handleAlterarStatus(usuario: LinhaUsuario) {
        const novoStatus = !usuario.ativo;
        setErroAcao("");
        setSalvandoStatus(true);

        try {
            await alterarStatusUsuario(usuario.id, novoStatus);

            setUsuarios((atuais) =>
            atuais.map((item) =>
                item.id === usuario.id ? { ...item, ativo: novoStatus } : item,
            ),
            );
        } catch {
            setErroAcao(
            `Não foi possível ${novoStatus ? "ativar" : "desativar"} ${usuario.nome}.`,
            );
        } finally {
            setSalvandoStatus(false);
        }
    }

    if (!podeConsultar) {
        return (
        <main>
            <h1>Gestão de usuários</h1>
            <p role="alert">Você não tem permissão para consultar usuários.</p>
        </main>
        );
    }

    const linhas: LinhaUsuario[] = usuarios.map((usuario) => ({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        situacao: usuario.ativo ? "Ativa" : "Inativa",
        criadoEm: formatarData(usuario.criadoEm),
        ativo: usuario.ativo
    }));

    return (
        <main>
        <h1>Gestão de usuários</h1>
        <p>{total} usuário(s) encontrado(s).</p>

        <form onSubmit={handleBuscar}>
            <div>
            <label htmlFor="filtro-nome">Nome</label>
            <input
                id="filtro-nome"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
            />
            </div>

            <div>
            <label htmlFor="filtro-email">E-mail</label>
            <input
                id="filtro-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />
            </div>

            <button type="submit" disabled={carregando}>
            Buscar
            </button>
            <button type="button" onClick={handleLimparFiltros}>
            Limpar filtros
            </button>
        </form>

        {carregando && <p aria-live="polite">Carregando usuários...</p>}
        {erro && <p role="alert">{erro}</p>}

        {erroAcao && <p role="alert">{erroAcao}</p>}

        {!carregando && !erro && (
        <DataTable
            columns={colunas}
            data={linhas}
            pagina={pagina}
            totalPaginas={totalPaginas}
            onMudarPagina={setPagina}
            renderAcoes={
                podeEditarUsuario || podeAlterarStatus
                    ? (usuario) => (
                        <div>
                        {podeEditarUsuario && (
                            <Link href={`/gestao/usuarios/${usuario.id}`}>
                            Editar
                            </Link>
                        )}

                        {podeAlterarStatus && (
                            <button
                            type="button"
                            onClick={() => void handleAlterarStatus(usuario)}
                            disabled={salvandoStatus}
                            >
                            {usuario.ativo ? "Desativar" : "Ativar"}
                            </button>
                        )}
                        </div>
                    )
                : undefined
            }
        />
        )}
        </main>
    );
}

