"use server";

import { revalidatePath } from "next/cache";
import { criarTrilha,  adicionarEtapa, publicarTrilha, editarTrilha, editarEtapa, listarEtapasPublicadasDaTrilha, reordenarEtapas, removerEtapa, arquivarTrilha  } from "../../../../services/trilhas";
import { cookies } from "next/headers";

async function obterTokenDaSessao() {
  return (await cookies()).get("token")?.value;
}


type EstadoCriacao =
  | { erro: string }
  | { trilha: Awaited<ReturnType<typeof criarTrilha>> }
  | null;

export async function criarTrilhaAction(
  _estadoAnterior: EstadoCriacao,
  dados: FormData,
): Promise<EstadoCriacao> {
  const nome = dados.get("nome");
  const slug = dados.get("slug");
  const descricao = dados.get("descricao");

  if (
    typeof nome !== "string" || !nome.trim() ||
    typeof slug !== "string" || !slug.trim() ||
    typeof descricao !== "string" || !descricao.trim()
  ) {
    return { erro: "Preencha o nome, o slug e a descrição." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para criar uma trilha." };
  }

  try {
    const trilha = await criarTrilha(
      { nome: nome.trim(), slug: slug.trim(), descricao: descricao.trim() },
      token,
    );
    return { trilha };
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível criar a trilha.",
    };
  }
}

type EstadoEtapa =
  | { erro: string }
  | { etapa: Awaited<ReturnType<typeof adicionarEtapa>> }
  | null;

export async function adicionarEtapaAction(
  _estadoAnterior: EstadoEtapa,
  dados: FormData,
): Promise<EstadoEtapa> {
  const trilhaId = dados.get("trilhaId");
  const obraId = dados.get("obraId");
  const posicao = Number(dados.get("posicao"));
  const prioridade = dados.get("prioridade");
  const justificativa = dados.get("justificativa");

  if (
    typeof trilhaId !== "string" || !trilhaId.trim() ||
    typeof obraId !== "string" || !obraId.trim()
  ) {
    return { erro: "Selecione a trilha e a obra." };
  }

  if (!Number.isSafeInteger(posicao) || posicao < 1) {
    return { erro: "Informe uma posição inteira a partir de 1." };
  }

  if (prioridade !== "PRINCIPAL" && prioridade !== "CONTEXTO") {
    return { erro: "Selecione uma prioridade." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    const etapa = await adicionarEtapa(
      trilhaId.trim(),
      {
        obraId: obraId.trim(),
        posicao,
        prioridade,
        justificativa:
          typeof justificativa === "string" ? justificativa.trim() || null : null,
      },
      token,
    );

    return { etapa };
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível adicionar a obra.",
    };
  }
}

type EstadoPublicacao = { erro: string } | { publicada: true } | null;

export async function publicarTrilhaAction(
  _estadoAnterior: EstadoPublicacao,
  dados: FormData,
): Promise<EstadoPublicacao> {
  const trilhaId = dados.get("trilhaId");

  if (typeof trilhaId !== "string" || !trilhaId.trim()) {
    return { erro: "Selecione uma trilha para publicar." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    await publicarTrilha(trilhaId.trim(), token);
    return { publicada: true };
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível publicar a trilha.",
    };
  }
}

type EstadoEdicao =
  | { erro: string }
  | { trilha: Awaited<ReturnType<typeof editarTrilha>> }
  | null;

export async function editarTrilhaAction(
  _estadoAnterior: EstadoEdicao,
  dados: FormData,
): Promise<EstadoEdicao> {
  const trilhaId = dados.get("trilhaId");
  const nome = dados.get("nome");
  const descricao = dados.get("descricao");

  if (typeof trilhaId !== "string" || !trilhaId.trim()) {
    return { erro: "Selecione uma trilha para editar." };
  }

  if (typeof nome !== "string" || !nome.trim()) {
    return { erro: "Informe o nome da trilha." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    const trilha = await editarTrilha(
      trilhaId.trim(),
      {
        nome: nome.trim(),
        descricao: typeof descricao === "string"
          ? descricao.trim() || undefined
          : undefined,
      },
      token,
    );

    return { trilha };
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível editar a trilha.",
    };
  }
}

type EstadoEdicaoEtapa = { erro: string } | { sucesso: true } | null;

