# Atribuindo um valor fixo

Objetivo: colocar um valor fixo em uma tarefa, como taxas de uma licença, de uma inspeção ou de um aluguel, sem horas nem unidades.

## Quando você precisa disso

Nem todo custo é trabalho. Uma licença de construção custa um valor fixo, mesmo que ninguém gaste uma hora com ela. Para isso existe o tipo de recurso *Custo*. Um recurso de custo tem apenas um valor por atribuição. Ele não tem taxa, *Unidades máx*, calendário, unidade nem equipe.

Um recurso de custo não entra na carga, na sobrealocação, no histograma nem no nivelamento. Ele nunca altera a duração da tarefa, nem mesmo sob o tipo de tarefa *Trabalho fixo*. Alterar um valor não deixa o planejamento desatualizado: você não precisa recalcular.

Exemplo: a tarefa *Apply for permit* recebe o recurso de custo *Municipal fees* com um valor de 1250.55. O marco *Entrega* recebe o recurso de custo *Handover inspection* com 450. No painel de recursos, a coluna *Total* mostra a soma dos valores por recurso de custo.

## Passos

### Criando o recurso de custo

1. Escolha a aba *Recursos* e crie um novo recurso (veja [Gerenciando recursos](docs://howto-resources-beheren)).
2. Na coluna *Tipo*, escolha *Custo*. Os campos que não se aplicam ao custo mostram um traço (—).

### Atribuindo o valor

1. Selecione a tarefa ou o marco.
2. No painel *Propriedades*, bloco *Atribuições*, escolha o recurso de custo em *Atribuir recurso*. Você também pode usar *Recursos › Atribuição › Atribuir ▾*; para um recurso de custo, a janela não pede unidades nem curva.
3. Digite o valor na coluna *Unidades* dessa linha e pressione Enter. Para um recurso de custo, esse campo é o valor.

Um valor de 0 é válido. Se você esvaziar o campo, a atribuição deixa de ter um valor. A coluna *Trabalho (h)* mostra um traço: um recurso de custo não tem trabalho. Se você clicar no nome, não verá curva nem *Distribuição de horas…*; *Mover para…* continua funcionando.

## Armadilhas e o que o aplicativo faz

**Trocar o tipo com atribuições.** Se um recurso tem atribuições, você não pode trocar o tipo entre *Custo* e outro tipo. A escolha fica então desativada. Remova as atribuições primeiro.

**Biblioteca de recursos.** Se a biblioteca quiser trocar o tipo de um recurso com atribuições entre *Custo* e outro tipo, o tipo no projeto continua como está. O recurso então aparece como divergente da biblioteca, e o aplicativo informa o motivo.

**Marcos.** Em um marco você só pode atribuir um recurso de custo. Você pode transformar uma tarefa com apenas recursos de custo em marco; com trabalho ou material nela, não é possível.

**Exportando.** O XML do MS Project, o XER do Primavera e o XML do Primavera P6 recebem recursos de custo em uma versão posterior. Para essas exportações, o aplicativo deixa de fora os recursos de custo, com suas atribuições e valores, e informa quantos foram. O arquivo de projeto (.opn) os mantém.

**Sem moeda.** O valor não tem símbolo de moeda, assim como a taxa.

**Desfazer.** Você pode desfazer a alteração ou a remoção de um valor com *Desfazer* (Ctrl+Z).

## Veja também

- [Gerenciando recursos](docs://howto-resources-beheren): criar recursos e os tipos.
- [Atribuindo recursos com curva](docs://howto-resource-toewijzen): atribuir trabalho e material.
- [Painel de recursos](docs://ref-resourcepaneel): a coluna *Total* e os outros campos.
