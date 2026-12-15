# Escolher o esquema IFC

Objetivo: salve seu planejamento no esquema IFC do modelo de edificação com o qual você quer uni-lo.

## Quando você precisa disso

Por padrão, o aplicativo salva um projeto como IFC 4.3 ADD2. Esse é o nome do IFC 4.3 nos arquivos que o IfcOpenShell e o Bonsai criam. Se você quiser unir o planejamento com um modelo de edificação em um único arquivo 4D, por exemplo com a receita *MergeProjects* do IfcOpenShell (ifcpatch), os dois arquivos precisam ter o mesmo esquema. Se o modelo de edificação for um arquivo IFC4, o IfcOpenShell recusa uni-lo a um planejamento IFC 4.3. Nesse caso, escolha aqui o esquema do modelo.

## Passos

1. Abra *Configurações do projeto*: *Configurações › Projeto › Configurações do projeto*, ou *Arquivo › Configurações do projeto*.
2. Em *Esquema IFC ao salvar*, escolha o esquema do seu modelo de edificação.
3. Clique em *Aplicar*. O projeto agora está *Não salvo*.
4. Salve com *Salvar* (Ctrl+S) ou *Salvar como*.

Com a configuração experimental *Abrir e salvar IFCX* ativada, *Configurações do projeto* mostra o *Tipo de arquivo* atual acima de *Esquema IFC ao salvar*. Escolha o esquema aqui. Para escolher o tipo de arquivo, use [Salvar como no aplicativo desktop](docs://howto-bestand-openen-en-opslaan). Quando você salva um planejamento IFCX como IFC ou escolhe *Exportar › IFC*, o aplicativo usa o esquema IFC selecionado sem perguntar o esquema.

As três opções:

- *IFC 4.3 ADD2 (padrão)* grava `IFC4X3_ADD2` no cabeçalho do arquivo.
- *IFC 4.3* grava `IFC4X3`. É assim que as versões anteriores do aplicativo gravavam o IFC 4.3.
- *IFC4* grava `IFC4`, para um modelo de edificação em IFC4.

## Armadilhas e o que o aplicativo faz

**Abrir um arquivo IFC com modelo de edificação.** Ative *Abrir IFC com modelo de edificação* (veja [Configurações do aplicativo](docs://ref-instellingen)). Se o campo do esquema estiver bloqueado, o aplicativo mantém o esquema do modelo de edificação ao salvar como IFC.

**Confirmar um esquema IFC pela primeira vez.** Se você abrir um planejamento IFC4 ou IFC 4.3 sem modelo de edificação nem dados de outros programas, e o esquema ainda não tiver sido confirmado, o aplicativo mantém esse esquema até você fazer uma escolha. Na primeira vez que usar *Salvar* ou *Salvar como*, ele primeiro pergunta se você quer manter o esquema do arquivo ou passar para IFC 4.3 ADD2. *Manter IFC4* (ou *Manter IFC 4.3*) é o botão que a tecla Enter escolhe. Se você fechar a pergunta com Esc ou com o X, o aplicativo não salva nada.

Com a configuração experimental *Abrir e salvar IFCX* ativada, uma pergunta pendente sobre o esquema ainda pode aparecer antes da janela de salvar, enquanto o seu documento for um arquivo IFC. Escolher IFCX na janela não traz nenhuma nova pergunta sobre o esquema para a conversão. Também não há pergunta sobre o esquema ao salvar ou reabrir o arquivo IFCX.

**O aplicativo pergunta só uma vez por arquivo.** Sua escolha fica gravada no próprio arquivo. Se você abri-lo de novo mais tarde, o aplicativo não pergunta outra vez. Se você escolher um esquema em *Configurações do projeto* e clicar em *Aplicar*, o aplicativo também não pergunta.

**Um esquema que o aplicativo não consegue gravar**, como o IFC2X3, abre no aplicativo para um planejamento sem modelo de edificação. Um arquivo IFC2X3 com modelo de edificação não abre. Na primeira vez que você salvar, a pergunta informa isso, e você escolhe um dos três esquemas acima.

**Salvamento automático e recuperação após falha não perguntam nada.** Eles gravam o esquema do arquivo e deixam a pergunta para a primeira vez que você salvar por conta própria. Para um esquema que o aplicativo não consegue gravar, o *Salvamento automático* não grava no arquivo até você responder a pergunta.

**Um projeto novo não pergunta nada.** Um projeto novo, e um projeto de outro formato, como XER, MPP ou CSV, começa em *IFC 4.3 ADD2 (padrão)*.

**O conteúdo do arquivo não muda.** Os três esquemas conhecem os dados de planejamento que o aplicativo grava da mesma forma. Só a linha `FILE_SCHEMA` no cabeçalho é diferente. Por isso você não perde nada ao escolher outro esquema.

**Um modelo IFC 4.3 do IfcOpenShell ou do Bonsai** normalmente tem `IFC4X3_ADD2` no cabeçalho, como o padrão do aplicativo. O IfcOpenShell não une a ele um planejamento com `IFC4X3`. Em caso de dúvida, veja a linha `FILE_SCHEMA` no início do arquivo do modelo.

**Desfazer não muda o esquema.** O esquema pertence ao arquivo, assim como o lugar onde ele é guardado. Uma escolha em *Configurações do projeto* e a resposta à pergunta ao salvar, portanto, não são um passo do *Desfazer*. Para voltar atrás, escolha o outro esquema em *Configurações do projeto*. Assim, o *Salvamento automático* nunca grava silenciosamente outro esquema depois que você desfaz uma edição.

## Veja também

- [Novo projeto e Configurações do projeto](docs://ref-projectinfo): todos os campos do formulário.
- [Arquivos e formatos](docs://uitleg-bestanden): como o aplicativo salva os planejamentos.
- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): salvar e salvar como.
