import { LOCALES, type Locale } from '@/i18n/locales';
import { isRecord } from '@/utils/guards';

export const HIGHLIGHT_ICONS = ['import', 'library', 'relations', 'tasks', 'examples'] as const;
export type HighlightIcon = (typeof HIGHLIGHT_ICONS)[number];

export const RELEASE_HIGHLIGHT_LOCALES = LOCALES;
export type ReleaseHighlightLocale = Locale;
const LEGACY_RELEASE_HIGHLIGHT_LOCALES = ['nl', 'en'] as const;
type LegacyReleaseHighlightLocale = (typeof LEGACY_RELEASE_HIGHLIGHT_LOCALES)[number];
const ALL_LOCALES_FROM_VERSION = '2026.10.0';

function versionParts(version: string): number[] {
  return version.replace(/^v/i, '').split('.').map(part => Number.parseInt(part, 10) || 0);
}

function requiredHighlightLocales(version: string): readonly ReleaseHighlightLocale[] {
  const a = versionParts(version);
  const b = versionParts(ALL_LOCALES_FROM_VERSION);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff > 0 ? RELEASE_HIGHLIGHT_LOCALES : LEGACY_RELEASE_HIGHLIGHT_LOCALES;
  }
  return RELEASE_HIGHLIGHT_LOCALES;
}

interface LocalizedReleaseHighlight {
  readonly category: string;
  readonly title: string;
  readonly description: string;
}

type LocalizedReleaseCopy = readonly [
  LocalizedReleaseHighlight,
  LocalizedReleaseHighlight,
  LocalizedReleaseHighlight,
  LocalizedReleaseHighlight,
  LocalizedReleaseHighlight,
];

interface PrimaryHighlightDefinition {
  readonly icon: HighlightIcon;
  readonly docsId?: string;
}

interface SecondaryHighlightDefinition {
  readonly icon: HighlightIcon;
}

type FourSecondaryHighlightDefinitions = readonly [
  SecondaryHighlightDefinition,
  SecondaryHighlightDefinition,
  SecondaryHighlightDefinition,
  SecondaryHighlightDefinition,
];

export interface ReleaseStats {
  readonly daysSincePrevious: number;
  readonly commitsSincePrevious: number;
  readonly addedCodeLines: number;
}

export interface VersionedReleaseHighlights {
  readonly primary: PrimaryHighlightDefinition;
  readonly secondary: FourSecondaryHighlightDefinitions;
  readonly stats: ReleaseStats;
  readonly copy: Readonly<Record<LegacyReleaseHighlightLocale, LocalizedReleaseCopy>> & Partial<Record<ReleaseHighlightLocale, LocalizedReleaseCopy>>;
}

export type ReleaseHighlightCatalog = Readonly<Record<string, VersionedReleaseHighlights>>;

export function defineReleaseHighlightCatalog(catalog: Record<string, VersionedReleaseHighlights>): ReleaseHighlightCatalog {
  return catalog;
}

export interface ReleaseHighlight extends LocalizedReleaseHighlight {
  readonly icon: HighlightIcon;
  readonly docsId?: string;
}

interface PrimaryReleaseHighlight extends ReleaseHighlight, PrimaryHighlightDefinition {}
interface SecondaryReleaseHighlight extends ReleaseHighlight, SecondaryHighlightDefinition {
  readonly docsId?: never;
}
type FourSecondaryReleaseHighlights = readonly [
  SecondaryReleaseHighlight,
  SecondaryReleaseHighlight,
  SecondaryReleaseHighlight,
  SecondaryReleaseHighlight,
];

interface ReleaseHighlights {
  readonly version: string;
  readonly primary: PrimaryReleaseHighlight;
  readonly secondary: FourSecondaryReleaseHighlights;
  readonly stats: ReleaseStats;
}

