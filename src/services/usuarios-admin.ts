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