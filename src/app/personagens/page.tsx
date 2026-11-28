import PainelPersonagens from "./_components/PainelPersonagens";

const PERSONAGENS = [
  { id: "tony-stark", nome: "Tony Stark", descricao: "Homem de Ferro", vinculo: true },
  { id: "thor", nome: "Thor", descricao: "Deus do Trovão", vinculo: false },
  {
    id: "steve-rogers", nome: "Steve Rogers", descricao: "Capitão América", vinculo: true, papel: "PROTAGONISTA", descricaoParticipacao:"Steve lidera os Vingadores na defesa de Nova York.",
  }
]; // Remover depois do teste :D

export default function PaginaPersonagens() {
  return (
    <>
      <h1>Personagens e Participações</h1>
      <PainelPersonagens personagens={PERSONAGENS}/>
    </>
  );
}
