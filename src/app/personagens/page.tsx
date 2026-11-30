"use client";
import { useState } from "react";
import PainelPersonagens from "./_components/PainelPersonagens";
import FiltrosPersonagens from "./_components/FiltrosPersonagens";
import PainelParticipacaoObra from "./_components/PainelParticipacaoObra";

type FiltroVinculo = "todos" | "vinculado" | "sem-vinculo";
type ObraSlug = (typeof OBRAS)[number]["slug"];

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
]; 
const DADOS_DAS_OBRAS = {
  "os-vingadores": {
    titulo: "Os Vingadores",
    ano: 2012,
    tipo: "Filme",
    resumo:
      "Os heróis se unem pela primeira vez para enfrentar a invasão Chitauri em Nova York.",
    personagensPrincipais: [
      { id: "tony-stark", nome: "Tony Stark" },
      { id: "steve-rogers", nome: "Steve Rogers" },
      { id: "natasha-romanoff", nome: "Natasha Romanoff" },
      { id: "thor", nome: "Thor" },
    ],
    acontecimentos: [
      { id: "formacao", titulo: "Formação dos Vingadores" },
      { id: "batalha", titulo: "Batalha de Nova York" },
    ],
  },
  "thor": {
    titulo: "Thor",
    ano: 2011,
    tipo: "Filme",
    resumo:
      "Thor é afastado de Asgard e enviado à Terra, onde precisa aprender a agir sem seus poderes.",
    personagensPrincipais: [
      { id: "thor", nome: "Thor" },
    ],
    acontecimentos: [
      { id: "exilio", titulo: "Thor é enviado à Terra" },
    ],
  },
};// Remover depois do teste :D

export default function PaginaPersonagens() {
  const [nome, setNome]= useState("");
  const[obraSlug, setObraSlug] = useState<ObraSlug | "">("");
  const[vinculo, setVinculo] = useState<FiltroVinculo>("todos");
  const [personagemSelecionadoId, setPersonagemSelecionadoId] = useState<string | null>(null);
  
  function alterarObra(novoSlug: string){
    setObraSlug(novoSlug);
    setPersonagemSelecionadoId(null);

    if(!novoSlug) {
      setVinculo("todos");
    }
  }
  function alterarVinculo(novoVinculo: FiltroVinculo){
    if(!obraSlug) return;
    setPersonagemSelecionadoId(null);
    
    setVinculo(novoVinculo);
  }

  function filtrarPersonagens(){
    const termoBusca = nome.trim().toLocaleLowerCase("pt-BR");
    const correspondeAoNome = PERSONAGENS.filter((p) => p.nome.toLocaleLowerCase("pt-BR").includes(termoBusca))
    
    const temVinculoNaObra = correspondeAoNome.map((p) =>{
      const vinculado = obraSlug !== "" && p.obras.includes(obraSlug);
      
      return {...p, vinculo: vinculado}
    });
      
    const correspondeAoFiltroDeVinculo = temVinculoNaObra.filter((p) => vinculo === "todos" || (vinculo === "vinculado" && p.vinculo) || (vinculo === "sem-vinculo" && !p.vinculo))
    
    return correspondeAoFiltroDeVinculo; 
  }

  const personagensFiltrados = filtrarPersonagens()

  const personagemSelecionado = PERSONAGENS.find((p) => p.id === personagemSelecionadoId);
  const primeiraObraPersonagem= personagemSelecionado?.obras[0];
  const personagemParticipa= obraSlug!== "" && personagemSelecionado?.obras.includes(obraSlug);

  const slugExibir = personagemParticipa ? obraSlug : primeiraObraPersonagem || obraSlug;

  const obraSelecionada = slugExibir ? DADOS_DAS_OBRAS[slugExibir as keyof typeof DADOS_DAS_OBRAS] : null;
  
  return (
    <>
      <h1>Personagens e Participações</h1>
      <section>
        <FiltrosPersonagens nome={nome} obraSlug={obraSlug} obraSelecionada={obraSlug !== ""} vinculo={vinculo} obras={OBRAS} aoAlterarNome={setNome} aoAlterarObra={alterarObra} aoAlterarVinculo={alterarVinculo}/>
      </section>
      <div>
        <PainelPersonagens personagens={personagensFiltrados} obraSelecionada={obraSlug !== ""} aoSelecionarPersonagem={setPersonagemSelecionadoId}/>
        <PainelParticipacaoObra obra={obraSelecionada ?? null} obraSeleciona={Boolean(slugExibir)}/>
      </div>
    </>
  );
}
