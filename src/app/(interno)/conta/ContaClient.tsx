"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import type { UpdateAccountRequest } from "@/services/auth.service";
import { listarObras, Obra } from "@/services/obras";
import Link from "next/link";


interface ContaClientProps{
    obrasConcluidas: string[] | null;
}

  async function carregarObrasConcluidas(ids: string[]): Promise<Obra[]>{
    const limite = 50;
    const primeiraPagina = await listarObras({pagina: 1, limite});
    const todasObras = [...primeiraPagina.dados];

    for (let pagina = 2; pagina <= primeiraPagina.totalPaginas; pagina += 1){
        const resposta = await listarObras({pagina, limite});
        todasObras.push(...resposta.dados);
    }
    const idConcluidos = new Set(ids);
    return todasObras.filter((obra) => idConcluidos.has(obra.id));
  }

export default function ContaClient({obrasConcluidas}: ContaClientProps) {
  const { account, hasPermission, updateAccount } = useAuth();
  const podeEditar = hasPermission("conta:editar_propria");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const [obras, setObras] = useState<Obra[]>([]);
  const [carregandoObras, setCarregandoObras] = useState(false);
  const [erroObras, setErroObras] = useState("");

  useEffect(() => {
    if (!account) return;

    setNome(account.nome);
    setEmail(account.email);
  }, [account]);

  useEffect(() => {
    let cancelado = false;

    if(!obrasConcluidas || obrasConcluidas.length === 0){
        setObras([]);
        setErroObras("");
        setCarregandoObras(false);

        return () => {
            cancelado = true;
        };
    }

    setCarregandoObras(true);
    setErroObras("");

    carregarObrasConcluidas(obrasConcluidas)
        .then((obrasEncontradas) => {
            if(!cancelado){
                setObras(obrasEncontradas);
            }
        })
        .catch(() => {
            if(!cancelado){
                setObras([]);
                setErroObras("Não foi possível carregar aos dados das obras.");
            }
        })
        .finally(() => {
            if(!cancelado){
                setCarregandoObras(false);
            }
        });

    return () => {
        cancelado = true;
    };
  }, [obrasConcluidas]);

  if (!account) {
    return <p>Carregando dados da conta...</p>;
  }

  const conta = account;

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setSucesso("");

    const dados: UpdateAccountRequest = {};
    const nomeAtualizado = nome.trim();
    const emailAtualizado = email.trim().toLowerCase();

    if (nomeAtualizado !== conta.nome) dados.nome = nomeAtualizado;
    if (emailAtualizado !== conta.email) dados.email = emailAtualizado;

    if (Object.keys(dados).length === 0) {
      setSucesso("Não há alterações para salvar.");
      return;
    }

    setSalvando(true);

    try {
      await updateAccount(dados);
      setSucesso("Dados atualizados com sucesso.");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setErro("Já existe uma conta com esse e-mail.");
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        setErro("Confira o nome e o e-mail informados.");
      } else {
        setErro("Não foi possível atualizar sua conta. Tente novamente.");
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main>
      <h1>Minha conta</h1>

      <p>Perfil: {conta.perfis.join(", ")}</p>
      <p>Status: {conta.ativo ? "Ativa" : "Inativa"}</p>
      <Link href="/conta/comentarios">Meus comentários</Link>
      
      <form onSubmit={handleSubmit}>
        <label htmlFor="nome">Nome: </label>
        <input
          id="nome"
          name="nome"
          autoComplete="name"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          minLength={2}
          maxLength={160}
          required
          readOnly={!podeEditar}
        />

        <label htmlFor="email">E-mail: </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          maxLength={254}
          required
          readOnly={!podeEditar}
        />

        {erro && <p role="alert">{erro}</p>}
        {sucesso && <p role="status">{sucesso}</p>}

        {podeEditar && (
          <button type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : "Salvar alterações"}
          </button>
        )}
      </form>

      <section aria-labelledby="obras-concluidas">
        <h2 id="obras-concluidas">Obras Concluídas</h2>
      
        {obrasConcluidas === null ? (
            <p role="alert">Não foi possível carregar seu progresso.</p>
        ) : obrasConcluidas.length === 0 ? (
            <p>Você ainda não concluiu nenhuma obra.</p>
        ) : carregandoObras ? (
            <p>Carregando obras concluídas...</p>
        ) : erroObras ? (
            <p role="alert">{erroObras}</p>
        ) : obras.length === 0 ? (
            <p>Não foi possível localizar essas obras no catálogo.</p>
        ) : (
            <ul>
                {obras.map((obra) => (
                    <li key={obra.id}>
                        {obra.imagemUrl ? (
                            <img 
                                src={obra.imagemUrl}
                                alt={`Capa de ${obra.titulo}`}
                                width={120}
                                loading="lazy"
                            />
                        ) : (
                            <p>Imagem indisponível</p>
                        )}

                        <h3>{obra.titulo}</h3>
                        <p>{obra.anoLancamento}</p>
                    </li>
                ))}
            </ul>
        )}
      </section>
    </main>
  );
}