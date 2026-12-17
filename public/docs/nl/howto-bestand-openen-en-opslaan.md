# Een bestand openen en opslaan

Doel: een project uit een bestand openen en je wijzigingen bewaren.

## Wanneer je dit nodig hebt

Je begint de dag met het project van gisteren, je krijgt een bestand van een collega of uit een ander pakket, of je wilt een tussenstand vastleggen voordat je iets groots aanpast. Wat de app in een bestand bewaart, staat in [Bestanden en formaten](docs://uitleg-bestanden).

## Stappen

### Een bestand openen

1. Kies *Start › Bestand › Openen*, of *Bestand › Openen*, of druk op Ctrl+O (⌘+O op een Mac). De groep *Bestand* staat ook op het tabblad *Tabel*.
2. Kies het bestand. Je opent één bestand per keer. Op de desktop en in browsers met bestandstoegang, zoals Chrome en Edge, toont het venster een lijst met bestandstypen: *All Supported*, *OpenPlanner Files*, *CSV Files*, *XML Files*, *MS Project Files* en *Primavera XER Files*.
3. Het project opent in een nieuw tabblad. Was het huidige tabblad nog leeg en ongewijzigd, dan opent het project daarin.
4. Bij CSV, MS Project XML, Primavera P6 XML, `.mpp` en `.xer` verschijnt standaard een venster met een korte uitleg over dat formaat. Een groen blok zegt wat de app overnam, een amber blok wat niet of maar deels meekwam, en een blauw blok hoe opslaan en terugschrijven werken. *Lees meer* opent de gids over dat formaat. Klik op *Begrepen* om het venster te sluiten. Vink eerst *Niet meer tonen voor …* aan als je deze uitleg voor dat formaat niet meer wilt zien. Je zet hem weer aan in de app-instellingen, in de groep [Meldingen](settings://formatNotices).

Bij een geopend projectbestand (.opn) toont het tabblad de bestandsnaam zonder extensie. Bij een import toont het de projectnaam, met de P6-projectcode als die beschikbaar is.

Open je een bestand dat al in een tabblad open staat, dan opent het opnieuw in een eigen nieuw tabblad. Alleen een dubbelklik in de desktop-app gaat naar het tabblad dat al open staat (zie hieronder).

De app opent projectbestanden (`.opn`), `.csv`, `.xml` (MS Project XML of Primavera P6 XML), `.mpp` en `.xer`. Voor de laatste twee staan aparte stappen in [Een MS Project-bestand (.mpp) openen](docs://howto-mpp-openen) en [Een Primavera P6-bestand (.xer) openen](docs://howto-xer-openen). Een `.ifc`-bestand opent niet meer. Probeer je er toch een te openen, bijvoorbeeld via *Recent*, dan meldt de app: *IFC-bestanden worden niet meer ondersteund. Open een OpenPlanner-project (.opn), of importeer de planning uit MS Project, Primavera P6 of CSV.* Is een projectbestand beschadigd, dan zie je *Dit bestand is geen leesbaar OpenPlanner-project (.opn). Het kan beschadigd zijn.* Een projectbestand van een nieuwere versie van de app geeft *Dit .opn-bestand is gemaakt door een nieuwere versie van OpenPlanner. Open het met een nieuwere versie.*

### Een bestand naar de app slepen

1. Sleep een of meer bestanden vanuit je bestandsbeheer of Finder naar het venster van de app.
2. Tijdens het slepen ligt er een grijze laag over het venster, met *Laat los om te openen* en *Projectbestand of import*.
3. Laat de muisknop los. De app opent de bestanden in sleepvolgorde. Het laatste bestand is daarna het actieve tabblad. Was het huidige tabblad leeg en ongewijzigd, dan opent het eerste bestand daarin.
4. Verschijnt na een bestand de uitleg over zijn formaat, dan opent het volgende bestand pas als je die uitleg sluit met *Begrepen*. Zo krijgt elk bestand zijn eigen uitleg.

Een project met wijzigingen blijft in zijn eigen tabblad staan; slepen vervangt niets. Een gesleept projectbestand (.opn) werkt daarna als een geopend bestand: *Opslaan* schrijft ernaar, behalve in browsers die alleen downloaden, zoals Firefox.

Een bestand in een formaat dat de app niet kent, zoals een `.pdf`, opent niet. Je ziet dan de melding *Niet geopend: tekening.pdf.* De andere bestanden uit dezelfde sleep openen gewoon.

Staat er een venster of vraag open, dan opent slepen niets. Open je een venster terwijl de app een groot bestand nog leest, dan opent dat bestand pas als je het venster sluit. In de browser toont de muisaanwijzer dan een verbodsteken. In de desktopapp verschijnt de melding *Niet geopend: plan.opn. Sluit eerst het venster dat openstaat.*

### Een bestand openen met een dubbelklik (desktopapp)

De installer koppelt `.opn` niet aan de app. Wil je een bestand met een dubbelklik openen, koppel het formaat dan zelf: op Windows met de rechtermuisknop op het bestand, *Openen met* en *Een andere app kiezen*. De app opent het bestand dan zoals bij *Openen*, in een eigen tabblad. Staat de app al open, dan opent het bestand in dat venster. Staat het bestand daar al in een tabblad open, dan gaat de app naar dat tabblad. Dat werkt ook vanaf de opdrachtregel, met het pad als argument.

Staat er bij het starten een venster open, zoals het welkomstvenster, dan opent het bestand zodra je dat venster sluit. Bestaat het bestand niet, of is het een formaat dat de app niet kent, dan zie je de gewone melding en blijft de app open. Een bestand buiten je thuismap kan de app op deze manier nog niet lezen; open het dan met *Openen*.

### Een recent project openen

Kies *Start › Bestand › Recent* en klik op een bestand in de lijst, of kies *Bestand › Recent*. De lijst bewaart maximaal tien bestanden die de app opnieuw kan openen. Downloads en geëxporteerde voortgangsbladen komen er niet bij. Ook hier verschijnt standaard bij CSV, MS Project XML, Primavera P6 XML, `.mpp` en `.xer` de uitleg over het formaat. De desktopapp toont bij elk bestand het pad, een browser alleen de naam.

Wil je een bestand niet meer in de lijst zien, wijs het dan aan en klik op het kruisje rechts ervan. Met *Lijst wissen*, rechts boven de lijst, haal je alle bestanden er in één keer uit. Het bestand zelf blijft staan; alleen de verwijzing in *Recent* verdwijnt. Dat is niet ongedaan te maken.

Kan de app een bestand uit de lijst niet meer lezen, bijvoorbeeld omdat je het verplaatste, dan verdwijnt het zonder melding uit de lijst. In browsers zonder bestandstoegang, zoals Firefox, blijft *Recent* leeg.

### Opslaan

Kies *Start › Bestand › Opslaan* of *Bestand › Opslaan*, of druk op Ctrl+S. Dat werkt als volgt.

1. Kan de app het bestand van je project bijwerken, dan schrijft ze ernaar terug.
2. Heeft het project nog geen bestand, dan stelt de app een naam op `.opn` voor. Op de desktop en in browsers met een opslagvenster kies je waar het bestand komt.
3. Bij lokaal opslaan in Firefox krijg je telkens een download. De eerste keer in een sessie zie je de melding *Opgeslagen als download: 'naam.opn' staat in je downloadmap. Deze browser laat de app niet naar een eigen plek schrijven, dus elke keer opslaan maakt een nieuwe download. In Chrome, Edge of de desktop-app werkt Opslaan hetzelfde bestand gewoon bij.*
4. Weiger je schrijftoegang in Chrome of Edge, dan kun je via het opslagvenster een ander bestand kiezen. Blokkeert de browser ook dat venster, dan downloadt de app een kopie. De eerste keer in een sessie krijg je uitleg met een link naar [Bestanden](docs://uitleg-bestanden).

Tijdens het opslaan staat rechtsonder in de statusbalk *Opslaan…*; je kunt intussen doorwerken. Na het opslaan verdwijnt de markering *Niet opgeslagen*: de stip op het tabblad en de asterisk voor de projectnaam bovenaan. In de statusbalk staat dan *Opgeslagen* met de tijd, bijvoorbeeld *Opgeslagen 14:32*. Wat je tijdens het opslaan nog wijzigde, staat niet in het bestand: daarna staat er weer *Niet opgeslagen*.

### Opslaan onder een andere naam

Kies *Start › Bestand › Opslaan als* of *Bestand › Opslaan als*, of druk op Ctrl+Shift+S. Op de desktop kies je een naam en plek. Dat kan ook in Chrome en Edge. Na opslaan op de gekozen plek schrijft Ctrl+S naar dat bestand. In Firefox krijg je bij lokaal opslaan telkens een download.

### Een project sluiten

Klik op het kruisje van het tabblad, of kies *Bestand › Sluit project*. Heeft het project wijzigingen die je niet opsloeg, dan vraagt de app: *Niet-opgeslagen wijzigingen: 'naam' heeft wijzigingen die nog niet zijn opgeslagen.* Je kiest *Annuleren* (het project blijft open), *Niet opslaan* (het project sluit en je wijzigingen zijn weg) of *Opslaan* (eerst opslaan, dan sluiten). Loopt er nog een opslag, dan wacht het sluiten daarop: in beeld staat *Wordt nog opgeslagen…*, en zodra de opslag klaar is, gaat het sluiten verder. Dat geldt ook voor het afsluiten van de app. Ook het installeren van een update wacht tot de opslag klaar is. Sluit je op de desktop de hele app (met de sluitknop, Alt+F4 of het menu van je besturingssysteem), dan vraagt ze dit voor elk project met wijzigingen; *Annuleren*, of een opslag die mislukt, breekt het afsluiten af. Na zo'n gewone afsluiting ruimt de app de herstelkopieën van die sessie op, zodat het herstelvenster alleen na een echte crash verschijnt. Heeft een project wijzigingen en sluit je het browsertabblad of -venster, dan vraagt de browser om bevestiging.

## Valkuilen en wat de app dan doet

**Het geopende projectbestand bijwerken.** Heeft de app schrijftoegang, dan werkt *Opslaan* het geopende bestand bij. Wil je het origineel houden, kies dan *Opslaan als* en bewaar een kopie.

**Andere formaten worden nooit overschreven.** Een `.csv`, `.xml`, `.mpp` of `.xer` heeft na het openen geen bestand. *Opslaan* schrijft een nieuw projectbestand (.opn) en laat het origineel ongemoeid.

**Een lokaal bestand bewaren in Firefox.** Bij elke druk op Ctrl+S downloadt de app een kopie. De app leidt de naam af van de projectnaam.

**Schrijftoestemming in Chrome en Edge.** De browser kan bij Ctrl+S toestemming vragen om het geopende lokale bestand bij te werken. Weiger je dat, dan probeert de app het opslagvenster te openen.

**Een melding over dubbele id's of relaties die niet meetellen.** Na het openen kan een melding blijven staan. Staat er *Objecten met een dubbel id in dit bestand*, dan kreeg elk dubbel object een eigen id en wijzen verwijzingen naar het eerste exemplaar. Controleer dan relaties en toewijzingen. Staat er *relatie(s) konden niet worden meegerekend*, dan ging het om een relatie die op een samenvattingstaak lag en geen effect heeft, bijvoorbeeld een taak gekoppeld aan zijn eigen samenvatting. Het bestand zelf blijft ongewijzigd. Zie [Relaties leggen](docs://howto-relaties-leggen) voor wat een relatie op een samenvattingstaak doet.

**Opslaan kan mislukken.** Geeft het opslaan zelf een fout, dan meldt de app *Opslaan mislukt*, met de reden erbij. Biedt Chrome of Edge dan een opslagvenster aan, dan verschijnt de melding vóór dat venster. Annuleer je dat venster, dan blijft je project open en als *Niet opgeslagen* gemarkeerd. Lukt het opslaan naar het andere bestand, dan verdwijnt die markering en werkt je project voortaan met dat bestand. Wijzigingen die je tijdens het opslaan nog deed, blijven als *Niet opgeslagen* gemarkeerd. De foutmelding over de eerdere poging blijft staan tot je haar sluit. Mislukt ook de tweede poging, dan toont dezelfde melding de laatste reden.

## Zie ook

- [Bestanden en formaten](docs://uitleg-bestanden): wat de app bij opslaan bewaart en hoe de app formaten behandelt.
- [Automatisch opslaan aanzetten](docs://howto-automatisch-opslaan): de app zelf je bestand laten bijwerken.
- [Exporteren](docs://howto-exporteren): een kopie in een ander formaat maken.
- [Herstellen na een crash](docs://howto-herstellen-na-een-crash): wat je doet als de app niet netjes sloot.
- [Import- en exportformaten](docs://ref-import-exportformaten): per formaat wat meegaat en wat niet.