export const RELEASE_HIGHLIGHT_CATALOG = defineReleaseHighlightCatalog({
  '2026.50.0': {
    primary: { icon: 'tasks', docsId: 'howto-handmatig-plannen' },
    secondary: [{ icon: 'tasks' }, { icon: 'examples' }, { icon: 'library' }, { icon: 'import' }],
    stats: { daysSincePrevious: 15, commitsSincePrevious: 3899, addedCodeLines: 134440 },
    copy: {
      nl: [{"category": "PLANNING", "title": "Plan taken handmatig", "description": "Een handmatige taak houdt zijn datums; opvolgers rekenen er nog steeds vanaf."}, {"category": "TABEL", "title": "Sorteer op de kolomkop", "description": "Klik op een kop om te sorteren, Shift+klik voegt een niveau toe. Een nieuwe layout verbergt voltooid werk."}, {"category": "RAPPORTEN", "title": "Voortgang gewogen naar kosten", "description": "S-curve op werkdagen of kosten, een eigen periode voor de Gantt-afdruk en meer papierformaten."}, {"category": "KALENDERS", "title": "Feestdagen voor tien landen erbij", "description": "Spanje, Italië, Polen, Portugal, Tsjechië, de Noordse landen en Canada."}, {"category": "IMPORT", "title": "Betere import uit MS Project en P6", "description": "Kalenders, taaktypes en WBS uit MS Project XML en P6 XML komen goed binnen."}],
      en: [{"category": "SCHEDULING", "title": "Schedule tasks manually", "description": "A manual task keeps its dates while its successors still calculate from them."}, {"category": "TABLE", "title": "Sort by column header", "description": "Click a header to sort, Shift+click adds a level. A new layout hides completed work."}, {"category": "REPORTS", "title": "Weight progress by cost", "description": "Progress curve by work days or cost, a custom Gantt print period and more paper sizes."}, {"category": "CALENDARS", "title": "Holidays for ten more countries", "description": "Spain, Italy, Poland, Portugal, Czechia, the Nordic countries and Canada."}, {"category": "IMPORT", "title": "Better MS Project and P6 import", "description": "Calendars, task types and WBS from MS Project XML and P6 XML come in correctly."}],
      'pt-BR': [{"category": "PLANEJAMENTO", "title": "Planeje tarefas manualmente", "description": "Uma tarefa manual mantém suas datas e as sucessoras continuam sendo calculadas a partir delas."}, {"category": "TABELA", "title": "Ordene pelo cabeçalho da coluna", "description": "Clique em um cabeçalho para ordenar; Shift+clique adiciona um nível. Um novo esquema oculta o trabalho concluído."}, {"category": "RELATÓRIOS", "title": "Pondere o progresso pelos custos", "description": "Curva de progresso por dias úteis ou custos, período próprio na impressão do Gantt e mais formatos de papel."}, {"category": "CALENDÁRIOS", "title": "Feriados de mais dez países", "description": "Espanha, Itália, Polônia, Portugal, Tchéquia, países nórdicos e Canadá."}, {"category": "IMPORTAÇÃO", "title": "Melhor importação do MS Project e do P6", "description": "Calendários, tipos de tarefa e EAP do MS Project XML e do P6 XML chegam corretamente."}],
    },
  },
  '2026.48.0': {
    primary: { icon: 'relations', docsId: 'howto-relaties-leggen' },
    secondary: [{ icon: 'tasks' }, { icon: 'examples' }, { icon: 'tasks' }, { icon: 'import' }],
    stats: { daysSincePrevious: 6, commitsSincePrevious: 761, addedCodeLines: 39118 },
    copy: {
      nl: [{"category": "RELATIES", "title": "Koppel taken als in MS Project en P6", "description": "Ctrl+F2 koppelt de selectie in de volgorde van de lijst; het rechtsklikmenu wijst voorgangers of opvolgers toe."}, {"category": "DATUMS", "title": "Kies datums in een kalender", "description": "Datumvelden en datumcellen in de tabel openen een kalender met weeknummers."}, {"category": "INSTELLINGEN", "title": "Vind elke instelling", "description": "Zoeken, acht groepen, plaatjes en terugzetten per gewijzigde instelling."}, {"category": "GANTT", "title": "Vouw mijlpalen tot één regel", "description": "Mijlpalen onder elkaar klappen in; eigen werkcategorieën krijgen een eigen kleur."}, {"category": "OPSLAAN", "title": "Opslaan op de achtergrond", "description": "De statusbalk toont de opslagstand en sluiten wacht op een lopende opslag."}],
      en: [{"category": "DEPENDENCIES", "title": "Link tasks as in MS Project and P6", "description": "Ctrl+F2 links the selection in list order; the right-click menu assigns predecessors or successors."}, {"category": "DATES", "title": "Pick dates from a calendar", "description": "Date fields and date cells in the table open a calendar with week numbers."}, {"category": "SETTINGS", "title": "Find every setting", "description": "Search, eight groups, pictures and a reset for each changed setting."}, {"category": "GANTT", "title": "Fold milestones into one row", "description": "Milestone series collapse, and custom work categories get their own colour."}, {"category": "SAVING", "title": "Save in the background", "description": "The status bar shows the save state, and closing waits for a running save."}],
      'pt-BR': [{"category": "RELAÇÕES", "title": "Vincule tarefas como no MS Project e no P6", "description": "Ctrl+F2 vincula a seleção na ordem da lista; o menu de contexto atribui predecessoras ou sucessoras."}, {"category": "DATAS", "title": "Escolha datas em um calendário", "description": "Os campos de data e as células da tabela abrem um calendário com números de semana."}, {"category": "CONFIGURAÇÕES", "title": "Encontre cada configuração", "description": "Pesquisa, oito grupos, imagens e redefinição de cada configuração alterada."}, {"category": "GANTT", "title": "Agrupe marcos em uma linha", "description": "As séries de marcos são recolhidas e as categorias de trabalho próprias têm sua cor."}, {"category": "SALVAMENTO", "title": "Salve em segundo plano", "description": "A barra de status mostra o salvamento e o fechamento espera que ele termine."}],
    },
  },
  '2026.47.0': {
    primary: { icon: 'tasks', docsId: 'howto-rapport-maken-en-afdrukken' },
    secondary: [{ icon: 'library' }, { icon: 'relations' }, { icon: 'tasks' }, { icon: 'import' }],
    stats: { daysSincePrevious: 7, commitsSincePrevious: 712, addedCodeLines: 86292 },
    copy: {
      nl: [{"category": "RAPPORTEN", "title": "Van planning naar papier", "description": "Vijf stappen, layouts, datums bij balken en je eigen lettertype."}, {"category": "KOSTEN", "title": "Ken vaste bedragen toe", "description": "Kostenresources zetten een bedrag op een taak of mijlpaal, zonder uren."}, {"category": "RELATIES", "title": "Bouw en volg de keten", "description": "Voeg meerdere relaties tegelijk toe en spring naar voorgangers en opvolgers."}, {"category": "BEWERKEN", "title": "Haal een taak uit de keten", "description": "Dissolve verbindt de taken ervoor en erna opnieuw."}, {"category": "BETROUWBAARHEID", "title": "Bewaar tijden nauwkeuriger", "description": "Verbeterde IFC-kalenders, taakselectie en kopiëren tussen planningen."}],
      en: [{"category": "REPORTS", "title": "From schedule to paper", "description": "Five steps, layouts, dates beside bars and your own font."}, {"category": "COSTS", "title": "Assign fixed amounts", "description": "Cost resources put an amount on a task or milestone, without hours."}, {"category": "DEPENDENCIES", "title": "Build and follow the chain", "description": "Add several relations together and jump to predecessors and successors."}, {"category": "EDITING", "title": "Remove a task from the chain", "description": "Dissolve reconnects the tasks before and after it."}, {"category": "RELIABILITY", "title": "Preserve times more accurately", "description": "Improved IFC calendars, task selection and copying between schedules."}],
      'pt-BR': [{"category": "RELATÓRIOS", "title": "Do planejamento ao papel", "description": "Cinco passos, layouts, datas junto às barras e sua própria fonte."}, {"category": "CUSTOS", "title": "Atribua valores fixos", "description": "Os recursos de custo atribuem valores a tarefas ou marcos, sem horas."}, {"category": "RELAÇÕES", "title": "Crie e siga a cadeia", "description": "Adicione várias relações e navegue até as predecessoras e sucessoras."}, {"category": "EDIÇÃO", "title": "Retire uma tarefa da cadeia", "description": "Dissolver volta a vincular as tarefas anteriores e posteriores."}, {"category": "CONFIABILIDADE", "title": "Preserve os horários com precisão", "description": "Melhorias nos calendários IFC, na seleção e na cópia entre planejamentos."}],
    },
  },
  '2026.45.0': {
    primary: { icon: 'tasks', docsId: 'uitleg-verschuivingen' },
    secondary: [{ icon: 'examples' }, { icon: 'import' }, { icon: 'library' }, { icon: 'tasks' }],
    stats: { daysSincePrevious: 9, commitsSincePrevious: 835, addedCodeLines: 44904 },
    copy: {
      nl: [{"category": "BEREKENEN", "title": "Zie waarom taken verschuiven", "description": "F5 toont gewijzigde einddatums en hun reden. Open de lijst Verschuivingen of herstel de vorige datums."}, {"category": "VOORTGANG", "title": "Vergelijk het blad met je planning", "description": "Los botsende Excel-wijzigingen op en bekijk geplande en werkelijke voortgang in het S-curverapport."}, {"category": "UITWISSELING", "title": "Exporteer naar Primavera P6", "description": "Probeer experimentele XER-export en krijg duidelijke meldingen over gegevensverlies bij XER en P6 XML."}, {"category": "AI-ASSISTENT", "title": "Claude met en zonder de app", "description": "Eén Desktop-extensie werkt in je open plan of met een eigen planner in de gekozen werkmap."}, {"category": "WERKRUIMTE", "title": "Rustiger beeld, duidelijker bediening", "description": "Neutrale grijstinten, herkenbare baselines en native macOS-menu’s."}],
      en: [{"category": "CALCULATE", "title": "See why tasks move", "description": "F5 shows changed finish dates and their reasons. Open the Shifts list or restore the previous dates."}, {"category": "PROGRESS", "title": "Compare the sheet with your plan", "description": "Resolve conflicting Excel edits and view planned and actual progress in the S-curve report."}, {"category": "INTERCHANGE", "title": "Export to Primavera P6", "description": "Try experimental XER export and see clear loss notices for XER and P6 XML."}, {"category": "AI ASSISTANT", "title": "Claude with or without the app", "description": "One Desktop extension works in your open plan or runs its own planner in the chosen working folder."}, {"category": "WORKSPACE", "title": "Calmer views, clearer controls", "description": "Neutral greys, distinct baselines and native macOS menus."}],
      'pt-BR': [{"category": "CÁLCULO", "title": "Veja por que as tarefas se deslocam", "description": "F5 mostra as datas de término alteradas e os motivos. Abra a lista de deslocamentos ou restaure as datas anteriores."}, {"category": "PROGRESSO", "title": "Compare a planilha com o plano", "description": "Resolva alterações conflitantes do Excel e consulte o progresso previsto e real no relatório de curva S."}, {"category": "INTERCÂMBIO", "title": "Exporte para o Primavera P6", "description": "Experimente a exportação XER experimental, com avisos claros sobre perdas em XER e P6 XML."}, {"category": "ASSISTENTE DE IA", "title": "Claude com ou sem o aplicativo", "description": "Uma extensão do Desktop trabalha no plano aberto ou inicia seu próprio planejador na pasta escolhida."}, {"category": "ÁREA DE TRABALHO", "title": "Modos de exibição mais claros e comandos simples", "description": "Cinzas neutros, linhas de base distintas e menus nativos do macOS."}],
    },
  },
  '2026.44.0': {
    primary: { icon: 'tasks', docsId: 'howto-taak-in-uren-plannen' },
    secondary: [{ icon: 'examples' }, { icon: 'tasks' }, { icon: 'import' }, { icon: 'library' }],
    stats: {"daysSincePrevious": 7, "commitsSincePrevious": 918, "addedCodeLines": 59393},
    copy: {
      nl: [{"category": "PLANNEN", "title": "Dagen en uren op één tijdas", "description": "Plan altijd in uren, gebruik gebroken dagen en laat taken direct op elkaar aansluiten."}, {"category": "BASELINES", "title": "Vergelijk drie baselines", "description": "Toon de actieve baseline en twee eerdere versies samen in de Gantt en op papier."}, {"category": "PRESTATIES", "title": "Minder wachten bij grote plannen", "description": "Gerichte versnellingen voor IFC, de Gantt, resourceweergaven en het zoeken naar relaties."}, {"category": "UITWISSELING", "title": "Behoud duur, rest en lag", "description": "Nauwkeuriger uitwisselen met MS Project en P6, met duidelijkere meldingen bij exportverlies."}, {"category": "HERSTEL", "title": "Veiliger verder werken", "description": "Verbeteringen aan crashherstel, updates en bestandswerk via MCP."}],
      en: [{"category": "SCHEDULING", "title": "Days and hours on one timeline", "description": "Always plan in hours, use fractional days and let tasks follow each other immediately."}, {"category": "BASELINES", "title": "Compare three baselines", "description": "Show the active baseline and two earlier versions together in the Gantt and in print."}, {"category": "PERFORMANCE", "title": "Less waiting with large schedules", "description": "Targeted improvements for IFC, the Gantt, resource views and dependency searches."}, {"category": "INTERCHANGE", "title": "Keep duration, remaining time and lag", "description": "More accurate exchange with MS Project and P6, with clearer notices about export losses."}, {"category": "RECOVERY", "title": "Continue working more safely", "description": "Improvements to crash recovery, updates and file operations through MCP."}],
      'pt-BR': [{"category": "PLANEJAMENTO", "title": "Dias e horas na mesma escala", "description": "Planeje sempre em horas, use frações de dia e encadeie tarefas sem espera."}, {"category": "LINHAS DE BASE", "title": "Compare três linhas de base", "description": "Mostre a linha de base ativa e duas versões anteriores no Gantt e na impressão."}, {"category": "DESEMPENHO", "title": "Menos espera com planos grandes", "description": "Melhorias específicas em IFC, Gantt, modos de exibição de recursos e pesquisa de dependências."}, {"category": "INTERCÂMBIO", "title": "Preserve duração, tempo restante e latência", "description": "Troca mais precisa com MS Project e P6, com avisos mais claros sobre perdas na exportação."}, {"category": "RECUPERAÇÃO", "title": "Continue trabalhando com mais segurança", "description": "Melhorias na recuperação, nas atualizações e nas operações de arquivos via MCP."}],
    },
  },
  '2026.43.0': {
    primary: { icon: 'relations', docsId: 'howto-ai-assistent-koppelen' },
    secondary: [{ icon: 'tasks' }, { icon: 'library' }, { icon: 'import' }, { icon: 'examples' }],
    stats: {"daysSincePrevious": 3, "commitsSincePrevious": 442, "addedCodeLines": 18064},
    copy: {
      nl: [{"category": "MCP", "title": "Koppel Claude Desktop", "description": "Installeer de nieuwe extensie en werk met je open planning vanuit Claude Desktop."}, {"category": "PRESTATIES", "title": "Vlotter met grote planningen", "description": "Open IFC, bereken met F5 en bekijk nivelleervoorstellen efficiënter."}, {"category": "HERSTEL", "title": "Bewaar je herstelkopieën", "description": "Onleesbare of nieuwere herstelopslag blijft beschermd tegen overschrijven en opruimen."}, {"category": "UITWISSELING", "title": "Betrouwbaarder inlezen en rekenen", "description": "Correcties voor IFC, Microsoft Project, voortgangsbladen en externe relaties."}, {"category": "LINUX", "title": "Beter thuis op Linux", "description": "Een AUR-pakket voor Arch Linux en een menu-item met logo voor AppImage."}],
      en: [{"category": "MCP", "title": "Connect Claude Desktop", "description": "Install the new extension and work on your open schedule from Claude Desktop."}, {"category": "PERFORMANCE", "title": "Handle large schedules faster", "description": "Open IFC, recalculate with F5 and review leveling proposals more efficiently."}, {"category": "RECOVERY", "title": "Protect your recovery copies", "description": "Unreadable or newer recovery storage stays protected from overwriting and cleanup."}, {"category": "INTERCHANGE", "title": "More reliable imports and scheduling", "description": "Corrections for IFC, Microsoft Project, progress sheets and external relations."}, {"category": "LINUX", "title": "More at home on Linux", "description": "An AUR package for Arch Linux and a menu entry with an icon for AppImage."}],
      'pt-BR': [{"category": "MCP", "title": "Conecte o Claude Desktop", "description": "Instale a nova extensão e trabalhe no planejamento aberto a partir do Claude Desktop."}, {"category": "DESEMPENHO", "title": "Trabalhe mais rápido com planos grandes", "description": "Abra IFC, recalcule com F5 e consulte propostas de nivelamento com mais eficiência."}, {"category": "RECUPERAÇÃO", "title": "Proteja as cópias de recuperação", "description": "Dados de recuperação ilegíveis ou mais recentes ficam protegidos contra substituição e limpeza."}, {"category": "INTERCÂMBIO", "title": "Importações e cálculos mais confiáveis", "description": "Correções para IFC, Microsoft Project, planilhas de progresso e relações externas."}, {"category": "LINUX", "title": "Mais integrado ao Linux", "description": "Um pacote AUR para Arch Linux e uma entrada de menu com ícone para o AppImage."}],
    },
  },
  '2026.10.0': {
    primary: { icon: 'import', docsId: 'howto-xer-openen' },
    secondary: [{ icon: 'relations' }, { icon: 'tasks' }, { icon: 'examples' }, { icon: 'library' }],
    stats: { daysSincePrevious: 50, commitsSincePrevious: 2882, addedCodeLines: 248901 },
    copy: {
      nl: [{ category: 'P6-IMPORT', title: 'Open Primavera P6-bestanden', description: 'Open .xer direct, elk project in een eigen tab, met de datums zoals P6 ze rekende.' }, { category: 'REKENPROFIELEN', title: 'Reken zoals P6 of MS Project', description: 'Kies een rekenprofiel en zie de datums zoals het andere pakket ze vastlegde.' }, { category: 'TAKEN', title: 'Meer grip op taken', description: 'Kies per taak wat vast staat en splits balken in de Gantt.' }, { category: 'VOORTGANG', title: 'Voortgang via een spreadsheet', description: 'Exporteer en importeer voortgang als CSV of .xlsx.' }, { category: 'RAPPORTEN', title: 'Nieuwe rapporten en layouts', description: 'Resourcediagram, DCMA-controle en layouts met één klik.' }],
      en: [{ category: 'P6 IMPORT', title: 'Open Primavera P6 files', description: 'Open .xer directly, each project in its own tab, with the dates as P6 calculated them.' }, { category: 'CALCULATION PROFILES', title: 'Calculate like P6 or MS Project', description: 'Choose a calculation profile and view the dates as the other package recorded them.' }, { category: 'TASKS', title: 'More control over tasks', description: 'Choose what stays fixed per task and split bars in the Gantt.' }, { category: 'PROGRESS', title: 'Update progress in a spreadsheet', description: 'Export and import progress as CSV or .xlsx.' }, { category: 'REPORTS', title: 'New reports and layouts', description: 'Resource diagram, DCMA check and one-click layouts.' }],
      'pt-BR': [{"category": "IMPORTAR P6", "title": "Abra arquivos do Primavera P6", "description": "Abra .xer diretamente, um projeto por aba, com as datas calculadas pelo P6."}, {"category": "PERFIS DE CÁLCULO", "title": "Calcule como o P6 ou o MS Project", "description": "Escolha um perfil de cálculo e veja as datas como o outro programa as salvou."}, {"category": "TAREFAS", "title": "Mais controle sobre as tarefas", "description": "Escolha o que fica fixo em cada tarefa e divida barras no Gantt."}, {"category": "PROGRESSO", "title": "Progresso por meio de uma planilha", "description": "Exporte e importe o progresso em CSV ou .xlsx."}, {"category": "RELATÓRIOS", "title": "Novos relatórios e layouts", "description": "Diagrama de recursos, verificação DCMA e layouts com um clique."}],
    },
  },
  '2026.9.0': {
    primary: { icon: 'tasks', docsId: 'gids-plannen-wbs' },
    secondary: [{ icon: 'tasks' }, { icon: 'examples' }, { icon: 'import' }, { icon: 'relations' }],
    stats: { daysSincePrevious: 13, commitsSincePrevious: 289, addedCodeLines: 60405 },
    copy: {
      nl: [{ category: 'TAAKRASTER', title: 'Bewerk sneller in één gedeeld taakraster', description: 'Gebruik hetzelfde toegankelijke, instelbare raster in de Gantt- en volledige Tabelweergave.' }, { category: 'PLANNING', title: 'Plan in dagen of uren', description: 'Persoonlijke taaktypen en kalenderbewuste uurduur geven grip op detailplanning.' }, { category: 'RAPPORTEN', title: 'Scherpere rapporten en preview', description: 'Gebruik A2, baselines, werkdagen, balkkleuren en een snellere preview.' }, { category: 'AUTOSAVE', title: 'Echte AutoSave per document', description: 'Gekoppelde bestanden worden automatisch en documentgebonden opgeslagen.' }, { category: 'GANTT', title: 'Navigeer de planning directer', description: 'Gebruik pijltjestoetsen, verticaal verplaatsen en Passend op project.' }],
      en: [{ category: 'TASK GRID', title: 'Edit faster in one shared task grid', description: 'Use the same accessible, configurable grid in the Gantt and full Table view.' }, { category: 'PLANNING', title: 'Plan in days or hours', description: 'Personal task types and calendar-aware hour durations keep detailed plans controlled.' }, { category: 'REPORTS', title: 'Sharper reports and preview', description: 'Use A2, baselines, workday bands, bar colours and a faster preview.' }, { category: 'AUTOSAVE', title: 'Real AutoSave per document', description: 'Linked files are saved automatically for the correct document.' }, { category: 'GANTT', title: 'Navigate the plan more directly', description: 'Use arrow keys, vertical bar moves and Fit to project.' }],
    },
  },
  '2026.8.1': {
    primary: { icon: 'import', docsId: 'gids-msproject-import' },
    secondary: [{ icon: 'library' }, { icon: 'relations' }, { icon: 'tasks' }, { icon: 'examples' }],
    stats: { daysSincePrevious: 2, commitsSincePrevious: 360, addedCodeLines: 45066 },
    copy: {
      nl: [{ category: 'MS PROJECT', title: 'Importeer met de datums uit je planning', description: 'Open MS Project-planningen met behoud van de vastgelegde datums.' }, { category: 'RESOURCEBIBLIOTHEKEN', title: 'Bezetting van resourcebibliotheken', description: 'Zie boekingen in alle geopende projecten.' }, { category: 'RELATIES', title: 'Duidelijkere mijlpaalrelaties', description: 'Bekijk relaties met bruikbare terugkoppeling.' }, { category: 'TAKEN', title: 'Consistente taaktypen', description: 'Nieuwe subtaken nemen het type van hun ouder over.' }, { category: 'VOORBEELDEN', title: 'Rijkere voorbeeldprojecten', description: 'Voorbeelden bevatten nu realistische resourcesets.' }],
      en: [{ category: 'MS PROJECT', title: 'Import with the dates from your plan', description: 'Open MS Project schedules while retaining recorded planning dates.' }, { category: 'RESOURCES', title: 'Resource library occupancy', description: 'See bookings across open projects.' }, { category: 'RELATIONS', title: 'Clearer milestone relations', description: 'Inspect relations with useful feedback.' }, { category: 'TASKS', title: 'Consistent task types', description: 'New child tasks inherit their parent type.' }, { category: 'EXAMPLES', title: 'Richer example projects', description: 'Examples now include realistic resource sets.' }],
    },
  },
});

