"use client";
import { useState } from "react";
import PainelPersonagens from "./_components/PainelPersonagens";
import FiltrosPersonagens from "./_components/FiltrosPersonagens";

type FiltroVinculo = "todos" | "vinculado" | "sem-vinculo";

const OBRAS = [
  { slug: "os-vingadores", titulo: "Os Vingadores (2012)" },
  { slug: "vingadores-guerra-infinita", titulo: "Vingadores: Guerra Infinita" },
  { slug: "thor", titulo: "Thor (2011)" },
];

const PERSONAGENS = [
  { id: "tony-stark", nome: "Tony Stark", descricao: "Homem de Ferro", vinculo: true, obras: ["os-vingadores", "vingadores-guerra-infinita"]},
  { id: "thor", nome: "Thor", descricao: "Deus do Trovão", vinculo: false, obras: ["thor", "os-vingadores"]},
  {
    id: "steve-rogers", nome: "Steve Rogers", descricao: "Capitão América", vinculo: true, obras: ["os-vingadores"], papel: "PROTAGONISTA", descricaoParticipacao:"Steve lidera os Vingadores na defesa de Nova York.",
  }
]; // Remover depois do teste :D

export default function PaginaPersonagens() {
  const [nome, setNome]= useState("");
  const[obraSlug, setObraSlug] = useState("");
  const[vinculo, setVinculo] = useState<FiltroVinculo>("todos");
  
  function alterarObra(novoSlug: string){
    setObraSlug(novoSlug);

    if(!novoSlug) {
      setVinculo("todos");
    }
  }
  function alterarVinculo(novoVinculo: FiltroVinculo){
    if(!obraSlug) return;
    
    setVinculo(novoVinculo);
  }
  
  const termoBusca = nome.trim().toLocaleLowerCase("pt-BR");

  const personagensFiltrados = PERSONAGENS.filter((p) => {
    const correspondeAoNome= p.nome.toLocaleLowerCase("pt-BR").includes(termoBusca)
    const temVinculo= obraSlug !== "" && p.obras.includes(obraSlug);
    const correspondeAoFiltroDeObra = obraSlug === "" || temVinculo;
    const correspondeAoFiltroDeVinculo = vinculo === "todos" || (vinculo === "vinculado" && temVinculo) || (vinculo === "sem-vinculo" && !temVinculo);
    return(correspondeAoNome && correspondeAoFiltroDeObra && correspondeAoFiltroDeVinculo);
  });  
  
  return (
    <>
      <h1>Personagens e Participações</h1>
      <section>
        <FiltrosPersonagens nome={nome} obraSlug={obraSlug} obraSelecionada={obraSlug !== ""} vinculo={vinculo} obras={OBRAS} aoAlterarNome={setNome} aoAlterarObra={alterarObra} aoAlterarVinculo={alterarVinculo}/>
      </section>
      <PainelPersonagens personagens={personagensFiltrados}/>
    </>
  );
}
