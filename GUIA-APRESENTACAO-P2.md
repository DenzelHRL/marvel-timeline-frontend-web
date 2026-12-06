# Guia de apresentação da P2 — Marvel Timeline

O vídeo principal é **individual e deve durar de 10 a 20 minutos**. Explique o que você desenvolveu no frontend em Next.js e mostre como sua parte usa a API criada na P1. Os roteiros abaixo duram cerca de **12 minutos cada**. Use as falas como ponto de partida e ajuste os exemplos ao que estiver funcionando na versão que você vai gravar.

| Seção | O que o vídeo acompanha |
| --- | --- |
| [Personagens, participações e acontecimentos](#personagens-participações-e-acontecimentos) | Uma busca por personagem e sua relação com uma obra |
| [Catálogo, obras e séries](#catálogo-obras-e-séries) | Do filtro do catálogo à gestão de uma obra |
| [Login, conta e acesso](#login-conta-e-acesso) | Do acesso sem sessão à edição de conta e ao logout |
| [Comentários e moderação](#comentários-e-moderação) | Da publicação de um comentário às ações do autor e do moderador |
| [Trilhas, mapa e progresso](#trilhas-mapa-e-progresso) | Exemplo de uma apresentação do grupo, do mapa ao arquivamento de uma trilha |

### Antes de gravar

1. Ensaie com a versão que vai mostrar. Deixe o navegador na primeira tela e abra no VS Code os arquivos que pretende destacar. Separe os dados e as contas de teste para evitar digitar informações pessoais no vídeo.
2. Separe os **componentes grande, médio e pequeno** que você desenvolveu. Para cada um, prepare uma frase sobre a responsabilidade, os dados ou funções que ele recebe e o que muda na tela. O enunciado exclui os componentes gerados pelo shadcn dessa contagem.
3. Ao mostrar uma ação que grava dados, volte à lista ou recarregue para conferir o resultado. Use registros de teste nas ações de edição, moderação e arquivamento.
4. Confira a duração depois de editar. Se o vídeo ficou abaixo de 10 minutos, acrescente um caso relevante, como um filtro sem resultados, uma validação ou uma diferença de permissão. Para o ponto extra de deploy, a explicação vai em um vídeo próprio de até 15 minutos.

## Personagens, participações e acontecimentos

### 0:00–1:00 · Abertura e contexto

**Na tela** Abra **Personagens e Participações** em `/personagens`.

> “Olá, professor. Eu sou [seu nome]. O Marvel Timeline é um guia para explorar os filmes e séries da Marvel e entender como as histórias se conectam. O grupo fez o frontend em Next.js usando a API que desenvolvemos na P1. Minha parte foi a tela de personagens, participações e acontecimentos. Vou começar procurando um personagem e, a partir dele, mostrar o que muda quando escolho uma obra.”

### 1:00–6:30 · Busque um personagem e relacione com a obra

1. Pesquise **Thanos**. Mostre o resultado e abra o personagem. Limpe a busca para mostrar a paginação quando houver mais de uma página.
2. **Gancho para a obra.** “A busca me trouxe o Thanos. Agora vou selecionar Guerra Infinita para mostrar o papel dele nessa história.”
3. Selecione **Vingadores: Guerra Infinita**. Mostre **Participações na obra** e a função de antagonista do Thanos. Use também o filtro de vínculo, se ele estiver funcionando no seu ensaio.
4. **Gancho para os acontecimentos.** “Essa lista mostra quem participa do filme. A seção de acontecimentos vai um passo além e organiza o que aconteceu naquela obra.”
5. Abra um acontecimento da obra com elenco já conferido. Mostre quais personagens aparecem nele. Se a lista estiver vazia, mostre a mensagem e escolha uma obra com registros no seu ambiente.

### 6:30–10:45 · Mostre o código da interação

> “Quando eu escolhi a obra, a tela passou a buscar as participações e os acontecimentos dela. Vou mostrar onde essa seleção vira uma consulta e como o resultado chega aos painéis.”

- Na [página de personagens](src/app/personagens/page.tsx), aponte `obraSlug` e a chamada de `useParticipacoes`. Abra o [serviço de participações](src/app/personagens/_services/participacoes.ts) e mostre como o slug entra na rota da API.
- **Grande —** [PainelPersonagens](src/app/personagens/_components/PainelPersonagens.tsx). Mostre como recebe a lista de personagens e permite abrir o detalhe de um deles.
- **Médio —** [FiltrosPersonagens](src/app/personagens/_components/FiltrosPersonagens.tsx). Aponte os campos e as funções que comunicam a escolha à página.
- **Pequeno —** [BotaoPaginacao](src/app/personagens/_components/BotaoPaginacao.tsx). Mostre como a página atual e o total desabilitam **Anterior** e **Próximo** nos limites.

### 10:45–12:00 · Volte à tela e feche

Volte à obra escolhida. Aponte o personagem, a participação e o acontecimento que você demonstrou.

> “Da minha parte, é isso. Mostrei como a pessoa sai de uma busca por nome, encontra o papel do personagem em um filme e pode ver com quem ele aparece em um acontecimento daquela história.”

## Catálogo, obras e séries

### 0:00–1:00 · Abertura e contexto

**Na tela** Abra o catálogo em `/obras` com uma conta de teste.

> “Olá, professor. Eu sou [seu nome]. O Marvel Timeline reúne obras da Marvel para que a pessoa encontre filmes e séries, consulte os detalhes de cada um e possa acompanhar as trilhas. Na P2 a gente construiu o frontend em Next.js usando os dados da API da P1. Eu fiquei com o catálogo, o detalhe e as telas de gestão de obras e séries. Vou começar procurando um filme no catálogo e, depois, mostro como a gestão controla os registros disponíveis ali.”

### 1:00–7:00 · Do cartão no catálogo à gestão

1. Selecione **Filme** e digite **2011**. Abra **Ver detalhes** no cartão de **Thor**. No detalhe, mostre os dados da obra e o resumo. Se usar **Revelar spoiler**, mostre o que aparece antes e depois do clique. Volte ao catálogo, limpe os filtros e mostre a lista ou uma página seguinte.
2. **Gancho para a gestão.** “Até aqui eu mostrei o que a pessoa encontra no catálogo. Agora vou abrir a gestão para mostrar como esse registro é preparado antes de aparecer para ela.”
3. Com a conta de teste que tenha permissão, abra `/gestao/obras`. Use uma obra de demonstração para criar ou editar pelo formulário. Mostre o estado na tabela antes e depois de salvar. Se for demonstrar a publicação, confirme a ação e procure a obra no catálogo. Ao terminar, arquive o registro de teste se ele tiver sido publicado só para o vídeo.
4. Se quiser incluir séries no percurso, abra `/gestao/series` e mostre a gestão dos registros e como selecionar uma série ao cadastrar uma temporada na gestão de obras.

### 7:00–10:45 · Mostre o código da gestão

> “Quando eu salvei a obra, a gestão atualizou a tabela. Vou mostrar como o formulário entrega os dados, como a página chama o serviço e como a tabela exibe o resultado.”

- Na [tela de gestão de obras](src/app/(interno)/gestao/obras/page.tsx), mostre `salvarObra` e a chamada ao [serviço de obras](src/services/obras.ts).
- **Grande —** [DataTable](src/components/DataTable.tsx). Aponte as colunas, linhas e paginação passadas pela gestão. Mostre que a moderação também usa a tabela com colunas próprias, se quiser dar um exemplo de reutilização.
- **Médio —** [FormModalObra](src/components/FormModalObra.tsx). Mostre como os campos são preenchidos na edição e o que é enviado ao salvar.
- **Pequeno —** [ConfirmDialog](src/components/ConfirmDialog.tsx). Aponte o texto e as funções de confirmar e cancelar. Volte ao momento da publicação ou do arquivamento para ligar o código à ação.

### 10:45–12:00 · Fechamento

Volte ao catálogo e mostre o resultado da ação de teste que você escolheu.

> “Da minha parte, é isso. No catálogo, a pessoa consegue encontrar uma obra e abrir os detalhes. Na gestão, quem tem permissão consegue preparar esse registro e controlar quando ele aparece para os usuários.”

## Login, conta e acesso

### 0:00–1:00 · Abertura e contexto

**Na tela** Comece em uma janela anônima, sem sessão, e deixe `/mapa` pronto para abrir.

> “Olá, professor. Eu sou [seu nome]. No Marvel Timeline, cada pessoa pode ter sua própria conta para comentar e acompanhar o que já assistiu. A P2 usa Next.js para consumir a API da P1. Eu cuidei do login, do cadastro, da sessão e da tela de conta. Vou começar tentando entrar numa página que precisa de autenticação.”

### 1:00–6:45 · Cadastre, entre, edite e saia

1. Abra `/mapa` e mostre o redirecionamento ao login. Para criar um leitor, acesse `/cadastro` diretamente. Use uma conta de teste e mostre a confirmação de cadastro.
2. **Gancho para a sessão.** “A conta já existe. Agora eu vou entrar com ela para mostrar o que fica disponível depois do login.”
3. Mostre a mensagem de credenciais inválidas com uma tentativa de teste. Faça o login corretamente e vá a `/conta`. Edite o nome, salve e recarregue para confirmar que o novo nome ficou registrado. Se houver progresso no mapa com essa conta, aponte a seção **Obras Concluídas**.
4. **Gancho para o acesso.** “A aplicação já reconhece esta conta. Vou sair e tentar abrir o mesmo mapa de novo para confirmar que a tela volta a pedir login.”
5. Clique em **Sair** e abra `/mapa` novamente. Mostre o retorno ao login.

### 6:45–10:45 · Mostre por onde passa a sessão

> “Eu fiz o login uma vez e a conta continuou aparecendo ao recarregar. Vou mostrar como o formulário, o contexto e o layout trabalham juntos para isso.”

- Abra [LoginForm](src/components/auth/LoginForm.tsx) nas chamadas de login e no tratamento do erro **401**. Em [AuthContext](src/contexts/AuthContext.tsx), mostre onde o login recebe o token e carrega os dados da conta. Se mostrar [o cliente Axios](src/lib/api/client.ts), aponte a inclusão do token na requisição sem abrir seu valor.
- **Grande —** [ContaClient](src/app/(interno)/conta/ContaClient.tsx). Mostre os dados de perfil, a verificação da permissão de edição e o formulário de salvar.
- **Médio —** [ProtectedLayout](src/components/layout/ProtectedLayout.tsx). Aponte o estado de verificação da sessão, o redirecionamento e a ação de sair que acabou de demonstrar.
- **Pequeno.** Escolha um componente próprio que esteja na versão que você pode apresentar. O [DoomsdayLogo](https://github.com/DenzelHRL/marvel-timeline-frontend-web/blob/feat/painel-gestao-usuarios/src/components/auth/DoomsdayLogo.tsx) está na branch `feat/painel-gestao-usuarios`, que também contém a tela de gestão de usuários. Se usar esses exemplos, grave-os na versão dessa branch e identifique a versão ao professor. O fluxo acima usa a versão da entrega.

### 10:45–12:00 · Fechamento

Mostre a tela de login depois de sair. Se o catálogo estiver aberto em outra aba sem a sessão, atualize para ver a proteção em ação.

> “Da minha parte, é isso. Mostrei o caminho do cadastro até a edição da conta, e como o aplicativo volta a pedir login quando a sessão termina. Essa mesma sessão identifica quem está comentando e de quem é o progresso exibido no mapa.”

## Comentários e moderação

### 0:00–1:00 · Abertura e contexto

**Na tela** Comece pelo catálogo ou pelo mural de comentários de **Thor** em `/obras/thor/comentarios`.

> “Olá, professor. Eu sou [seu nome]. O Marvel Timeline ajuda a pessoa a explorar as obras da Marvel e acompanhar as trilhas. No frontend da P2, que usa a API da P1, eu fiquei com a parte de comentários e moderação. Vou abrir os comentários de um filme e mostrar o que dá para fazer como autor e como moderador.”

### 1:00–7:00 · Publique, edite e mostre o efeito da moderação

1. Como leitor, escreva um comentário de teste. Se marcar **spoiler**, use um texto fictício e mostre o selo e a ação de revelar conteúdo. Envie e recarregue para confirmar que o comentário continua no mural.
2. **Gancho para a conta.** “O comentário já está na obra. Vou abrir Meus Comentários para mostrar como encontro o que escrevi e consigo editar o mesmo texto a partir da conta.”
3. Abra `/conta/comentarios`, edite o comentário e volte ao mural para conferir o resultado. Mostre os botões do próprio comentário e, se houver outro autor na lista, compare as ações disponíveis.
4. **Gancho para a moderação.** “Como autor, eu posso editar o que eu escrevi. Para mostrar a moderação, vou trocar para uma conta com essa permissão e abrir a fila de comentários.”
5. Use uma segunda janela com a conta autorizada. Em `/gestao/comentarios`, oculte o comentário de teste, confira o resultado no mural do leitor e publique novamente para mostrar a mudança. Se for demonstrar exclusão, volte à conta do autor e remova o comentário de teste no final.

### 7:00–10:45 · Ligue a publicação ao código

> “Quando eu cliquei em Enviar, o comentário ficou vinculado a esta obra. Vou mostrar como o formulário entrega o texto ao painel e como o painel atualiza a lista quando a API confirma.”

- **Grande —** [PainelComentarios](src/components/comentarios/PainelComentarios.tsx). Aponte `comentar`, que chama o [serviço de comentários](src/services/comentarios.ts) com o ID da obra, e mostre como o painel decide quais ações aparecem para o autor.
- **Médio —** [FormComentario](src/components/comentarios/FormComentario.tsx). Mostre a validação de 3 a 1000 caracteres e a função de envio que recebe do painel.
- **Pequeno —** [SeloSpoiler](src/components/comentarios/SeloSpoiler.tsx). Mostre onde ele é usado no [ComentarioItem](src/components/comentarios/ComentarioItem.tsx). O selo identifica o spoiler. A abertura do texto acontece depois do clique.
- Se mostrou a moderação, aponte o ajuste de status na [página de moderação](src/app/(interno)/gestao/comentarios/page.tsx) e o resultado que viu no mural.

### 10:45–12:00 · Fechamento

Termine no mural. Aponte o estado final do comentário que usou no vídeo.

> “Da minha parte, é isso. Mostrei como a pessoa comenta sobre uma obra e consegue reencontrar e editar o que publicou. Também mostrei como o moderador controla a visibilidade daquele comentário e como a mudança aparece no mural.”

## Trilhas, mapa e progresso

Esta seção registra a sequência usada como referência para os outros roteiros.

### 0:00–1:00 · Abertura e contexto

**Na tela** Abra o Mapa do Multiverso com a trilha longa.

> “Olá, professor. Eu sou [seu nome]. O Marvel Timeline organiza as obras da Marvel para a pessoa poder navegar pela sequência e acompanhar o que já assistiu. Na P2 usamos Next.js para consumir a API que fizemos na P1. Eu fiquei com o mapa, o progresso e a gestão de trilhas. Vou começar por uma trilha pronta e depois mostrar como uma nova sequência chega ao mapa.”

### 1:00–8:45 · Apresente o mapa e percorra o ciclo de uma trilha

1. Avance uma página na trilha longa. Escolha a trilha curta e abra um cartaz. Marque uma obra pendente, recarregue para confirmar o progresso e desmarque. Use **Ver obra** para ligar a etapa ao detalhe do catálogo.
2. **Gancho para a gestão.** “Até aqui a gente navegou numa trilha pronta. Agora vou mostrar de onde vem essa ordem e como posso montar uma nova sequência.”
3. Com a conta que tem permissão, abra **Gerenciar trilhas**, crie um rascunho com nome, slug único e descrição. Se quiser mostrar a validação, tente publicar o rascunho vazio. Depois adicione obras publicadas em posições diferentes. Publique e clique em **Abrir trilha no mapa**.
4. Volte à gestão e mova uma das etapas. Abra o mapa para verificar a nova ordem. **Gancho para o código.** “A mudança já apareceu no mapa. Vou mostrar o trecho que calculou a nova posição quando eu cliquei para mover.”

### 8:45–11:00 · Mostre os componentes e a troca de posição

- **Grande —** [MapaMultiverso](src/components/mapa/MapaMultiverso.tsx). Mostre o ID da etapa selecionada e o que muda quando a pessoa clica no cartaz.
- **Médio —** [PainelDetalheEtapa](src/components/mapa/PainelDetalheEtapa.tsx). Aponte os dados da ficha, o link para a obra e as ações de marcar ou desmarcar.
- **Pequeno —** [MarcadorObra](src/components/mapa/MarcadorObra.tsx). Mostre as props para título, imagem e clique.
- Abra `moverEtapaAction` em [actions.ts](src/app/(interno)/gestao/trilhas/actions.ts). Aponte o bloco `try` e ligue-o à ação vista no mapa. “Aqui a ação acha a posição atual, calcula o destino, valida os limites e troca as duas etapas. Depois chama o serviço para salvar a ordem na API.”

### 11:00–12:30 · Arquive e feche no mapa

> “Pra fechar, vou voltar à gestão e arquivar a trilha que criei aqui. Aí dá para ver o efeito do outro lado, no mapa.”

Abra **Editar trilhas publicadas**, arquive a trilha de exemplo e confirme. Volte ao mapa, abra o seletor e mostre que ela saiu da lista publicada.

> “Da minha parte, é isso. Mostrei como a pessoa navega numa trilha e acompanha o que já viu, e como a gestão monta, reorganiza e retira uma sequência da lista publicada.”
