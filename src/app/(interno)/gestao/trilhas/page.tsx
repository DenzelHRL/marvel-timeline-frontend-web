import { listarObrasParaEtapa } from "../../../../services/trilhas";
import GestaoTrilhas from "./GestaoTrilhas";

export default async function GestaoTrilhasPage() {
  const obras = await listarObrasParaEtapa().catch(() => null);

  return <GestaoTrilhas obras={obras} />;
}