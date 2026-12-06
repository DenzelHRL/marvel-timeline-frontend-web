"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  atualizarUsuarioAdmin,
  buscarUsuarioAdmin,
  type UsuarioAdmin,
} from "@/services/usuarios-admin";

export default function EditarUsuarioPage() {
  const { id } = useParams<{ id: string }>();
  const { hasPermission } = useAuth();

  const podeConsultar = hasPermission("usuarios:consultar_todos");
  const podeEditar = hasPermission("usuarios:editar");

  const [usuario, setUsuario] = useState<UsuarioAdmin | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    let cancelado = false;

    if (!podeConsultar) {
      setCarregando(false);
      return;
    }

    setCarregando(true);
    setErro("");

    buscarUsuarioAdmin(id)
      .then((dados) => {
        if (cancelado) return;

        setUsuario(dados);
        setNome(dados.nome);
        setEmail(dados.email);
      })
      .catch(() => {
        if (!cancelado) {
          setErro("Não foi possível carregar os dados do usuário.");
        }
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [id, podeConsultar]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!usuario) return;

    setErro("");
    setSucesso("");

    const dados: Partial<Pick<UsuarioAdmin, "nome" | "email">> = {};
    const nomeAtualizado = nome.trim();
    const emailAtualizado = email.trim().toLowerCase();

    if (nomeAtualizado !== usuario.nome) dados.nome = nomeAtualizado;
    if (emailAtualizado !== usuario.email) dados.email = emailAtualizado;

    if (Object.keys(dados).length === 0) {
      setSucesso("Não há alterações para salvar.");
      return;
    }

    setSalvando(true);

    try {
      const atualizado = await atualizarUsuarioAdmin(id, dados);
      setUsuario(atualizado);
      setNome(atualizado.nome);
      setEmail(atualizado.email);
      setSucesso("Dados atualizados com sucesso.");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setErro("Já existe uma conta com esse e-mail.");
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        setErro("Confira o nome e o e-mail informados.");
      } else {
        setErro("Não foi possível atualizar os dados. Tente novamente.");
      }
    } finally {
      setSalvando(false);
    }
  }

  if (!podeConsultar) {
    return <p role="alert">Você não tem permissão para consultar usuários.</p>;
  }

  if (carregando) {
    return <p aria-live="polite">Carregando usuário...</p>;
  }

  if (!usuario) {
    return (
      <main>
        <p role="alert">{erro || "Usuário não encontrado."}</p>
        <Link href="/gestao/usuarios">Voltar à lista</Link>
      </main>
    );
  }

  return (
    <main>
      <Link href="/gestao/usuarios">Voltar à lista</Link>
      <h1>Dados do usuário</h1>
      <p>Status: {usuario.ativo ? "Ativa" : "Inativa"}</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          minLength={2}
          maxLength={160}
          required
          readOnly={!podeEditar}
        />

        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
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
    </main>
  );
}