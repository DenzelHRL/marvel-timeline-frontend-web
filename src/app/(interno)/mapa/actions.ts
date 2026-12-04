"use server";

import { revalidatePath } from "next/cache";
import { marcarObraComoVista, desmarcarObraComoVista } from "../../../services/progresso";
import { cookies } from "next/headers";

export async function marcarComoVistaAction(
  _mensagemAnterior: string | null,
  dados: FormData,
): Promise<string | null> {
  const obraId = dados.get("obraId");

  if (typeof obraId !== "string" || !obraId.trim()) {
    return "Selecione uma obra.";
  }

  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return "Faça login para atualizar seu progresso.";
  }

  try {
    await marcarObraComoVista(obraId, token);
  } catch {
    return "Não foi possível marcar a obra como vista.";
  }

  revalidatePath("/mapa");
  return null;
}

export async function desmarcarComoVistaAction(
  _mensagemAnterior: string | null,
  dados: FormData,
): Promise<string | null> {
  const obraId = dados.get("obraId");

  if (typeof obraId !== "string" || !obraId.trim()) {
    return "Selecione uma obra.";
  }

  const token =
    process.env.NODE_ENV === "development"
      ? process.env.MARVEL_DEV_ACCESS_TOKEN
      : undefined;

  if (!token) {
    return "Faça login para atualizar seu progresso.";
  }

  try {
    await desmarcarObraComoVista(obraId, token);
  } catch {
    return "Não foi possível desmarcar a obra.";
  }

  revalidatePath("/mapa");
  return null;
}