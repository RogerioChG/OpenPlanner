# Permissões de extensões

Todas as permissões que uma extensão pode listar no seu manifesto: o que ela permite, o que acontece quando ela está ausente e o que você vê dela ao instalar uma extensão. Como você gerencia e instala extensões está em [Instalar e gerenciar uma extensão](docs://howto-extensie-installeren).

## O que é e o que não é uma permissão

Uma permissão é uma **declaração do autor**: quais partes da interface do aplicativo a extensão quer usar. Ela não é uma barreira. O código de uma extensão roda no mesmo ambiente do próprio aplicativo e, por isso, pode fazer mais do que as suas permissões dizem: não há isolamento de segurança. O aplicativo também informa isso na janela de instalação. Instale extensões apenas de autores em quem você confia.

O aplicativo aplica uma permissão de uma de três formas, e a diferença importa:

**Aplicação rígida.** Se a permissão estiver ausente, o método correspondente gera um erro (em holandês, por exemplo *Extensie "…" mist permissie: ribbon*) antes de qualquer coisa acontecer.

**Aviso.** Se a permissão estiver ausente, o método continua funcionando, mas o aplicativo grava um aviso no log. Em uma versão futura ele se torna uma recusa.

**Apenas informativa.** A permissão não tem nenhuma parte da interface associada. O aplicativo a mostra na instalação e não faz mais nada com ela.

O que não precisa de permissão é a base da interface da extensão: ler o projeto, o calendário, as tarefas, as relações, os recursos e as atribuições; adicionar tarefas e relações e alterar tarefas; carregar um projeto, recalcular e agrupar várias alterações; manter as suas próprias configurações, ler os seus próprios arquivos incluídos e mostrar uma notificação.

**O manifesto.** As permissões estão no manifesto como uma lista. Uma extensão que você instala agora, com uma permissão que esta versão do aplicativo não conhece, é recusada. Para uma extensão antiga já armazenada, o aplicativo descarta as permissões desconhecidas e registra isso no log.

Desde o contrato de extensão 1.5.0, uma extensão também pode ler os IDs das tarefas selecionadas com `data.getSelectedTaskIds()`. Isso não altera a seleção nem adiciona acesso de gravação; pertence aos dados comuns do projeto, sem permissão extra.

Desde o contrato de extensão 1.6.0, o tipo de recurso também tem `COST` (um recurso de custo) e uma atribuição traz o campo `costAmount`, o valor fixo. A leitura e a gravação seguem as mesmas permissões dos outros campos de recurso.

## Como o aplicativo pergunta

Ao instalar, pelo catálogo (*Arquivo › Extensões › Explorar › Instalar*) ou a partir de um arquivo (*ZIP* ou *JS*), o aplicativo mostra a janela *Instalar a extensão?*. A pergunta aparece uma vez, na instalação: não a cada vez que você liga a extensão.

A janela mostra o nome, a versão, a descrição, o autor e, se houver, o repositório. Em *Procedência* ela diz de onde a extensão vem (*Do catálogo de extensões online*, *De um arquivo ZIP neste computador* ou *De um arquivo JavaScript neste computador*) e se o download foi verificado: com a soma de verificação do catálogo, não verificado porque o catálogo não fornece nenhuma, ou um arquivo que você escolheu. Em *Com o que você está concordando* ela diz que uma extensão é código de programa que roda com os mesmos direitos do aplicativo e o que isso significa na prática: no aplicativo de desktop, entre outras coisas, ler e gravar arquivos em qualquer lugar da sua pasta de usuário, além de acesso aos seus projetos, configurações e à área de transferência; no navegador, acesso aos seus projetos e configurações armazenados, aos arquivos aos quais você concedeu acesso e à rede.

Em *O que esta extensão declara usar* estão as permissões do manifesto, como rótulos curtos com o nome como abaixo. Ela diz: *É a declaração do autor, não uma restrição — o código pode fazer mais de qualquer forma.* Se a extensão não tiver permissões, ela diz *Nada declarado.* Duas permissões recebem uma explicação: *importSource* e *help*. As outras seis recebem só o rótulo.

Com *Instalar* você concorda. *Não instalar*, Esc e clicar fora da janela recusam a instalação.

## As permissões

**ribbon** — colocar um botão na faixa de opções. Efeito: a extensão pode adicionar um botão a um grupo em uma aba da faixa de opções. Uma extensão sem esta permissão recebe um erro quando tenta. Os botões aparecem no fim da aba escolhida, sob um rótulo de grupo da extensão, e desaparecem quando você desliga ou remove a extensão. Padrão: não concedida; apenas o que está no manifesto. Aplicação: rígida. Onde: na aba que a extensão escolheu.

**events** — acompanhar os eventos do aplicativo e enviar eventos próprios. Efeito: a extensão pode se inscrever e cancelar a inscrição em eventos e enviar eventos próprios. O próprio aplicativo envia quatro: um projeto é carregado (após importar, abrir ou carregar por uma extensão), um projeto vazio é criado, o planejamento é (re)calculado e você pede um tutorial. Este último vai só para a extensão de tutorial. Padrão: não concedida; apenas o que está no manifesto. Aplicação: rígida. Onde: em nenhum lugar; a extensão reage ao evento.

**backstage** — oferecer um formato de importação. Efeito: a extensão pode registrar um importador; ele aparece em *Arquivo › Importar*, onde você clica em um formato e escolhe um arquivo. Os formatos integrados são separados disso (veja [Formatos de importação e exportação](docs://ref-import-exportformaten)). Padrão: não concedida; apenas o que está no manifesto. Aplicação: aviso. Se a permissão estiver ausente, o registro continua funcionando, com um aviso no log. Isso é um acordo de transição, porque extensões existentes nem sempre listam a permissão. Onde: *Arquivo › Importar*.

**pdf-fonts** — fornecer uma fonte para a exportação em PDF. Efeito: a extensão pode registrar um provedor de fontes. A exportação em PDF o usa para caracteres que as fontes integradas não cobrem, como caracteres chineses, japoneses e coreanos. Padrão: não concedida; apenas o que está no manifesto. Aplicação: rígida. Onde: no PDF de um relatório; na janela de instalação há apenas o rótulo.

**importSource** — ler os bytes originais de um arquivo importado. Efeito: a extensão pode pedir o conteúdo completo do arquivo de origem de um projeto importado (por enquanto: um arquivo Primavera), incluindo os campos que o aplicativo deliberadamente não leva para o seu projeto, como campos de auditoria e de proveniência, custos, campos de revisão e de localização. Isso é muito mais amplo do que o resto da interface e por isso é uma permissão separada. Sem a permissão, o aplicativo não lê nenhum byte do arquivo de origem: todos os métodos então geram um erro antes de qualquer coisa ser buscada. Padrão: não concedida; apenas o que está no manifesto. Aplicação: rígida, negada por padrão. Onde: na janela de instalação vai junto uma explicação: *importSource — os bytes de origem completos de cada arquivo importado (por exemplo, um arquivo Primavera bruto), incluindo campos que nunca chegam ao projeto.*

**help** — adicionar artigos de ajuda e orientação. Efeito: a extensão pode registrar e retirar artigos de ajuda (tutoriais), abrir um arquivo de projeto (`.opn`) incluído como novo documento e iniciar e parar um guia que aponta para partes do aplicativo. Um projeto incluído nunca sobrescreve o documento em que você está trabalhando: ele abre como novo documento, ou só assume uma aba vazia e inalterada. Desde a versão 1.4.0 do contrato. Padrão: não concedida; apenas o que está no manifesto. Aplicação: rígida. Onde: na janela *Ajuda* (os artigos), como nova aba (o projeto) e como guia que aponta para botões. Na janela de instalação vai junto uma explicação: *help — pode adicionar artigos de ajuda, abrir projetos incluídos como novo documento e mostrar um guia que aponta para partes do aplicativo.*

**filesystem** — a extensão declara que usa arquivos. Efeito: nenhum; nenhuma parte da interface está associada a ela, e o aplicativo não consegue aplicá-la. Padrão: não concedida; apenas o que está no manifesto. Aplicação: apenas informativa. Onde: como rótulo na janela de instalação.

**network** — a extensão declara que usa a rede. Efeito: nenhum; como *filesystem*. Padrão: não concedida; apenas o que está no manifesto. Aplicação: apenas informativa. Onde: como rótulo na janela de instalação.

## Veja também

- [Formatos de importação e exportação](docs://ref-import-exportformaten): os formatos que o aplicativo conhece por si, ao lado do que as extensões acrescentam em *Arquivo › Importar*.
- [Instalar e gerenciar uma extensão](docs://howto-extensie-installeren): instalar, desativar e remover uma extensão.
