"use client";
import { useState } from "react";
import PainelPersonagens from "./_components/PainelPersonagens";
import FiltrosPersonagens from "./_components/FiltrosPersonagens";
import PainelParticipacaoObra from "./_components/PainelParticipacaoObra";
import { usePersonagens } from "./_hooks/usePersonagens";
import PainelAcontecimentos from "./_components/PainelAcontecimentos";
import { useListaAcontecimentos } from "./_hooks/useListaAcontecimentos";
import { useElencoAcontecimento } from "./_hooks/useElencoAcontecimentos";
import useParticipacoes from "./_hooks/useParticipacoes";
import useCatalogoPersonagens from "./_hooks/useCatalogoPersonagens";
import { mapearParticipacoes } from "./_data/mapearParticipacoes";
import { useAuth } from "@/contexts/AuthContext";
import FormPersonagem from "./_components/FormPersonagem";
import FormParticipacao from "./_components/FormParticipacao";
import { useCriacaoEdicao } from "./_hooks/useCriacaoEdicao";
import { useVincularEditar } from "./_hooks/useVincularEditar";
import { useRemoverParticipacao } from "./_hooks/useRemoverParticipacao";
import "./_components/botoes-painel.css";
import { useCriarEditarAcontecimento } from "./_hooks/useAcontecimentoCriacaoEdicao";
import { useRemoverAcontecimento } from "./_hooks/useRemoverAcontecimento";
import FormAcontecimento from "./_components/FormAcontecimento";


type FiltroVinculo = "todos" | "vinculado" | "sem-vinculo";
type ObraSlug = (typeof OBRAS)[number]["slug"];

// Por enquanto vai ficar mockado msm 👌
const OBRAS = [
  { slug: "os-vingadores", titulo: "Os Vingadores (2012)" },
  { slug: "vingadores-guerra-infinita", titulo: "Vingadores: Guerra Infinita" },
  { slug: "thor", titulo: "Thor (2011)" },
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
  "vingadores-guerra-infinita":{
    titulo: 'Vingadores: Guerra Infinita',
    ano: 2018,
    tipo: 'FILME',
    resumo:
      'Heróis de vários lugares se unem para impedir que Thanos reúna as Joias do Infinito.',
  }
};// Remover depois do teste :D