export async function editarEtapaAction(
  _estadoAnterior: EstadoEdicaoEtapa,
  dados: FormData,
): Promise<EstadoEdicaoEtapa> {
  const trilhaId = dados.get("trilhaId");
  const etapaId = dados.get("etapaId");
  const prioridade = dados.get("prioridade");
  const justificativa = dados.get("justificativa");

  if (
    typeof trilhaId !== "string" || !trilhaId.trim() ||
    typeof etapaId !== "string" || !etapaId.trim()
  ) {
    return { erro: "Selecione uma etapa da trilha." };
  }

  if (prioridade !== "PRINCIPAL" && prioridade !== "CONTEXTO") {
    return { erro: "Selecione uma prioridade válida." };
  }

  if (typeof justificativa !== "string") {
    return { erro: "Campo de justificativa inválido." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    await editarEtapa(
      trilhaId.trim(),
      etapaId.trim(),
      { prioridade, justificativa: justificativa.trim() || null },
      token,
    );
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível editar a etapa.",
    };
  }

  revalidatePath("/gestao/trilhas/editar");
  return { sucesso: true };
}

type EstadoReordenacao = { erro: string } | { sucesso: true } | null;

export async function moverEtapaAction(
  _estadoAnterior: EstadoReordenacao,
  dados: FormData,
): Promise<EstadoReordenacao> {
  const trilhaId = dados.get("trilhaId");
  const trilhaSlug = dados.get("trilhaSlug");
  const etapaId = dados.get("etapaId");
  const direcao = dados.get("direcao");

  if (
    typeof trilhaId !== "string" || !trilhaId.trim() ||
    typeof trilhaSlug !== "string" || !trilhaSlug.trim() ||
    typeof etapaId !== "string" || !etapaId.trim() ||
    (direcao !== "subir" && direcao !== "descer")
  ) {
    return { erro: "Não foi possível identificar a etapa a mover." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    const etapas = await listarEtapasPublicadasDaTrilha(trilhaSlug);
    const etapaIds = etapas.map((etapa) => etapa.id);
    const atual = etapaIds.indexOf(etapaId);
    const destino = atual + (direcao === "subir" ? -1 : 1);

    if (atual === -1 || destino < 0 || destino >= etapaIds.length) {
      return { erro: "A etapa não pode ser movida nessa direção." };
    }

    [etapaIds[atual], etapaIds[destino]] = [etapaIds[destino], etapaIds[atual]];

    await reordenarEtapas(trilhaId, etapaIds, token);
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível mover a etapa.",
    };
  }

  revalidatePath("/gestao/trilhas/editar");
  revalidatePath("/mapa");
  return { sucesso: true };
}

type EstadoRemocaoEtapa = { erro: string } | { sucesso: true } | null;

export async function removerEtapaAction(
  _estadoAnterior: EstadoRemocaoEtapa,
  dados: FormData,
): Promise<EstadoRemocaoEtapa> {
  const trilhaId = dados.get("trilhaId");
  const etapaId = dados.get("etapaId");

  if (
    typeof trilhaId !== "string" || !trilhaId.trim() ||
    typeof etapaId !== "string" || !etapaId.trim()
  ) {
    return { erro: "Não foi possível identificar a etapa a remover." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    await removerEtapa(trilhaId.trim(), etapaId.trim(), token);
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível remover a etapa.",
    };
  }

  revalidatePath("/gestao/trilhas/editar");
  revalidatePath("/mapa");
  return { sucesso: true };
}

type EstadoArquivamento = { erro: string } | { sucesso: true } | null;

export async function arquivarTrilhaAction(
  _estadoAnterior: EstadoArquivamento,
  dados: FormData,
): Promise<EstadoArquivamento> {
  const trilhaId = dados.get("trilhaId");

  if (typeof trilhaId !== "string" || !trilhaId.trim()) {
    return { erro: "Não foi possível identificar a trilha." };
  }

  const token = await obterTokenDaSessao();

  if (!token) {
    return { erro: "Faça login para gerenciar trilhas." };
  }

  try {
    await arquivarTrilha(trilhaId.trim(), token);
  } catch (erro) {
    return {
      erro: erro instanceof Error ? erro.message : "Não foi possível arquivar a trilha.",
    };
  }

  revalidatePath("/gestao/trilhas/editar");
  revalidatePath("/mapa");
  return { sucesso: true };
}