export function getReleaseHighlightsFromCatalog(catalog: ReleaseHighlightCatalog, version: string, locale = 'en'): ReleaseHighlights | null {
  const normalizedVersion = version.replace(/^v/i, '');
  const release = catalog[normalizedVersion];
  if (!release) return null;
  const copy = release.copy[locale as ReleaseHighlightLocale] ?? release.copy[locale.split('-')[0] as ReleaseHighlightLocale] ?? release.copy.en;
  const [primaryCopy, secondaryOne, secondaryTwo, secondaryThree, secondaryFour] = copy;
  return {
    version: normalizedVersion,
    primary: { ...release.primary, ...primaryCopy },
    secondary: [
      { ...release.secondary[0], ...secondaryOne },
      { ...release.secondary[1], ...secondaryTwo },
      { ...release.secondary[2], ...secondaryThree },
      { ...release.secondary[3], ...secondaryFour },
    ],
    stats: release.stats,
  };
}

export function getReleaseHighlights(version: string, locale = 'en'): ReleaseHighlights | null {
  return getReleaseHighlightsFromCatalog(RELEASE_HIGHLIGHT_CATALOG, version, locale);
}

export function isSafeHighlightIcon(icon: string): icon is HighlightIcon {
  return (HIGHLIGHT_ICONS as readonly string[]).includes(icon);
}

