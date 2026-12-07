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
import { useVincularPersonagemAcontecimento } from "./_hooks/useVincularPersonagemAcontecimento";
import FormVincularPersonagem from "./_components/FormVincularPersonagem";
import { editarAcontecimento } from "./_services/acontecimentos";
import { useRemoverVinculoPersonagem } from "./_hooks/useRemoverVinculoPersonagem";
import { useCatalogoObras } from "./_hooks/useCatalogoObras";
import { useIdsPersonagensVinculados } from "./_hooks/useIdsPersonagensVinculados";

type FiltroVinculo = "todos" | "vinculado" | "sem-vinculo";

// Por enquanto vai ficar mockado msm 👌
// Remover depois do teste :D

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

  const [obraSlug, setObraSlug] = useState("");

  const[vinculo, setVinculo] = useState<FiltroVinculo>("todos");
  const [personagemSelecionadoId, setPersonagemSelecionadoId] = useState<string | null>(null);
  
  const [acontecimentoId, setAcontecimentoId]= useState<string | null>(null);
  const [paginaElenco, setPagElenco] = useState(1);

  const [pgPart, setPgPart]= useState(1);

  const [versaoPersonagens, setVersaoPersonagens] = useState(0);
  const [versaoParticipacoes, setVersaoParticipacoes] = useState(0);

  const [pgAcontecimentos, setPgAcontecimentos] = useState(1);
  const [versaoAcontecimentos, setVersaoAcontecimentos] = useState(0);

  const [acontecimentoVincularId, setAcontecimentoVincularId] = useState<string | null>(null);
  const [versaoElenco, setVersaoElenco] = useState(0);

  const {resultadoElenco, carregandoElenco, erroElenco} = useElencoAcontecimento(acontecimentoId, paginaElenco, versaoElenco)
  
  const {resultadoPersonagem, carregandoPersonagem, erroPersonagem} = usePersonagens(nome, pagina, versaoPersonagens);
  
  const {resultadoAcontecimento, carregandoAcontecimento, erroAcontecimento} = useListaAcontecimentos(obraSlug, pgAcontecimentos, versaoAcontecimentos);
  
  const {resultadoParticipacao, carregandoParticipacao, erroParticipacao} = useParticipacoes(obraSlug, pgPart, versaoParticipacoes);
  
  const {personagensCatalogo, carregandoCatalogo, erroCatalogo} = useCatalogoPersonagens(versaoPersonagens);
  
  const { removerParticipacao, processandoRemocaoParticipacao, erroRemocaoParticipacao } = useRemoverParticipacao();
  
  const { removerAcontecimento, processandoRemocaoAcontecimento, erroRemocaoAcontecimento } = useRemoverAcontecimento();

  const {removerVinculoPersonagem, processandoRemocaoVinculo, erroRemocaoVinculoPersonagem} = useRemoverVinculoPersonagem();

  const { obras, carregandoObras, erroObras } = useCatalogoObras();

  const { idsVinculados, erroVinculos } = useIdsPersonagensVinculados(obraSlug, versaoParticipacoes);

  
  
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

  const vinculosDisponiveis = idsVinculados !== null;

  const personagensPainel = (resultadoPersonagem?.itens ?? []).map((p) =>({
    id: p.id,
    slug: p.slug,
    nome: p.nome,
    descricao: p.descricaoPublica,
    vinculo: idsVinculados?.has(p.id) ?? false,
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

  const vinculoAcontecimento  = useVincularPersonagemAcontecimento(() => {
    setVersaoElenco((v) => v+1);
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

  function abrirVinculoPersonagem(acontecimentoId: string){
    setAcontecimentoVincularId(acontecimentoId);
    vinculoAcontecimento.abrirCriacao()
  }

  async function removerPersonagemAcontecimento(acontecimentoId: string, personagemId: string): Promise<boolean> {
    const removido = await removerVinculoPersonagem(acontecimentoId, personagemId);

    if (removido) {
      setVersaoElenco((v) => v + 1);
    }

    return removido;
  }

  const partPainel = mapearParticipacoes(resultadoParticipacao?.itens ?? [], personagensCatalogo);

  function filtrarPersonagens(){
    const termoBusca = nome.trim().toLocaleLowerCase("pt-BR");
    const correspondeAoNome = personagensPainel.filter((p) => p.nome.toLocaleLowerCase("pt-BR").includes(termoBusca))
    
    if (vinculo === "todos" || !vinculosDisponiveis) {
      return correspondeAoNome;
    }

    return correspondeAoNome.filter((personagem) =>
      vinculo === "vinculado" ? personagem.vinculo : !personagem.vinculo,
    ); 
  }

  const personagensFiltrados = filtrarPersonagens()

  const obraDoCatalogo = obras.find((obra) => obra.slug === obraSlug);

  const obraSelecionada = obraDoCatalogo ? { titulo: obraDoCatalogo.titulo, ano: obraDoCatalogo.anoLancamento, tipo: obraDoCatalogo.tipo === "FILME" ? "Filme" : "Temporada", resumo: obraDoCatalogo.resumoSemSpoiler} : null;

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
        <FiltrosPersonagens nome={nome} obraSlug={obraSlug} obraSelecionada={vinculosDisponiveis} vinculo={vinculo} obras={obras} aoAlterarNome={alterarNome} aoAlterarObra={alterarObra} aoAlterarVinculo={alterarVinculo}/>
        {carregandoObras && <p>Carregando obras…</p>}
        {erroObras && <p role="alert">{erroObras}</p>}
        {erroVinculos && <p role="alert">{erroVinculos}</p>}
      </section>
      
      <div className="paineis-personagens">
        <div className="coluna-personagens">
          {carregandoPersonagem && <p>Carregando personagens...</p>}
          
          {erroPersonagem && <p role="alert">{erroPersonagem}</p>}
          
          {!carregandoPersonagem && !erroPersonagem && resultadoPersonagem && (
            <>
              <PainelPersonagens personagens={personagensFiltrados} 
              obraSelecionada={vinculosDisponiveis} aoSelecionarPersonagem={setPersonagemSelecionadoId} 
              pagina={pagina} totalPag={resultadoPersonagem.meta.totalPag} voltarPag={() => setPag(pagina-1)} avancarPag={() => setPag(pagina + 1)}
              aoEditar={podeEditarPersonagem ? editarPersonagemPorId : undefined}/>
            </>
          )}

        </div>
        
        <div className="coluna-participacoes-acontecimentos">
          <div className="participacoes">
            <PainelParticipacaoObra obra={obraSelecionada} obraSeleciona={Boolean(obraSlug)} participacoes={partPainel} 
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
                    aoVincularPersonagem={
                      podeEditarAcontecimento && obraIdAcontecimento ? abrirVinculoPersonagem : undefined
                    }
                    aoRemoverPersonagem={
                      podeEditarAcontecimento ? removerPersonagemAcontecimento : undefined
                    }
                    removendoVinculo={processandoRemocaoVinculo} 
                    erroRemocaoVinculo={erroRemocaoVinculoPersonagem}
                  />
                  {podeAbrirFormAcontecimento && obraIdAcontecimento && edicaoAcontecimento.formAberto && (
                    <FormAcontecimento key={edicaoAcontecimento.acontecimentoEmEdicao?.id ?? obraIdAcontecimento} aberto={edicaoAcontecimento.formAberto}
                      obraId={obraIdAcontecimento} acontecimento={edicaoAcontecimento.acontecimentoEmEdicao} alterarAbertura={edicaoAcontecimento.alterarAbertura} salvar={edicaoAcontecimento.salvarAcontecimento}
                    />
                  )}
                  {podeEditarAcontecimento && vinculoAcontecimento.formAberto && acontecimentoVincularId && (
                    <FormVincularPersonagem key={acontecimentoVincularId} aberto={vinculoAcontecimento.formAberto}
                      personagens={personagensCatalogo} alterarAbertura={vinculoAcontecimento.alterarAbertura} 
                      salvar={(personagemId) => vinculoAcontecimento.salvarVinculoAcontecimento({
                        acontecimentoId: acontecimentoVincularId, personagemId,
                      })}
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
