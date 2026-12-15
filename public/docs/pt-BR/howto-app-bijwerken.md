# Atualizando o aplicativo

Objetivo: saber se você tem a versão mais recente, atualizar o aplicativo e ler o que há de novo em uma versão.

## Quando você precisa disso

Uma nova versão do OpenPlanner sai regularmente. Você quer saber se já a tem, por exemplo antes de relatar um erro ou porque uma extensão pede uma versão mais nova. Ou você acabou de atualizar e quer ver o que mudou.

As novas versões usam `YYYY.W.N`: ano ISO, número da semana ISO sem zero à esquerda e uma sequência começando em 0. Por exemplo, `2026.43.0` e `2026.43.1` são versões consecutivas na mesma semana. Na virada do ano vale o ano ISO: 1 de janeiro de 2027 ainda pertence a `2026.53`, enquanto 4 de janeiro inicia `2027.1`. As versões mais antigas usam um número de mês no segundo segmento.

A atualização só funciona no aplicativo de desktop. A versão para navegador não tem atualizador.

## Passos

### Atualizar quando o próprio aplicativo indicar uma nova versão

1. Inicie o aplicativo de desktop. Ao iniciar, o aplicativo verifica em segundo plano se há uma nova versão. Se não houver nova versão, ou se a verificação falhar, por exemplo sem internet, você não percebe nada.
2. Se houver uma nova versão, abre a janela *Atualização de software*. Ela mostra a *Versão atual*, a *Nova versão*, a mensagem *Uma nova versão está disponível* e, em *Novidades*, o texto que acompanha a atualização.
3. Salve seus projetos abertos.
4. Clique em *Baixar e instalar*. A barra de progresso mostra *Baixando…*, com uma porcentagem quando o tamanho do download é conhecido. Sem tamanho conhecido, a barra se move sem porcentagem. Em seguida você vê *Preparando a instalação…* e *Instalando…*, sem porcentagem. Você não pode fechar a janela enquanto a atualização está em andamento.
5. Aguarde até o aplicativo reiniciar sozinho. *Reiniciando…* pode aparecer durante a reinicialização. Depois de reiniciar, você está usando a nova versão.

Logo antes de a atualização ser instalada, o aplicativo também cria uma cópia de segurança para a recuperação após falhas (recuperação de seu trabalho aberto), veja [Recuperação após uma falha](docs://howto-herstellen-na-een-crash).

### Verificar você mesmo se há uma nova versão

1. Escolha *Configurações › Projeto › Configurações do aplicativo*. Você também pode escolher *Arquivo › Configurações do aplicativo*, ou a engrenagem no topo.
2. Escolha o grupo *Sobre o aplicativo* à esquerda. Em [Versão](settings://version) aparece o número da sua versão atual.
3. Clique em *Verificar atualizações*. A janela *Atualização de software* abre e mostra *Verificando…*. Depois, ela mostra *Você está usando a versão mais recente* ou a mensagem de que há uma nova versão, com o mesmo botão *Baixar e instalar*.

No navegador, esse botão não faz nada de especial: a janela mostra imediatamente *Você está usando a versão mais recente*, sem que o aplicativo verifique nada.

### Ler o que há de novo

1. Se você iniciar o aplicativo de desktop pela primeira vez em uma versão diferente da última vez, uma janela abre sozinha. Ela se chama *Você foi atualizado!*. Depois de uma instalação nova, ela não abre: a primeira inicialização não é uma atualização. Se mesmo assim quiser vê-la, use o botão *Novidades* (veja abaixo).
2. No topo aparece a passagem da versão anterior para a nova. Com o botão *Novidades*, mostra-se apenas a nova versão.
3. Se o aplicativo tiver um resumo embutido para esta versão, você vê um ponto principal e quatro pontos menores. O ponto principal pode ter um botão *Ler o guia*. Caso contrário, você vê apenas a passagem de versão e o que está abaixo.
4. Com *Ver as notas de versão completas* você abre o changelog no GitHub. Se isso não funcionar, aparece *Não foi possível abrir as notas de versão.*
5. Em *Esta atualização em números* estão o número de dias desde a versão anterior, o número de commits e o número de linhas de código adicionadas. Se o aplicativo conseguir consultar a diferença de tamanho do pacote de instalação, ela também é mostrada. Cada número só aparece se estiver disponível.
6. Clique em *Entendi* para fechar a janela.

Se quiser ver esta janela de novo mais tarde, escolha *Configurações › Projeto › Configurações do aplicativo*, grupo *Sobre o aplicativo*, e em [Versão](settings://version) o botão *Novidades*. A janela então abre para a sua versão atual, sem versão anterior.

## Problemas comuns e o que o aplicativo faz nesse caso

**A atualização falha.** A janela mostra *Ocorreu um erro durante a atualização* com o motivo técnico abaixo, e o botão *Tentar novamente*.

**Você instalou o aplicativo como pacote .deb e a instalação falha.** A janela explica: *Atualize manualmente executando este comando em um terminal, ou baixe o pacote mais recente*. Em *Comando de instalação* está o comando, com o botão *Copiar comando* (depois aparece *Copiado*). Com *Abrir página de downloads* você vai para a página de download da versão mais recente.

**Você tem o aplicativo pela Snap Store.** Então o aplicativo não se atualiza sozinho e também não verifica ao iniciar. Quem faz isso é a Snap Store. Na janela aparece *Esta versão é atualizada automaticamente pela Snap Store — você não precisa fazer nada*.

**Você usa o AppImage (Linux).** O AppImage se atualiza no mesmo lugar. A cada início, o aplicativo também coloca *OpenPlanner* com o seu logo no menu iniciar do computador. Se você mover o arquivo AppImage, a entrada do menu aponta para o novo lugar depois do próximo início. Se você já criou uma entrada de menu com o mesmo nome, o aplicativo a deixa como está.

**Nada aparece ao iniciar.** Isso é normal se você já tem a versão mais recente. A verificação ao iniciar não informa erros. Se quiser ter certeza de que está atualizado, verifique você mesmo, como descrito acima.

## Veja também

- [Dando feedback](docs://howto-feedback-geven): informe um erro da versão mais recente.
