# Instalar e gerenciar uma extensão

Objetivo: instalar uma extensão, ler a pergunta de permissão e, depois, desativar ou remover a extensão.

## Quando você precisa disto

Uma extensão acrescenta algo ao aplicativo sem que você precise esperar por uma nova versão. Uma extensão pode, por exemplo, acrescentar um formato de importação que aparece em *Arquivo › Importar*, colocar um botão na faixa de opções ou fornecer uma fonte para a exportação em PDF. O catálogo oficial as divide em categorias: *Importação/Exportação*, *Planejamento*, *Relatórios*, *Utilitário*, *Fontes* e *Outro*.

Pense com cuidado antes de instalar uma. Uma extensão é código de programa que é executado com os mesmos direitos do próprio aplicativo, e o aplicativo não consegue restringir isso. Por isso, ele pede permissão a cada instalação. O que você vê nessa pergunta é explicado a seguir.

## Passos

### Instalar uma extensão do catálogo

1. Escolha *Arquivo › Extensões*.
2. Escolha a aba *Explorar*. O aplicativo busca o catálogo enquanto mostra *Carregando catálogo...*. O que está no catálogo é decidido pela OpenAEC Foundation, que o mantém, e isso pode mudar.
3. Pesquise uma extensão no campo *Pesquisar extensões...*. A busca considera o nome, a descrição, o autor e as tags.
4. Cada cartão mostra nome, versão, categoria, descrição e autor. Clique em *Instalar*.
5. A janela *Instalar a extensão?* abre. Leia-a; veja o próximo passo.
6. Clique em *Instalar* para continuar. Com *Não instalar* nada acontece. Esc ou clicar ao lado da janela também conta como recusa, e o aplicativo então não mostra nenhuma mensagem de erro.

Depois da instalação, a extensão é ativada imediatamente. No cartão em *Explorar* ela agora diz *Instalada*. O que a extensão acrescenta você vê no próprio aplicativo: um novo botão na faixa de opções ou um formato de importação em *Arquivo › Importar*. Algumas extensões também mostram uma mensagem. Você a reconhece pelo prefixo *Extensão* seguido do nome da extensão.

**Tutoriais.** Os tutoriais são uma extensão. Se você vir o botão *Instalar tutoriais* em *Tutoriais*, em *Ajuda*, ele abre *Arquivo › Extensões* na aba *Explorar*. A pergunta depois do primeiro tour também instala esta extensão. Os dois caminhos mostram a mesma pergunta de permissão; você pode recusá-la.

### Instalar uma extensão a partir de um arquivo

Se você recebeu uma extensão como arquivo, instale-a assim.

1. Escolha *Arquivo › Extensões*.
2. No canto superior direito, clique em *ZIP* para um arquivo ZIP, ou em *JS* para um arquivo JavaScript separado.
3. Escolha o arquivo. A janela *Instalar a extensão?* abre, como acima.

Um arquivo ZIP deve conter um `manifest.json` e o arquivo principal da extensão. Se você instalar uma extensão que já está instalada, a nova versão substitui a antiga.

Se o aplicativo não conseguir instalar o arquivo ZIP ou JS, por exemplo porque um arquivo ZIP está danificado, ele mostra a mensagem de erro *Não foi possível instalar a extensão. Verifique o arquivo e tente novamente.* Se você cancelar a seleção do arquivo ou recusar a pergunta de permissão, nenhuma mensagem de erro aparece.

Detalhes técnicos adicionais estão no terminal de depuração. Ative-o em *Configurações › Projeto › Configurações do aplicativo*, grupo *Avançado*, [Ativar terminal de depuração](settings://debugTerminal), e abra-o com o botão *Mostrar terminal de depuração* na barra de status. Ali aparece, por exemplo, *[Extensies] ZIP-installatie mislukt: Error: Geen manifest.json gevonden in ZIP*.

### Ler a pergunta de permissão

A pergunta mostra o que você precisa decidir.

- *Autor* e *Repositório* dizem quem fez a extensão e onde está o código-fonte.
- *Procedência* diz de onde vem o arquivo e se ele foi verificado. Se ali aparecer em vermelho que o download não foi verificado, instale apenas se você conhecer a origem.
- *Com o que você está concordando* repete que uma extensão é código de programa que é executado com os mesmos direitos do próprio aplicativo, e o que isso significa na sua plataforma. Instale apenas extensões cujo autor você confia.
- *O que esta extensão declara usar* mostra as permissões que o autor declarou, como pequenas etiquetas. Isso é uma declaração, não uma restrição. Se aparecer *Nada declarado.*, a extensão ainda pode ler e alterar os dados do seu planejamento.

O que cada rótulo significa e os textos exatos da janela estão em [Permissões de extensão](docs://ref-extensiepermissies).

### Desativar, reativar ou remover uma extensão

1. Escolha *Arquivo › Extensões* e a aba *Instaladas*. Cada extensão tem um cartão com nome, versão, categoria, descrição e autor.
2. Com o interruptor no cartão, você desativa a extensão (*Desativar*) ou a ativa novamente (*Ativar*). Desativada, os botões e formatos de importação que a extensão acrescentou desaparecem, mas a extensão continua instalada. Ela também permanece desligada depois de reiniciar o aplicativo. Uma extensão ativada inicia sozinha quando o aplicativo é iniciado.
3. Clique em *Remover*. O botão muda para *Confirmar*, com a explicação *Clique novamente para remover definitivamente*. Clique mais uma vez para remover a extensão. O aplicativo também limpa as configurações que a extensão guardou.

## Armadilhas e o que o aplicativo faz nesses casos

**O catálogo não carrega.** Aparece *Não foi possível carregar o catálogo:* com o motivo técnico depois, e o botão *Tentar novamente*. Isso pode acontecer porque você não tem conexão com a internet.

**Aparece *Falha na instalação.* sob um cartão do catálogo.** O download ou a instalação falhou, por exemplo porque a soma de verificação não correspondeu. Nada foi instalado então. Isso é diferente de recusar a pergunta: nesse caso não há mensagem de erro.

**Aparece *Entradas do catálogo ignoradas: 1* acima da lista.** O catálogo continha um item que o aplicativo não consegue usar. Você pode instalar as outras extensões normalmente.

**Uma extensão não inicia.** O cartão então mostra uma mensagem de erro, por exemplo que a extensão precisa de uma versão mais nova do OpenPlanner, com a sua versão atual mostrada, ou o erro que a própria extensão deu. Nesse caso a extensão não fica ativa. Atualize o aplicativo ou remova a extensão.

**Um cartão com *Quarentena*.** O aplicativo não conseguiu usar a extensão armazenada. Abaixo do nome aparece *Motivo:* com a causa. Com *Remover do armazenamento* você a limpa.

**Escrever uma extensão por conta própria.** O guia para autores de extensões (manifesto, API, permissões) está no repositório `OpenAEC-Foundation/open-planner-studio` no GitHub, no arquivo `docs/extensions.md`.

**Uma extensão não pertence a um projeto.** As extensões ficam guardadas no aplicativo: no aplicativo de desktop, neste computador; no navegador, no armazenamento desse navegador. Elas valem para todos os seus projetos e não fazem parte do arquivo do projeto. Se você limpar os dados do site no navegador, as extensões somem.

## Veja também

- [Atualizar o aplicativo](docs://howto-app-bijwerken): uma extensão pode pedir uma versão mais nova do aplicativo.
- [Permissões de extensão](docs://ref-extensiepermissies): o que significa cada permissão da pergunta de instalação.
