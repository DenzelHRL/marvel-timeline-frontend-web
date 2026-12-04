import {api} from "@/lib/api/client";

export interface LoginRequest {
    email: string;
    senha: string;
}

export interface LoginResponse {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
}

export interface Account {
    id: string;
    nome: string;
    email: string;
    ativo: boolean;
    perfis: string[];
}

interface Permission {
    id: string;
    codigo: string;
    descricao: string;
}

interface PermissionPage {
    dados: Permission[];
    meta:{
        pagina: number;
        limite: number;
        total: number;
        totalPaginas: number;
    };
}

export interface RegisterRequest{
    nome: string;
    email: string;
    senha: string;
}

const limite_permissoes_pag = 50;

export const authService = {
    async login(credentials: LoginRequest): Promise <LoginResponse>{
        const response = await api.post<LoginResponse>(
            "/auth/login",
            credentials
        );

        return response.data;
    },

    async register(data: RegisterRequest): Promise<void>{
        await api.post("/auth/cadastro", data);
    },

    async getAccount(): Promise<Account> {
       const response = await api.get<Account>("/usuarios/me");
       
       return response.data;
    },

    async getPermissions(): Promise<string[]>{
        const permissionCodes: string[] = [];
        let pagina = 1;
        let totalPaginas = 1;

        while(pagina <= totalPaginas){
            const response = await api.get<PermissionPage>(
                "/usuarios/me/permissoes",
                {
                    params:{
                        pagina,
                        limite: limite_permissoes_pag
                    }
                }
            );

            permissionCodes.push(
                ...response.data.dados.map((permission) => permission.codigo),
            );

            totalPaginas = response.data.meta.totalPaginas;
            pagina += 1;
        }

        return permissionCodes;
    },
};