import { isAxiosError, isCancel } from "axios";

type RespostaErro = {
  message?: string | string[];
};

export function relancarErroApi(erro: unknown): never {
  if (isCancel(erro)) throw erro;

  if (!isAxiosError<RespostaErro>(erro)) {
    throw erro instanceof Error ? erro : new Error("Não foi possível concluir a operação");
  }

  const status = erro.response?.status;
  const detalhe = erro.response?.data?.message;
  const mensagemApi = Array.isArray(detalhe) ? detalhe.join(" ") : detalhe;

  switch(status){
    case undefined:
      throw new Error("Não foi possível conectar à API. Tente novamente");
    case 400:
      throw new Error(mensagemApi  || "Confira os dados informados");
    case 401:
      throw new Error("Sua sessão expirou. Entre novamente");
    case 403:
      throw new Error("Você não tem permissão para realizar esta ação");
    case 404:
      throw new Error(mensagemApi || "O registro não foi encontrado.");
    case 409:
      throw new Error(mensagemApi || "Estes dados estão em conflito com um item cadastrado no sistema");
    default:
      throw new Error("Não foi possível concluir a operação. Tente novamente.");
  }
}