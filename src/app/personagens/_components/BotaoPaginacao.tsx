type PaginacaoProps = {
    pagina: number;
    totalPag: number;
    voltarPag: () => void;
    avancarPag: () => void;
}

function BotaoPaginacao({pagina, totalPag, voltarPag, avancarPag}: PaginacaoProps){
    if(totalPag <= 1){
        return null;
    }
    return(
        <nav className="paginacao-personagens" aria-label="Paginação de personagens">
            <button type="button" className="botao-pagina" disabled={pagina <= 1} onClick={voltarPag}>Anterior</button>
            <span className="pagina-atual">Página {pagina} de {totalPag}</span>
            <button type="button" className="botao-pagina" disabled={pagina >= totalPag} onClick={avancarPag}>Próxima</button>
        </nav>
    );
}

export default BotaoPaginacao;