export default function PaginaPersonagens() {
  const { account, isLoading, hasPermission } = useAuth();
  const ehAdmin = !isLoading && account?.perfis.includes("ADMIN");
  const podeCriarPersonagem = ehAdmin && hasPermission("personagens:criar");
  const podeEditarPersonagem = ehAdmin && hasPermission("personagens:editar");
  const podeEditarParticipacao = ehAdmin && hasPermission("participacoes:editar");
  const podeCriarAcontecimento = ehAdmin && hasPermission("acontecimentos:criar");
  const podeEditarAcontecimento = ehAdmin && hasPermission("acontecimentos:editar");
  

  const [nome, setNome]= useState("");
  const [pagina, setPag] = useState(1);

  const[obraSlug, setObraSlug] = useState<ObraSlug | "">("");
  const[vinculo, setVinculo] = useState<FiltroVinculo>("todos");
  const [personagemSelecionadoId, setPersonagemSelecionadoId] = useState<string | null>(null);
  
  const [acontecimentoId, setAcontecimentoId]= useState<string | null>(null);
  const [paginaElenco, setPagElenco] = useState(1);

  const [pgPart, setPgPart]= useState(1);

  const [versaoPersonagens, setVersaoPersonagens] = useState(0);
  const [versaoParticipacoes, setVersaoParticipacoes] = useState(0);

  const [pgAcontecimentos, setPgAcontecimentos] = useState(1);
  const [versaoAcontecimentos, setVersaoAcontecimentos] = useState(0);
    
  const {resultadoElenco, carregandoElenco, erroElenco} = useElencoAcontecimento(acontecimentoId, paginaElenco)
  
  const {resultadoPersonagem, carregandoPersonagem, erroPersonagem} = usePersonagens(nome, pagina, versaoPersonagens);
  
  const {resultadoAcontecimento, carregandoAcontecimento, erroAcontecimento} = useListaAcontecimentos(obraSlug, pgAcontecimentos, versaoAcontecimentos);
  
  const {resultadoParticipacao, carregandoParticipacao, erroParticipacao} = useParticipacoes(obraSlug, pgPart, versaoParticipacoes);
  
  const {personagensCatalogo, carregandoCatalogo, erroCatalogo} = useCatalogoPersonagens();
  
  const { removerParticipacao, processandoRemocaoParticipacao, erroRemocaoParticipacao } = useRemoverParticipacao();
  
  const { removerAcontecimento, processandoRemocaoAcontecimento, erroRemocaoAcontecimento } = useRemoverAcontecimento();
  
  
  function alterarObra(novoSlug: string){
    setObraSlug(novoSlug);
    setPgPart(1);
    setPersonagemSelecionadoId(null);
    setPgAcontecimentos(1);
    abrirAcontecimento(null);

    if(!novoSlug) {
      setVinculo("todos");
    }
  }
  
  function alterarVinculo(novoVinculo: FiltroVinculo){
    if(!obraSlug) return;
    setPersonagemSelecionadoId(null);
    
    setVinculo(novoVinculo);
  }

  function alterarNome(novoNome: string){
    setNome(novoNome);
    setPag(1);
  }

  function abrirAcontecimento(id: string | null){
    setAcontecimentoId(id);
    setPagElenco(1);
  }

  const personagensPainel = (resultadoPersonagem?.itens ?? []).map((p) =>({
    id: p.id,
    slug: p.slug,
    nome: p.nome,
    descricao: p.descricaoPublica,
    vinculo: obraSlug !== "",
  }));

  const acontecimentosPainel = (resultadoAcontecimento?.itens ?? []).map((a) => ({
    id: a.id,
    titulo: a.titulo,
    categoria: a.categoria,
    posicao: a.posicao,
    descricao: a.descricao,
    contemSpoiler: a.contemSpoiler
  }));

  const edicaoPersonagem = useCriacaoEdicao(() => {
    setVersaoPersonagens((v) => v+1);
  })

  const edicaoParticipacao = useVincularEditar(() =>{
    setVersaoParticipacoes((v) => v+1)
  })

  const edicaoAcontecimento = useCriarEditarAcontecimento (() =>{
    setVersaoAcontecimentos((v) => v+1)
  })

  const obraLista = resultadoParticipacao?.obra;
  const obraId = obraLista?.slug === obraSlug ? obraLista.id : undefined;

  const obraAcontecimentos = resultadoAcontecimento?.obra;
  const obraIdAcontecimento = obraAcontecimentos?.slug === obraSlug ? obraAcontecimentos?.id : undefined;

  function editarPersonagemPorId(id: string){
    const personagem = resultadoPersonagem?.itens.find((i) => i.id === id);

    if(personagem){
      edicaoPersonagem.abrirEdicao(personagem);
    }
  }

  function editarParticipacaoPorId(id: string){
    const participacao = resultadoParticipacao?.itens.find((i) => i.id === id);

    if(participacao && participacao.obraId === obraId){
      edicaoParticipacao.abrirEdicao(participacao);
    }
  }

  async function removerParticipacaoPorId(id: string) {
    const removida = await removerParticipacao(id);

    if(removida){
      setVersaoParticipacoes((v) => v+1);
    }
    return removida;
  }

  function editarAcontecimentoPorId(id: string){
    const acontecimento = resultadoAcontecimento?.itens.find((i) => i.id === id);

    if(acontecimento && acontecimento.obraId === obraIdAcontecimento){
      edicaoAcontecimento.abrirEdicao(acontecimento);
    }
  }

  async function removerAcontecimentoPorId(id: string) {
    const removida = await removerAcontecimento(id);

    if(removida){
      setVersaoAcontecimentos((v) => v+1);
      if(acontecimentoId === id) abrirAcontecimento(null);
    }
    return removida;
  }

  const partPainel = mapearParticipacoes(resultadoParticipacao?.itens ?? [], personagensCatalogo);

  function filtrarPersonagens(){
    const termoBusca = nome.trim().toLocaleLowerCase("pt-BR");
    const correspondeAoNome = personagensPainel.filter((p) => p.nome.toLocaleLowerCase("pt-BR").includes(termoBusca))
    
    const temVinculoNaObra = correspondeAoNome.map((p) =>{
      const vinculado = p.vinculo;
      
      return {...p, vinculo: vinculado}
    });
      
    const correspondeAoFiltroDeVinculo = temVinculoNaObra.filter((p) => vinculo === "todos" || (vinculo === "vinculado" && p.vinculo) || (vinculo === "sem-vinculo" && !p.vinculo))
    
    return correspondeAoFiltroDeVinculo; 
  }

  const personagensFiltrados = filtrarPersonagens()

  const personagemSelecionado = personagensPainel.find((p) => p.id === personagemSelecionadoId);
  const primeiraObraPersonagem= OBRAS.find((o) => o.slug === personagemSelecionado?.slug[0]);
  const personagemParticipa= obraSlug!== "" && personagemSelecionado?.vinculo;

  const slugExibir = personagemParticipa ? obraSlug : primeiraObraPersonagem || obraSlug;

  const obraSelecionada = slugExibir ? DADOS_DAS_OBRAS[slugExibir as keyof typeof DADOS_DAS_OBRAS] : null;

  const podeAbrirFormAcontecimento = edicaoAcontecimento.acontecimentoEmEdicao ? podeEditarAcontecimento : podeCriarAcontecimento;
  
  return (
    <>
      <h1>Personagens e Participações</h1>
      {podeCriarPersonagem && (<section className="area-criacao">
        <button type="button" className="botao-painel botao-painel--compacto" onClick={edicaoPersonagem.abrirCriacao} >Adicionar Personagem</button>
          {edicaoPersonagem.formAberto && 
          (
            <FormPersonagem key={edicaoPersonagem.personagemEmEdicao?.id ?? "novo"} aberto={edicaoPersonagem.formAberto} 
              personagem={edicaoPersonagem.personagemEmEdicao} salvar={edicaoPersonagem.salvarPersonagem} alterarAbertura={edicaoPersonagem.alterarAbertura}
            />
          )}
      </section>)}
      <section className="area-filtros">
        <FiltrosPersonagens nome={nome} obraSlug={obraSlug} obraSelecionada={obraSlug !== ""} vinculo={vinculo} obras={OBRAS} aoAlterarNome={alterarNome} aoAlterarObra={alterarObra} aoAlterarVinculo={alterarVinculo}/>
      </section>
      
      <div className="paineis-personagens">
        <div className="coluna-personagens">
          {carregandoPersonagem && <p>Carregando personagens...</p>}
          
          {erroPersonagem && <p role="alert">{erroPersonagem}</p>}
          
          {!carregandoPersonagem && !erroPersonagem && resultadoPersonagem && (
            <>
              <PainelPersonagens personagens={personagensFiltrados} 
              obraSelecionada={obraSlug !== ""} aoSelecionarPersonagem={setPersonagemSelecionadoId} 
              pagina={pagina} totalPag={resultadoPersonagem.meta.totalPag} voltarPag={() => setPag(pagina-1)} avancarPag={() => setPag(pagina + 1)}
              aoEditar={podeEditarPersonagem ? editarPersonagemPorId : undefined}/>
            </>
          )}

        </div>
        
        <div className="coluna-participacoes-acontecimentos">
          <div className="participacoes">
            <PainelParticipacaoObra obra={obraSelecionada ?? null} obraSeleciona={Boolean(slugExibir)} participacoes={partPainel} 
              carregandoParticipacoes={carregandoParticipacao || carregandoCatalogo} erroParticipacoes={erroParticipacao ?? erroCatalogo}
              pagina={pgPart} totalPag={resultadoParticipacao?.meta.totalPaginas ?? 0}
              voltarPag={() => {
                setPgPart((atual) => atual - 1);
              }}
              avancarPag={() => {
                setPgPart((atual) => atual + 1);
              }}
              aoVincular={podeEditarParticipacao && obraId ? edicaoParticipacao.abrirCriacao : undefined}
              aoEditar={podeEditarParticipacao && obraId ? editarParticipacaoPorId : undefined}
              aoRemover={podeEditarParticipacao && obraId ? removerParticipacaoPorId : undefined}
              removendo={processandoRemocaoParticipacao}
              erroRemocao={erroRemocaoParticipacao}
            />
            {podeEditarParticipacao && obraId && obraLista && edicaoParticipacao.formAberto && (
              <FormParticipacao key={edicaoParticipacao.participacaoEmEdicao?.id ?? obraId} aberto={edicaoParticipacao.formAberto}
                obraId={obraId} personagens={personagensCatalogo} participacao={edicaoParticipacao.participacaoEmEdicao}
                alterarAbertura={edicaoParticipacao.alterarAbertura} salvar={edicaoParticipacao.salvarParticipacao}
              />
            )}
            <div className="acontecimentos">
              {carregandoAcontecimento && <p>Carregando acontecimentos...</p>}
            
              {erroAcontecimento && <p role="alert">{erroAcontecimento}</p>}
              
              {!carregandoAcontecimento && !erroAcontecimento && resultadoAcontecimento && (
                <>
                  <PainelAcontecimentos acontecimentos={acontecimentosPainel} acontecimentoAbertoId={acontecimentoId} aoAbrirAcontecimento={abrirAcontecimento}
                    resultadoElenco={resultadoElenco} carregandoElenco={carregandoElenco} erroElenco={erroElenco}
                    pagina={pgAcontecimentos} totalPag={resultadoAcontecimento.meta.totalPaginas} 
                    voltarPag={() => {
                      setPgAcontecimentos((atual) => atual - 1);
                    }}
                    avancarPag={() => {
                      setPgAcontecimentos((atual) => atual + 1);
                    }}
                    aoVincular={podeCriarAcontecimento && obraIdAcontecimento ? edicaoAcontecimento.abrirCriacao : undefined}
                    aoEditar={podeEditarAcontecimento && obraIdAcontecimento ? editarAcontecimentoPorId : undefined}
                    aoRemover={podeEditarAcontecimento && obraIdAcontecimento ? removerAcontecimentoPorId : undefined}
                    removendo={processandoRemocaoAcontecimento}
                    erroRemocao={erroRemocaoAcontecimento}
                  />
                  {podeAbrirFormAcontecimento && obraIdAcontecimento && edicaoAcontecimento.formAberto && (
                    <FormAcontecimento key={edicaoAcontecimento.acontecimentoEmEdicao?.id ?? obraIdAcontecimento} aberto={edicaoAcontecimento.formAberto}
                      obraId={obraIdAcontecimento} acontecimento={edicaoAcontecimento.acontecimentoEmEdicao} alterarAbertura={edicaoAcontecimento.alterarAbertura} salvar={edicaoAcontecimento.salvarAcontecimento}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
