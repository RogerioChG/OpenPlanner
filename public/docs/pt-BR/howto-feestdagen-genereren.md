# Gerar feriados e as férias da construção

Objetivo: ter os feriados de um país, e possivelmente as férias da construção, preenchidos em um calendário, e acrescentar, onde necessário, um dia ou período de folga próprio.

## Quando você precisa disso

Sem feriados, o aplicativo simplesmente planeja trabalho no Natal ou no Tiradentes. Um novo projeto já recebe os feriados nacionais do Brasil, desde que *Modo construção* esteja ativado. Você gera novamente se precisar de outro país ou região, se quiser incluir as férias da construção, ou se o seu projeto cair fora dos anos para os quais os feriados foram criados. Esses anos importam: para o aplicativo, um dia fora deles é simplesmente um dia útil. Como o aplicativo leva um feriado em conta nos cálculos, você encontra em [Janelas do calendário](docs://ref-kalenders).

As **férias da construção** (*bouwvak*) são o recesso coletivo da indústria da construção holandesa, três semanas no verão. Você só as obtém para um calendário cujos feriados foram gerados para os Países Baixos, por exemplo em um arquivo do Open Planner Studio. No aplicativo, elas vêm desativadas por padrão.

## Passos

### Gerar feriados

1. Escolha *Planejamento › Calendário › Calendário* e selecione à esquerda o calendário em que os feriados devem entrar.
2. Clique em *Gerar feriados…*. Abaixo do botão abre um bloco com as opções.
3. Escolha o *País*: Brasil (no topo), Alemanha, Bélgica, França, Reino Unido, Áustria, Suíça, Estados Unidos, Canadá, Bolívia, Espanha, Itália, Polônia, Portugal, Tchéquia, Suécia, Dinamarca, Noruega, Finlândia, ou *Sem feriados*. Os Países Baixos só aparecem na lista para um calendário cujos feriados foram gerados antes para os Países Baixos. Para alguns países aparece também uma lista *Região*, por exemplo um estado federado na Alemanha. *Nacional* deixa apenas os feriados que valem em todo o país.
4. Para os Países Baixos, escolha *Férias da construção*: *Nenhuma* (padrão), *Norte*, *Centro* ou *Sul*. As férias da construção aparecem como um período na lista, por exemplo *Bouwvak (Noord)*, três semanas de segunda a sexta-feira. Você só vê essa escolha se *Modo construção* estiver ativado.
5. Abaixo das opções há um resumo, como *21 feriados, 2026–2028*. Clique nele para ver as datas.
6. Clique em *Gerar*. A lista *Feriados* agora está preenchida.
7. Clique em *Aplicar*. O planejamento é recalculado imediatamente.

Para o Brasil, o aplicativo coloca na lista, a cada ano, os feriados nacionais previstos em lei: Confraternização Universal (1 de janeiro), Paixão de Cristo (Sexta-feira Santa), Tiradentes (21 de abril), Dia Mundial do Trabalho (1 de maio), Independência do Brasil (7 de setembro), Nossa Senhora Aparecida (12 de outubro), Finados (2 de novembro), Proclamação da República (15 de novembro), Dia Nacional de Zumbi e da Consciência Negra (20 de novembro, a partir de 2024) e Natal (25 de dezembro). Dias de folga opcionais, como Carnaval, Quarta-feira de Cinzas e Corpus Christi, não estão incluídos, nem os feriados estaduais e municipais. Acrescente-os você mesmo como dia de folga se o seu projeto tirar folga nesses dias.

Para os Países Baixos, o aplicativo coloca na lista, a cada ano, Nieuwjaar (Ano-Novo), Goede Vrijdag (Sexta-feira Santa), Pasen (Páscoa, dois dias), Koningsdag (Dia do Rei), Hemelvaart (Ascensão), Pinksteren (Pentecostes, dois dias) e Kerst (Natal, 25 e 26 de dezembro). Se o Dia do Rei cair em um domingo, ele é em 26 de abril. O Bevrijdingsdag (Dia da Libertação) só entra na lista em anos de lustro, como 2025 e 2030.

Para os Estados Unidos, o aplicativo coloca na lista, a cada ano, os 11 feriados federais: Ano-Novo, Dia de Martin Luther King Jr., Aniversário de Washington (Dia dos Presidentes), Memorial Day, Juneteenth (a partir de 2021), Dia da Independência, Dia do Trabalho, Dia de Colombo, Dia dos Veteranos, Ação de Graças e Natal. Se uma data fixa cair em um sábado, a folga é na sexta-feira anterior; em um domingo, é na segunda-feira seguinte. Assim, em 2026 o Dia da Independência cai na sexta-feira, 3 de julho. Esta é a regra para os servidores federais. Empresas privadas não são obrigadas a segui-la, e nem toda empresa concede os 11 dias de folga; Dia de Colombo e Dia dos Veteranos, em especial, costumam ser trabalhados. Confira a lista com seu cliente ou com o acordo coletivo e remova os dias em que o seu projeto trabalha. Feriados estaduais e o Dia da Posse Presidencial (apenas na área de Washington DC) não estão incluídos; acrescente-os você mesmo como dia de folga se o seu projeto precisar.

Para o Canadá, escolha uma província ou território para usar seus feriados públicos gerais. Escolha *Federal* para os feriados federais. Para feriados federais que caem no fim de semana, o aplicativo usa o próximo dia útil, com dias separados para o Natal e o Dia de Santo Estêvão (Boxing Day). Os calendários regionais usam as datas dos feriados. Edite a lista para refletir os dias de compensação conforme o seu horário de trabalho, folgas locais e acordos coletivos. Québec usa a Sexta-feira Santa. Se o seu projeto tiver folga na Segunda-feira de Páscoa, altere a data na lista.

Para a Bolívia, *Nacional* lista os feriados públicos de todo o país. Escolha *La Paz*, *Potosí* ou *Santa Cruz* para acrescentar os feriados públicos desse departamento. Em Potosí, por exemplo, a lista inclui 10 de novembro de 2026. O gerador usa as regras recorrentes e inclui as alterações temporárias conhecidas para 2026, como a mudança de 22 para 23 de janeiro. Confira as datas locais para outros anos e departamentos e edite a lista quando necessário.

Para Espanha, Itália, Polônia, Portugal, Tchéquia, Suécia, Dinamarca, Noruega e Finlândia, o aplicativo lista os feriados públicos nacionais com os nomes no idioma de cada país. Acrescente os feriados regionais de que o seu projeto precisar, como os feriados das comunidades autônomas da Espanha e os dias dos santos padroeiros italianos.

- **Espanha.** Ajuste as datas quando uma comunidade autônoma mudar um feriado nacional. Na região de Madri, por exemplo, segunda-feira, 2 de novembro, e segunda-feira, 7 de dezembro de 2026, são dias de folga. Altere de acordo as datas geradas de 1 de novembro e 6 de dezembro.
- **Polônia.** Se um feriado público cair em um sábado que normalmente é dia de folga, acrescente o dia de folga de compensação que o seu empregador determinar para esse período.
- **Suécia e Finlândia.** O Dia de Midsommar (Midsommardagen e Juhannuspäivä) cai no sábado entre 20 e 26 de junho. O Dia de Todos os Santos (Alla helgons dag e Pyhäinpäivä) cai no sábado entre 31 de outubro e 6 de novembro. Se os seus acordos de trabalho derem folga na véspera de Midsommar sueca (Midsommarafton), acrescente essa sexta-feira você mesmo.
- **Dinamarca.** Store bededag (Grande Dia da Oração) aparece até 2023. Acrescente o Grundlovsdag (Dia da Constituição, 5 de junho) você mesmo se o seu projeto tiver o dia inteiro de folga.

Os anos seguem o período do projeto: do ano anterior à data de início até o ano seguinte ao maior entre a data de término informada e o último término calculado do projeto. Se ambas faltarem, até três anos após o ano de início. Isso vale também para *Gerar feriados…* e *Gerar novamente* na janela *Calendário do recurso*. Se você alterou tarefas, pressione **Calcular** (F5) antes para usar o novo término delas. Você ajusta a data de início e a data de término informada em *Configurações › Projeto › Configurações do projeto*.

### Gerar novamente após um novo período de projeto

Se o seu projeto mudar de datas ou ganhar uma data de término posterior, os feriados deixam de cobrir os novos anos. O aplicativo informa isso na janela *Calendários*, por exemplo *Os feriados cobrem 2025–2028; gerar novamente até 2030 inclusive?* Então clique em *Gerar novamente*. O aplicativo usa as mesmas escolhas da última vez (país, região, férias da construção) para os anos do projeto. Se a lista diferir da lista gerada anteriormente, o aplicativo pergunta antes de substituir os dias de folga. Escolha *Cancelar* para manter a sua lista editada. Depois clique em *Aplicar*. A mensagem sobre os anos só aparece para um calendário cujos feriados foram gerados antes.

### Adicionar um dia ou período de folga próprio

1. Na janela *Calendários*, clique em *Adicionar feriado*. Na parte inferior da lista aparece uma nova linha, com a data de hoje em *A partir de*.
2. Preencha a *Descrição*, por exemplo *Passeio da empresa*.
3. Ajuste *A partir de*. Deixe *Até* vazio para um dia, ou preencha o último dia de folga para um período, por exemplo para uma pausa de inverno.
4. Clique em *Aplicar*.

Com a lixeira ao lado de uma linha, você remove um feriado.

### Remover todos os feriados

Escolha *Sem feriados* em *País* e clique em *Gerar*. A lista fica então vazia.

## Armadilhas e o que o aplicativo faz nesse caso

**Gerar substitui a lista inteira.** Os dias que você acrescentou também desaparecem. Acrescente-os de novo depois.

**A Sexta-feira Santa está incluída.** Se a sua empresa trabalha na Paixão de Cristo (Sexta-feira Santa), remova essa linha com a lixeira.

**As datas das férias da construção são datas indicativas.** O aplicativo as conhece de 2025 até 2028 inclusive; para outros anos faz uma estimativa aproximada. Com férias da construção escolhidas, ele mostra *Datas indicativas — confirme junto à Bouwend Nederland*. Ajuste o período na lista, se necessário.

**Uma linha inválida.** Uma linha sem *A partir de* válido, um *Até* anterior a *A partir de* ou uma data ilegível recebe uma mensagem em vermelho, por exemplo *A data de término é anterior à data de início.* *Aplicar* fica desativado até você corrigir.

**Com um novo projeto.** A janela *Novo projeto* tem as mesmas escolhas em *Conjunto de feriados*. Com *Personalizado…* você começa sem feriados; depois de criar, a janela *Calendários* abre para você preenchê-los.

## Veja também

- [Criar e atribuir um calendário](docs://howto-kalender-maken-en-toewijzen): criar um calendário próprio para colocar feriados nele.
- [Janelas do calendário](docs://ref-kalenders): todos os campos das janelas de calendário.
- [Novo projeto e Configurações do projeto](docs://ref-projectinfo): o conjunto de feriados de um novo projeto.
- [6 New Terraced Houses, De Akkers](examples://showcase-rijwoningen-de-akkers.ifc): além dos feriados, o calendário do projeto tem um período de folga *Frost delay, foundations*.
