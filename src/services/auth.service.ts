import {api} from "@/lib/api/client";

//login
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

const limite_permissoes_pag = 50;

//Cadastro
export interface RegisterRequest {
    nome: string;
    email: string;
    senha: string;
}

export interface RegisterResponse {
    id: string;
    nome: string;
    email: string;
    ativo: boolean;
    criadoEm: string;
}

//Att conta
export interface UpdateAccountRequest {
    nome?: string;
    email?: string;
    
}

export const authService = {

    //Login
    async login(credentials: LoginRequest): Promise <LoginResponse>{
        const response = await api.post<LoginResponse>(
            "/auth/login",
            credentials
        );

        return response.data;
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

    //Cadastro
    async register(dados: RegisterRequest): Promise<RegisterResponse> {
        const response = await api.post<RegisterResponse>(
            "/auth/cadastro",
            dados
        );

        return response.data;
    },

    //Att conta
    async updateAccount(dados: UpdateAccountRequest): Promise<Account>{
        const response = await api.patch<Account>("/usuarios/me", dados);
        return response.data;
    }
};