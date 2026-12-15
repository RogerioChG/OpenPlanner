# Mover um projeto

Objetivo: deslocar o planejamento inteiro para uma nova data de início e ver antecipadamente o que isso faz com o término.

## Quando você precisa disso

O início do trabalho muda: a licença chega mais tarde, ou você reaproveita o planejamento de uma casa anterior para a próxima. Mover cada tarefa uma a uma dá muito trabalho. Com **Mover projeto** você informa uma nova data de início e o aplicativo desloca tudo junto.

O término do projeto nem sempre se desloca pelo mesmo número de dias que o início. O **calendário** não se desloca junto: feriados, a pausa da construção e a parada de inverno ficam em datas fixas. Um exemplo: com *Página Inicial › Arquivo › Novo* você cria um projeto com *Data de início* 29-09-2026, *País* em *Países Baixos* e *Férias da construção* em *Nenhuma*, e coloca nele um planejamento de 30 dias úteis que termina em 9 de novembro de 2026. Se você movê-lo para 14 de dezembro de 2026, 76 dias corridos depois, ele termina em 26 de janeiro de 2027. São 78 dias depois, porque 25 de dezembro e 1º de janeiro agora são dias de folga dentro do seu planejamento. A duração continua sendo 30 dias úteis. A prévia na janela mostra isso antes de você alterar qualquer coisa.

## Passos

1. Escolha *Planejamento › Agendamento › Mover projeto…*. O botão fica desativado enquanto o projeto não tiver data de início.
2. Em *Início atual do projeto* veja onde o projeto começa agora, e em *Novo início do projeto* escolha a nova data.
3. Se o projeto tiver linhas de base, aparece a caixa *Deslocar também as linhas de base*. Deixe-a desmarcada se quiser continuar vendo o deslocamento como variação (veja os pontos de atenção).
4. Clique em *Calcular visualização prévia*. O aplicativo calcula o planejamento deslocado por completo, sem alterar nada no seu projeto.
5. Confira a prévia (veja abaixo). Se estiver certa, clique em *Mover*.

Na prévia você vê:

- o deslocamento em dias corridos (*Deslocamento: 76 dias corridos para a frente*);
- *Início do projeto* e *Término do projeto*, de antes para depois;
- um aviso vermelho se o calendário interferir, ou a mensagem de que a duração do projeto permanece a mesma;
- o número de tarefas deslocadas e o que mais se desloca junto;
- avisos que você deve ler (veja os pontos de atenção).

O aplicativo calcula o novo planejamento imediatamente, então você não precisa usar **Calcular** (F5), e ajusta a visualização ao projeto inteiro. Tudo isso conta como uma única etapa para *Desfazer* (Ctrl+Z).

O botão *Mover* só funciona depois de uma prévia sem erro e se a nova data for diferente da atual. Se você alterar a data ou a caixa, a prévia desaparece e você precisa calcular de novo.

### O que se desloca junto e o que não se desloca

Desloca-se: o início e o término de cada tarefa, o início real e o término real, as datas das restrições (também as de uma fixação obrigatória rígida, veja [Diálogo da tarefa e painel de propriedades](docs://ref-taak-eigenschappen)), os prazos, a data de status e as etapas de disponibilidade dos recursos. O início do projeto e, se você tiver preenchido, a data de término do projeto também se deslocam.

Não se desloca:

- os calendários, portanto feriados, a pausa da construção e a parada de inverno;
- as linhas de base, a menos que você ative *Deslocar também as linhas de base*;
- um campo personalizado preenchido do tipo *Data*;
- as âncoras das relações externas.

## Pontos de atenção e o que o aplicativo faz

**O término se desloca por um número diferente de dias.** Se a prévia constatar que o término se desloca por mais ou menos dias corridos que o início, ou que a duração do projeto em dias úteis muda, ela mostra um aviso vermelho com os números. Mesmo assim você ainda pode cancelar.

**As linhas de base permanecem no lugar.** Uma linha de base existe para medir a variação. Se você mover o projeto com a caixa desmarcada, verá o deslocamento como variação em relação à linha de base. Se marcar a caixa, as linhas de base se deslocam junto com o planejamento. Só as datas delas se deslocam; a data em que a linha de base foi salva não muda.

**Um projeto em andamento.** As datas reais se deslocam junto. Em um projeto em que você já informou progresso, nem sempre é isso que você quer. O aplicativo avisa: *Verifique se isso está correto para um projeto em andamento.*

**Relações externas.** A âncora é uma data do outro projeto, e esse projeto não se desloca. Por isso a âncora permanece onde está. Se você mover seu projeto para antes, uma predecessora externa pode manter uma tarefa no lugar. Se você o mover para depois, uma sucessora externa pode gerar folga negativa. A prévia informa quantas relações externas existem. Veja [Relações externas com outro projeto](docs://howto-externe-relaties).

**Feriados que não chegam longe o suficiente.** Um calendário com feriados gerados cobre um número de anos. Se o planejamento deslocado ultrapassar esse período, o aplicativo calcula aquele ano sem feriados. A prévia avisa, por exemplo: *Os feriados gerados do calendário “Bouwkalender NL” abrangem 2025–2029; o cronograma deslocado vai até 2030. Gere os feriados novamente.* Mova o projeto primeiro. Depois abra *Planejamento › Calendário › Calendário*: ao lado dos feriados agora aparece *Gerar novamente*. Confirme com *Aplicar* e o aplicativo recalcula. O intervalo dos novos feriados segue as datas do projeto, por isso gerar novamente antes do deslocamento não adianta.

**A data está no passado.** Isso é permitido, mas a prévia menciona: *A nova data de início está no passado.*

**Alterar o início do projeto em Configurações do projeto é outra coisa.** Se você alterar a data de início em *Configurações › Projeto › Configurações do projeto* e escolher *Aplicar*, o planejamento não se desloca. Só se deslocam para essa data as tarefas sem predecessora ou restrição que, então, ficariam antes do novo início, e o aplicativo informa quantas são. Se quiser deslocar tudo, use *Mover projeto…*.

## Veja também

- [Por que uma tarefa se desloca](docs://uitleg-verschuivingen): como o planejamento é calculado e por que o término se desloca.
- [Como adicionar relações](docs://howto-relaties-leggen): as relações simplesmente permanecem no lugar ao mover.
- [Novo projeto e Configurações do projeto](docs://ref-projectinfo): o que a data de início em Configurações do projeto faz.
