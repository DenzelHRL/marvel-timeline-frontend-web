import {api} from '@/lib/api/client';

export interface UsuarioAdmin{
    id: string;
    nome: string;
    email: string;
    ativo: boolean;
    criadoEm: string;
    autalizadoEm: string;
}

export interface FiltrosUsuariosAdmin{
    nome?: string;
    email?: string;
    pagina?: number;
    limite?: number;
}

export interface ListaUsuariosAdminResposta{
    dados: UsuarioAdmin[];
    total: number;
    pagina: number;
    limte: number;
    totalPaginas: number;
}

export interface PerfilAdmin {
  id: string;
  codigo: string;
  descricao: string;
}

export interface ListaPerfisAdminResposta {
  dados: PerfilAdmin[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
}

export interface PerfilAtribuidoResposta {
  usuarioId: string;
  perfilId: string;
  codigo: string;
}


export type AtualizarUsuarioAdminRequest =
  Partial<Pick<UsuarioAdmin, "nome" | "email">>;



export async function listarUsuariosAdmin(
    filtros: FiltrosUsuariosAdmin = {}
): Promise<ListaUsuariosAdminResposta>{
    const resposta = await api.get<ListaUsuariosAdminResposta>(
        "/admin/usuarios",        
        {params: filtros}
    );

    return resposta.data;
}

export async function alterarStatusUsuario(id: string,ativo: boolean): Promise<void> {
  await api.patch(
    `/admin/usuarios/${encodeURIComponent(id)}/status`,
    { ativo },
  );
}

export async function buscarUsuarioAdmin(id: string): Promise<UsuarioAdmin> {
  const resposta = await api.get<UsuarioAdmin>(
    `/admin/usuarios/${encodeURIComponent(id)}`,
  );

  return resposta.data;
}

export async function atualizarUsuarioAdmin(id: string, dados: AtualizarUsuarioAdminRequest): Promise<UsuarioAdmin> {
  const resposta = await api.patch<UsuarioAdmin>(
    `/admin/usuarios/${encodeURIComponent(id)}`,
    dados,
  );

  return resposta.data;
}

export async function listarPerfisAdmin(): Promise<ListaPerfisAdminResposta> {
  const resposta = await api.get<ListaPerfisAdminResposta>("/admin/perfis", {
    params: { pagina: 1, limite: 20 },
  });

  return resposta.data;
}

export async function atribuirPerfilUsuario(usuarioId: string,perfilId: string): Promise<PerfilAtribuidoResposta> {
    const resposta = await api.post<PerfilAtribuidoResposta>(
        `/admin/usuarios/${encodeURIComponent(usuarioId)}/perfis`,
        { perfilId },
    );

    return resposta.data;
}

export async function removerPerfilUsuario(usuarioId: string, perfilId: string): Promise<void> {
    await api.delete(
        `/admin/usuarios/${encodeURIComponent(usuarioId)}/perfis/${encodeURIComponent(perfilId)}`,
    );
}