export function isStableReleaseTag(tag: string): boolean {
  return /^v\d+\.\d+\.\d+$/.test(tag);
}

function unexpectedFields(value: unknown, allowed: readonly string[]): string[] {
  return isRecord(value) ? Object.keys(value).filter(key => !allowed.includes(key)) : ['(geen object)'];
}

export function validateReleaseHighlightCatalog(catalog: ReleaseHighlightCatalog, version: string): string[] {
  const normalizedVersion = version.replace(/^v/i, '');
  const release = catalog[normalizedVersion] as unknown;
  const errors: string[] = [];
  if (!isRecord(release)) return [`${normalizedVersion}: versieblok ontbreekt`];

  const topLevelUnexpected = unexpectedFields(release, ['primary', 'secondary', 'stats', 'copy']);
  if (topLevelUnexpected.length) errors.push(`${normalizedVersion}: verboden releasevelden: ${topLevelUnexpected.join(', ')}`);
  const primary = release.primary;
  const secondary = release.secondary;
  const stats = release.stats;
  const copy = release.copy;

  const primaryUnexpected = unexpectedFields(primary, ['icon', 'docsId']);
  if (primaryUnexpected.length) errors.push(`${normalizedVersion}: verboden primary-velden: ${primaryUnexpected.join(', ')}`);
  if (!isRecord(primary) || typeof primary.icon !== 'string' || !isSafeHighlightIcon(primary.icon)) errors.push(`${normalizedVersion}: primary heeft geen veilig pictogram`);
  if (isRecord(primary) && primary.docsId !== undefined && (typeof primary.docsId !== 'string' || primary.docsId.trim() === '')) errors.push(`${normalizedVersion}: primary docsId is leeg of ongeldig`);

  if (!Array.isArray(secondary) || secondary.length !== 4) {
    errors.push(`${normalizedVersion}: verwacht exact 4 secondary highlights`);
  } else {
    secondary.forEach((item, index) => {
      const unexpected = unexpectedFields(item, ['icon']);
      if (unexpected.length) errors.push(`${normalizedVersion}: secondary ${index + 1} heeft verboden velden: ${unexpected.join(', ')}`);
      if (!isRecord(item) || typeof item.icon !== 'string' || !isSafeHighlightIcon(item.icon)) errors.push(`${normalizedVersion}: secondary ${index + 1} heeft geen veilig pictogram`);
    });
  }

  const statsUnexpected = unexpectedFields(stats, ['daysSincePrevious', 'commitsSincePrevious', 'addedCodeLines']);
  if (statsUnexpected.length) errors.push(`${normalizedVersion}: verboden statistiekvelden: ${statsUnexpected.join(', ')}`);
  for (const key of ['daysSincePrevious', 'commitsSincePrevious', 'addedCodeLines']) {
    if (!isRecord(stats) || typeof stats[key] !== 'number' || !Number.isInteger(stats[key]) || stats[key] < 0) errors.push(`${normalizedVersion}: statistiek ${key} ontbreekt of is ongeldig`);
  }

  if (!isRecord(copy)) {
    errors.push(`${normalizedVersion}: locale copy ontbreekt`);
  } else {
    const locales = Object.keys(copy);
    const required = requiredHighlightLocales(normalizedVersion);
    const missing = required.filter(locale => !(locale in copy));
    const extra = locales.filter(locale => !(RELEASE_HIGHLIGHT_LOCALES as readonly string[]).includes(locale));
    if (missing.length) errors.push(`${normalizedVersion}: ontbrekende locales: ${missing.join(', ')}`);
    if (extra.length) errors.push(`${normalizedVersion}: onbekende locales: ${extra.join(', ')}`);
    for (const locale of required) {
      const localizedCopy = copy[locale];
      if (!Array.isArray(localizedCopy) || localizedCopy.length !== 5) {
        errors.push(`${normalizedVersion}: ${locale} verwacht primary plus exact 4 secondary teksten`);
        continue;
      }
      localizedCopy.forEach((item, index) => {
        const unexpected = unexpectedFields(item, ['category', 'title', 'description']);
        if (unexpected.length) errors.push(`${normalizedVersion}: ${locale} kaart ${index + 1} heeft verboden copyvelden: ${unexpected.join(', ')}`);
        for (const key of ['category', 'title', 'description']) {
          if (!isRecord(item) || typeof item[key] !== 'string' || item[key].trim() === '') errors.push(`${normalizedVersion}: ${locale} kaart ${index + 1} mist ${key}`);
        }
      });
    }
  }
  return errors;
}

export function validateReleaseHighlightStats(catalog: ReleaseHighlightCatalog, version: string, measured: ReleaseStats): string[] {
  const normalizedVersion = version.replace(/^v/i, '');
  const configured = catalog[normalizedVersion];
  if (!configured) return [`${normalizedVersion}: versieblok ontbreekt`];
  return (['daysSincePrevious', 'commitsSincePrevious', 'addedCodeLines'] as const)
    .filter(key => configured.stats[key] !== measured[key])
    .map(key => `${normalizedVersion}: ${key}=${configured.stats[key]} komt niet overeen met Git-meting ${measured[key]}`);
}

export function hasLocalizedReleaseContent(version: string): boolean {
  return validateReleaseHighlightCatalog(RELEASE_HIGHLIGHT_CATALOG, version).length === 0;
}
