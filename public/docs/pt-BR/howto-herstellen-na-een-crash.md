# Recuperar depois de uma falha

Objetivo: recuperar o seu trabalho depois que o aplicativo ou o navegador parou inesperadamente e você não tinha salvo.

## Quando você precisa disso

O computador desligou, o aplicativo travou ou a aba do navegador falhou, e você ainda não tinha salvo as últimas alterações. Quando a recuperação após falhas está disponível, o aplicativo mantém cópias de recuperação de todos os seus projetos abertos em segundo plano, depois de uma edição, no máximo uma vez a cada dez segundos. Essa cópia é separada do arquivo do projeto. Sobre a diferença entre salvar e o Salvamento automático, leia em [Arquivos e formatos](docs://uitleg-bestanden).

## Passos

1. Inicie o aplicativo novamente. No navegador, você recarrega a mesma aba: a cópia de recuperação pertence a essa aba.
2. Se o aplicativo encontrar cópias, aparece a janela *Restaurar trabalho não salvo*: *O OpenPlanner não foi fechado normalmente. Os seguintes documentos tinham alterações não salvas que podem ser restauradas:* Para cada projeto, ela mostra o nome, o caminho do arquivo se o projeto tiver um arquivo (no navegador, só o nome do arquivo), o número de tarefas e a hora da cópia, por exemplo *21 tarefas* e *Salvo: 29 de set. de 2026, 9:41*. A hora segue a configuração *Formato de hora*. A janela também pode mostrar projetos que você não tinha alterado.
3. Escolha *Restaurar*. O aplicativo abre todos os projetos da lista, cada um em uma aba, com o estado da última cópia. Enter faz o mesmo.
4. Verifique os seus projetos e salve-os imediatamente com Ctrl+S.

Se você não quiser restaurar, tem duas opções. *Não restaurar* exclui as cópias, e isso não pode ser desfeito. Se você fechar a janela com Escape, com o X ou clicando ao lado dela, as cópias são mantidas e o aplicativo pergunta de novo na próxima inicialização.

O ponto de interrogação no canto superior direito da janela abre este artigo sem fazer uma escolha. Enquanto você lê na Ajuda, a janela espera. Quando você voltar, ela estará lá de novo e você ainda poderá restaurar.

## Armadilhas e o que o aplicativo faz nesses casos

**Você recebe o estado da última cópia.** O que você fez nos últimos segundos antes da falha pode estar faltando. Um projeto que tinha alterações volta marcado como *Não salvo*. O histórico de *Desfazer* fica vazio: você não pode desfazer passos anteriores à falha. Zoom, posição de rolagem e seleção são reconstruídos.

**No computador, um projeto recuperado mantém o seu arquivo; no navegador, não.** No computador, *Salvar* grava no arquivo original, com o estado recuperado. No navegador, um projeto recuperado já não está associado ao seu arquivo: *Salvar* pergunta onde o arquivo deve ser gravado. A chave *Salvamento automático* também fica cinza até você salvar o projeto uma vez.

**Uma cópia recuperada de um projeto com modelo de construção pergunta onde deve ser gravada.** Se você duplicou um projeto com modelo de construção e depois salvou o original enquanto a cópia estava aberta, o aplicativo mantém separadamente o modelo de construção da cópia. Quando a cópia volta depois de uma falha com esse modelo guardado, no computador ela não está associada a um arquivo: *Salvar* pergunta onde o arquivo deve ser gravado. Assim, a cópia não sobrescreve o original atualizado.

**Um projeto na visualização *Datas como salvas* permanece nessa visualização.** Veja [Datas como salvas](docs://uitleg-datums-zoals-opgeslagen).

**No computador, a janela não aparece a cada inicialização.** As cópias de recuperação ficam na pasta de dados do aplicativo, como arquivos IFC com nome que começa com *recovery*. Se você fechar o aplicativo do jeito normal, ele apaga as próprias cópias. Por isso a janela aparece depois de um encerramento inesperado, depois de uma reinicialização para uma atualização do aplicativo ou se você adiou a recuperação na inicialização anterior.

**No navegador, a cópia é mantida por aba.** A cópia fica no armazenamento do navegador. Uma nova aba ou janela não oferece as cópias de outra aba. Cópias de abas que não existem mais são apagadas depois de sete dias, assim que o aplicativo voltar a gravar cópias.

**No navegador, a janela também aparece depois de uma recarga comum.** Isso acontece mesmo que você tenha salvado tudo. Se você salvou logo antes de recarregar e não alterou nada depois, pode escolher *Não restaurar* com segurança: o seu arquivo está atualizado.

**A janela não aparece.** Então o aplicativo não encontrou nenhuma cópia. Isso acontece se você ainda não tinha alterado nada, se usa uma nova aba no navegador, se descartou a recuperação antes com *Não restaurar* ou se a falha aconteceu antes de o aplicativo manter a primeira cópia: isso pode levar até cerca de dez segundos depois da sua primeira alteração.

**Os dados de recuperação têm uma versão desconhecida ou uma estrutura inválida.** Esta versão do aplicativo não consegue ler nem atualizar com segurança esse conjunto de recuperação e mostra um aviso. As cópias são mantidas, inclusive quando você edita ou fecha o aplicativo. Abra a mesma versão do aplicativo que criou as cópias, ou uma versão mais recente, e tente de novo. Salve os novos trabalhos você mesmo: nenhuma nova cópia é gravada para o conjunto de recuperação bloqueado. No navegador, cópias desconhecidas de outras abas também são mantidas por sete dias; os blocos de arquivo compartilhados também são mantidos então. Outras abas compatíveis ainda podem atualizar as próprias cópias.

**O armazenamento da recuperação está temporariamente bloqueado.** Outra aba ou conexão aberta impede a atualização do armazenamento do navegador. O aplicativo mostra um aviso permanente para isso; isso não significa que as cópias existentes estejam danificadas. Elas são mantidas, mas esta página não consegue lê-las nem atualizá-las e não criará novas cópias de recuperação. Salve primeiro o seu trabalho, feche as outras abas com este aplicativo e recarregue esta página para tentar a recuperação de novo. Só fechar a outra aba não retoma a recuperação após falhas nesta página.

**A recuperação após falhas está pausada.** O navegador não conseguiu estabelecer uma sessão de recuperação para esta aba. O aplicativo mantém as cópias existentes e não cria novas aqui. Salve o seu trabalho manualmente. Use *Salvar como* para criar um novo arquivo para um IFC com modelo de construção. Depois, recarregue a mesma aba, se o navegador conseguir estabelecer a sessão novamente. Abra o aplicativo por HTTPS se a recuperação estiver pausada em um endereço HTTP comum fora do localhost.

**Não foi possível adiar a recuperação.** O aplicativo mantém as cópias existentes e pausa as novas rodadas de recuperação. Salve os novos trabalhos manualmente e recarregue a mesma aba para ver as cópias de novo. Depois, você pode restaurá-las ou adiar a escolha.

**Uma cópia está danificada ou temporariamente ilegível.** O aplicativo informa *Não foi possível ler o arquivo recuperado*, com o motivo, e oferece os outros projetos. Se você escolher *Restaurar*, as cópias ilegíveis são mantidas. No computador, uma cópia antiga que foi restaurada com sucesso só é removida depois que uma nova cópia de recuperação tiver sido gravada com segurança. Se nenhuma cópia puder ser lida, a janela oferece apenas *Manter cópias* e *Excluir cópias*. Manter, pressionar Enter ou Escape, ou fechar a janela preserva as cópias para uma nova tentativa de recuperação. Excluir as remove definitivamente; a janela avisa que isso não pode ser desfeito.

**A restauração falha.** O aplicativo informa *Falha na restauração* com o motivo. As cópias permanecem e a pergunta volta na próxima inicialização.

**Alguns dos projetos não podem ser carregados.** O aplicativo informa: *2 arquivos de recuperação não puderam ser carregados e foram ignorados.* Para um arquivo, ele diz *1 arquivo de recuperação não pôde ser carregado e foi ignorado.* Os outros projetos são restaurados. As cópias ignoradas são mantidas. No computador, cópias antigas de projetos restaurados com sucesso podem ser removidas depois que novas cópias de recuperação tiverem sido gravadas com segurança; as cópias ignoradas permanecem. No navegador, o aplicativo mantém o conjunto de recuperação antigo. Se a janela aparecer de novo, escolha *Não restaurar* somente quando tiver certeza de que não precisa mais das cópias restantes.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): salvar, Salvamento automático e recuperação após falhas lado a lado.
- [Ativando o Salvamento automático](docs://howto-automatisch-opslaan): deixar o aplicativo atualizar o seu arquivo sozinho.
- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): salvar depois de recuperar.
- [Datas como salvas](docs://uitleg-datums-zoals-opgeslagen): o que acontece com um projeto nessa visualização.
