import { getSessionToken } from "@/lib/auth-server";
import { listarObrasConcluidas } from "@/services/progresso";
import ContaClient from "./ContaClient";


export default async function ContaPage(){
    const token = await getSessionToken();

    let obrasConcluidas: string[] | null = null;

    if(token){
        try{
            obrasConcluidas = await listarObrasConcluidas(token);
        } catch {
            obrasConcluidas = null;
        }
    }

    return <ContaClient obrasConcluidas={obrasConcluidas} />;
}