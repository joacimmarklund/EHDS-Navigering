/* Kursinnehåll: EHDS – det europeiska hälsodataområdet, förordning (EU) 2025/327.
   Sammanfattningar och övningar är kursmaterial, inte juridisk rådgivning.
   Den autentiska texten finns i EUT L, 2025/327 (se fliken Förordningen). */
window.KURS = {
  title: "EHDS – det europeiska hälsodataområdet",
  subtitle: "En kurs och ett navigeringsverktyg för förordning (EU) 2025/327",
  intro: "Kursen leder dig genom förordningen i tio moduler, från syfte och begrepp till hur du omsätter kraven i en verksamhet. Varje modul har en presentation som du kan läsa eller lyssna på, hänvisningar direkt till artiklarna, frågor för reflektion och en kunskapskontroll.",
  modules: [
    {
      id: 1,
      title: "Varför EHDS? Syfte, bakgrund och struktur",
      time: "45 min",
      goals: [
        "Förklara förordningens två huvudsyften",
        "Beskriva bakgrunden: covid-19, fragmentering och målet för 2030",
        "Hitta i förordningens nio kapitel och fyra bilagor",
        "Förstå förhållandet till dataskyddsförordningen (GDPR)"
      ],
      articles: [1, 105],
      recitals: [1, 2, 3, 7, 8, 26, 115],
      slides: [
        {
          title: "Förordning (EU) 2025/327 i korthet",
          bullets: [
            "Antogs den 11 februari 2025 och publicerades i EUT den 5 mars 2025",
            "En förordning är direkt tillämplig i alla medlemsstater – den behöver inte införlivas i svensk lag",
            "Börjar tillämpas den 26 mars 2027 och införs därefter stegvis fram till 2031 och senare",
            "Omfattar 115 skäl, 105 artiklar i nio kapitel och fyra bilagor"
          ],
          refs: [105],
          notes: "Förordningen om det europeiska hälsodataområdet, ofta förkortad EHDS, antogs i februari 2025. Eftersom det är en förordning gäller den direkt i alla medlemsstater, men den lämnar flera val till nationell rätt. Den börjar tillämpas den 26 mars 2027 och de mest krävande delarna införs stegvis fram till 2031."
        },
        {
          title: "Två huvudsyften",
          bullets: [
            "Primäranvändning: ge fysiska personer bättre åtkomst till och kontroll över sina elektroniska hälsodata i vården",
            "Sekundäranvändning: göra hälsodata tillgängliga för forskning, innovation, beslutsfattande, statistik, utbildning och patientsäkerhet",
            "Inre marknad: gemensamma regler för elektroniska hälsodokumentationssystem (EHR-system)",
            "Allt vilar på gemensamma regler, standarder, infrastrukturer och en styrningsram (artikel 1)"
          ],
          refs: [1, 2],
          notes: "Artikel 1 beskriver vad förordningen gör. Den första pelaren handlar om primäranvändning, alltså användning av hälsodata i den vård som ges till personen själv. Den andra pelaren är sekundäranvändning, där data återanvänds för andra ändamål som forskning och beslutsfattande. Den tredje delen skapar en inre marknad för journalsystem genom gemensamma krav."
        },
        {
          title: "Bakgrund: varför behövs EHDS?",
          bullets: [
            "Covid-19 visade behovet av snabb tillgång till hälsodata av god kvalitet (skäl 2–3)",
            "Medlemsstaternas lösningar är fragmenterade och svåra att koppla ihop (skäl 7)",
            "Patienter som rör sig över gränser behöver kunna ta med sina data (skäl 6)",
            "Målet i det digitala decenniet: alla unionsmedborgare ska ha tillgång till sin elektroniska hälsodokumentation senast 2030 (skäl 26)"
          ],
          refs: [],
          recitals: [2, 3, 6, 7, 26],
          notes: "Skälen i början av förordningen förklarar varför den behövs. Pandemin visade att lösningar för att dela hälsodata ofta var nödlösningar. Medlemsstaterna har byggt sina system på olika sätt, vilket gör det svårt för både patienter och forskare att använda data över gränserna. EHDS bidrar också till målet att alla EU-medborgare ska ha tillgång till sin e-journal senast 2030."
        },
        {
          title: "Förhållandet till GDPR",
          bullets: [
            "EHDS bygger på dataskyddsförordningen och kompletterar den – den ersätter den inte (skäl 8–9)",
            "Rätten till tillgång enligt GDPR finns kvar, men EHDS ger en snabbare och kostnadsfri digital väg",
            "Tillsynsmyndigheterna enligt GDPR övervakar individens rättigheter i artiklarna 3 och 5–10 (artikel 22)",
            "För sekundäranvändning ger EHDS en rättslig grund och skyddsåtgärder (skäl 52)"
          ],
          refs: [1, 22, 65],
          recitals: [8, 9, 52],
          notes: "En vanlig fråga är hur EHDS förhåller sig till GDPR. Svaret är att EHDS kompletterar GDPR. Rättigheterna enligt GDPR finns kvar, men EHDS lägger till rättigheter som är specifika för hälsodata, till exempel omedelbar och kostnadsfri tillgång via en e-tjänst. För sekundäranvändning skapar EHDS en gemensam rättslig ram med skyddsåtgärder."
        },
        {
          title: "Förordningens struktur",
          bullets: [
            "Kapitel I: Allmänna bestämmelser (artikel 1–2)",
            "Kapitel II: Primäranvändning (artikel 3–24)",
            "Kapitel III: EHR-system och hälsoapplikationer (artikel 25–49)",
            "Kapitel IV: Sekundäranvändning (artikel 50–81)",
            "Kapitel V–IX: Kompletterande åtgärder, styrning, delegering, övrigt och tillämpning (artikel 82–105)",
            "Bilaga I–IV: prioriterade datakategorier, väsentliga krav, teknisk dokumentation och EU-försäkran"
          ],
          refs: [],
          notes: "Förordningen är logiskt uppbyggd. Kapitel två handlar om primäranvändning, kapitel tre om journalsystem och appar, och kapitel fyra om sekundäranvändning. De sista kapitlen samlar styrning, sanktioner och tidplanen. Använd fliken Förordningen för att bläddra i strukturen."
        },
        {
          title: "Vad omfattas inte?",
          bullets: [
            "Verksamhet som inte omfattas av unionsrätten (artikel 1.9 a)",
            "Brottsbekämpning: förordningen ger inget bemyndigande för sekundäranvändning för brottsbekämpande ändamål (artikel 1.9 b, skäl 63)",
            "Programvara för allmänna ändamål, till exempel ordbehandlare, räknas inte som EHR-system (artikel 25.2, skäl 38)",
            "Befintliga avtal om tillgång till data för sekundäranvändning påverkas inte (artikel 1.8)"
          ],
          refs: [1, 25],
          recitals: [38, 63],
          notes: "Det är lika viktigt att veta vad förordningen inte gäller. Den gäller till exempel inte brottsbekämpning, och den gör inte vanlig kontorsprogramvara till journalsystem bara för att den används i vården."
        }
      ],
      reflect: [
        "Vilka av förordningens tre delar – primäranvändning, EHR-marknaden och sekundäranvändning – påverkar din organisation mest?",
        "Var finns hälsodata i din verksamhet i dag, och vem kontrollerar åtkomsten?"
      ],
      quiz: [
        { q: "Från vilket datum ska förordningen som huvudregel tillämpas?", opts: ["5 mars 2025", "26 mars 2027", "26 mars 2029", "1 januari 2030"], a: 1, why: "Artikel 105: förordningen ska tillämpas från och med den 26 mars 2027, med stegvis tillämpning av vissa delar." },
        { q: "Vad avses med primäranvändning?", opts: ["Användning av hälsodata för forskning", "Behandling av hälsodata för att ge vård till den person som data avser", "Försäljning av hälsodata", "Statistikproduktion"], a: 1, why: "Artikel 2.2 d definierar primäranvändning som behandling för tillhandahållande av hälso- och sjukvård till den person som data avser." },
        { q: "Hur förhåller sig EHDS till GDPR?", opts: ["EHDS ersätter GDPR för hälsodata", "EHDS kompletterar GDPR och rättigheterna enligt GDPR finns kvar", "GDPR gäller inte längre i vården", "De har inget med varandra att göra"], a: 1, why: "Skäl 8–9 och artikel 1.2 a: EHDS specificerar och kompletterar rättigheterna i GDPR." },
        { q: "Vilket kapitel handlar om sekundäranvändning?", opts: ["Kapitel II", "Kapitel III", "Kapitel IV", "Kapitel VI"], a: 2, why: "Kapitel IV (artikel 50–81) reglerar sekundäranvändning." }
      ]
    },
    {
      id: 2,
      title: "Nyckelbegrepp",
      time: "45 min",
      goals: [
        "Skilja på elektroniska hälsodata med och utan personuppgifter",
        "Förklara skillnaden mellan elektronisk hälsodokumentation och EHR-system",
        "Känna igen rollerna hälsodatainnehavare och hälsodataanvändare",
        "Förstå vad de harmoniserade programvarukomponenterna är"
      ],
      articles: [2],
      slides: [
        {
          title: "Hälsodata – med och utan personuppgifter",
          bullets: [
            "Elektroniska hälsodata med personuppgifter: uppgifter om hälsa och genetiska uppgifter i elektroniskt format (artikel 2.2 a)",
            "Elektroniska hälsodata utan personuppgifter: anonymiserade data eller data som aldrig avsett en person (artikel 2.2 b)",
            "Elektroniska hälsodata: båda kategorierna tillsammans (artikel 2.2 c)",
            "Många definitioner hämtas från GDPR, patientrörlighetsdirektivet och dataförvaltningsakten (artikel 2.1)"
          ],
          refs: [2],
          notes: "Förordningen skiljer noga på hälsodata med och utan personuppgifter. Data som har anonymiserats så att de inte längre avser en identifierbar person räknas som data utan personuppgifter. Många grundbegrepp, som personuppgift och pseudonymisering, hämtas direkt från GDPR."
        },
        {
          title: "Primär- och sekundäranvändning",
          bullets: [
            "Primäranvändning: vård till den person som data avser, inklusive förskrivning och utlämnande av läkemedel samt relevanta sociala och administrativa tjänster (artikel 2.2 d)",
            "Sekundäranvändning: behandling för ändamålen i kapitel IV, utöver de ursprungliga ändamålen (artikel 2.2 e)",
            "Samma data kan alltså användas på två helt olika sätt, med olika regler"
          ],
          refs: [2, 53],
          notes: "Skillnaden mellan primär- och sekundäranvändning är grunden för hela förordningen. Ett labbsvar används primärt när läkaren behandlar patienten. Samma labbsvar kan senare användas sekundärt, till exempel i ett forskningsprojekt, men då gäller reglerna i kapitel fyra."
        },
        {
          title: "Dokumentation och system",
          bullets: [
            "Elektronisk hälsodokumentation: uppsättningen hälsodata om en person som samlats i vården (artikel 2.2 j)",
            "EHR-system: programvara som lagrar, förmedlar, exporterar, importerar, konverterar, redigerar eller visar data i de prioriterade kategorierna (artikel 2.2 k)",
            "Hälsoapplikation: programvara som en fysisk person använder för hälsodata för andra ändamål än hälso- och sjukvård (artikel 2.2 ab)",
            "Ibruktagande: när ett EHR-system första gången används för sitt avsedda ändamål i unionen (artikel 2.2 l)"
          ],
          refs: [2],
          notes: "Lägg märke till skillnaden mellan dokumentationen, alltså själva journalinnehållet, och systemet som hanterar den. Ett EHR-system enligt förordningen är definierat utifrån funktion och utifrån att det hanterar de prioriterade datakategorierna."
        },
        {
          title: "De två harmoniserade programvarukomponenterna",
          bullets: [
            "Europeisk programvarukomponent för interoperabilitet: tar emot och lämnar ut data i det europeiska utbytesformatet (artikel 2.2 n)",
            "Europeisk programvarukomponent för loggning: loggar vem som haft åtkomst till prioriterade data (artikel 2.2 o)",
            "Komponenterna ska vara fristående från varandra",
            "Det är dessa komponenter som självbedöms och CE-märks enligt kapitel III"
          ],
          refs: [2, 25],
          notes: "Kapitel tre reglerar inte hela journalsystemet. Det reglerar två komponenter: en för interoperabilitet och en för loggning. De måste uppfylla de väsentliga kraven i bilaga två."
        },
        {
          title: "Aktörer i sekundäranvändning",
          bullets: [
            "Hälsodatainnehavare: aktörer inom vård och omsorg, forskning, apputveckling m.fl. som har rätt eller skyldighet att behandla hälsodata (artikel 2.2 t)",
            "Hälsodataanvändare: den som beviljats laglig tillgång genom datatillstånd eller beviljad begäran (artikel 2.2 u)",
            "Datatillstånd: administrativt beslut från ett organ för tillgång till hälsodata (artikel 2.2 v)",
            "Dataset, datasetkatalog och datakvalitets- och funktionalitetsmärkning (artikel 2.2 w–aa)"
          ],
          refs: [2, 50, 55, 68],
          notes: "I sekundäranvändning finns tre centrala roller. Hälsodatainnehavaren har data. Organet för tillgång till hälsodata prövar ansökningar och utfärdar datatillstånd. Hälsodataanvändaren är den som till slut får använda data, alltid enligt villkoren i tillståndet."
        },
        {
          title: "Tjänster för tillgång",
          bullets: [
            "Tjänst för tillgång till elektroniska hälsodata: portal eller app för den enskilde (artikel 2.2 h)",
            "Tjänst för tillgång för hälso- och sjukvårdspersonal: stöds av ett EHR-system och ger personal åtkomst till data om patienter under deras behandling (artikel 2.2 i)",
            "Allvarlig incident och risk definieras för marknadskontrollen (artikel 2.2 q–r)"
          ],
          refs: [2, 4, 12],
          notes: "Förordningen talar om två slags tjänster för tillgång: en för invånaren och en för vårdpersonalen. I Sverige är det naturligt att tänka på patientportaler respektive vårdens system för sammanhållen journalföring, men vilka lösningar som används bestäms nationellt."
        }
      ],
      reflect: [
        "Vilka av definitionerna i artikel 2 är mest relevanta för de system du arbetar med?",
        "Finns det programvara i din verksamhet där det är oklart om den är ett EHR-system enligt artikel 2.2 k?"
      ],
      quiz: [
        { q: "Vilka två komponenter harmoniseras för EHR-system?", opts: ["Säkerhet och användarvänlighet", "Interoperabilitet och loggning", "Lagring och arkivering", "Fakturering och schemaläggning"], a: 1, why: "Artikel 1.2 b och 2.2 n–o: den europeiska komponenten för interoperabilitet och den europeiska komponenten för loggning." },
        { q: "Vad är ett datatillstånd?", opts: ["Ett avtal mellan forskare och patient", "Ett administrativt beslut som ger en hälsodataanvändare tillgång till vissa data för vissa ändamål", "En certifiering av ett journalsystem", "En rätt för patienten att se sina data"], a: 1, why: "Artikel 2.2 v." },
        { q: "Vad räknas som elektroniska hälsodata utan personuppgifter?", opts: ["Pseudonymiserade data", "Anonymiserade data och data som aldrig avsett en registrerad", "Data i pappersjournaler", "Data som lagras utanför EU"], a: 1, why: "Artikel 2.2 b. Pseudonymiserade data är fortfarande personuppgifter." },
        { q: "Vem är hälsodataanvändare?", opts: ["Varje vårdgivare", "Den som har beviljats laglig tillgång till hälsodata för sekundäranvändning", "Patienten", "Kommissionen"], a: 1, why: "Artikel 2.2 u." }
      ]
    },
    {
      id: 3,
      title: "Primäranvändning I: individens rättigheter",
      time: "60 min",
      goals: [
        "Redogöra för rätten till omedelbar och kostnadsfri tillgång",
        "Beskriva rätten att föra in information, begära rättelse och flytta data",
        "Förklara rätten att begränsa åtkomst och få information om åtkomst",
        "Förstå medlemsstaternas möjlighet till opt-out för primäranvändning"
      ],
      articles: [3, 4, 5, 6, 7, 8, 9, 10, 18],
      slides: [
        {
          title: "Rätt till tillgång (artikel 3)",
          bullets: [
            "Gäller minst de prioriterade kategorierna i artikel 14",
            "Tillgång omedelbart efter registrering, kostnadsfritt och i en lättläst, konsoliderad och tillgänglig form",
            "Rätt att ladda ned en elektronisk kopia i det europeiska utbytesformatet",
            "Medlemsstaterna får fördröja tillgången en begränsad tid av patientsäkerhets- eller etiska skäl (artikel 3.3)"
          ],
          refs: [3, 14, 15],
          recitals: [9, 10],
          notes: "Artikel tre är kärnan i individens rättigheter. Tillgången ska ges omedelbart och utan kostnad, och personen ska kunna ladda ned sina data i det europeiska formatet. Skäl tio förklarar varför fördröjning kan vara befogad, till exempel när ett allvarligt besked bör ges av vårdpersonal i ett möte i stället för i en app."
        },
        {
          title: "Tjänster för tillgång och fullmakter (artikel 4)",
          bullets: [
            "Medlemsstaterna ska inrätta en eller flera tjänster för tillgång – nationellt, regionalt eller lokalt",
            "Fullmaktstjänster: ge andra personer tillgång, och låta rättsliga företrädare agera",
            "Fullmaktstjänsterna ska vara interoperabla mellan medlemsstaterna",
            "Tjänsterna ska vara tillgängliga för personer med funktionsnedsättning och låg digital kompetens"
          ],
          refs: [4],
          recitals: [20, 21],
          notes: "För att rättigheterna ska gå att använda i praktiken måste det finnas tjänster. Artikel fyra kräver tjänster för tillgång och fullmaktstjänster, så att till exempel en anhörig kan hjälpa till. Tjänsterna ska vara kostnadsfria och tillgängliga."
        },
        {
          title: "Föra in information och begära rättelse (artikel 5–6)",
          bullets: [
            "Personen får föra in egen information, som ska vara tydligt markerad som patientens",
            "Personen får inte ändra data som förts in av hälso- och sjukvårdspersonal",
            "Rättelse kan begäras online enligt artikel 16 i GDPR",
            "Den personuppgiftsansvarige kontrollerar uppgifterna, vid behov med relevant vårdpersonal"
          ],
          refs: [5, 6],
          recitals: [12, 13],
          notes: "Invånaren kan komplettera sin dokumentation, till exempel med egna mätvärden. Det måste dock framgå tydligt vem som har fört in vad, eftersom patientens uppgifter inte har samma kliniska värde som vårdens. Felaktiga uppgifter kan rättas via en enkel digital begäran."
        },
        {
          title: "Dataportabilitet (artikel 7)",
          bullets: [
            "Ge en annan vårdgivare tillgång till data, eller begära överföring – omedelbart och kostnadsfritt",
            "Vårdgivaren eller systemleverantören får inte hindra överföringen",
            "Mellan medlemsstater sker överföringen i det europeiska formatet via MinHälsa@EU",
            "Överföring till social trygghet eller ersättningssystem kan begäras, men bara i en riktning"
          ],
          refs: [7, 15, 23],
          recitals: [14, 15],
          notes: "Artikel sju går längre än GDPR:s regler om dataportabilitet. Personen kan låta data följa med till en ny vårdgivare, även i ett annat land. Mottagande vårdgivare ska godta och kunna läsa data i det europeiska formatet."
        },
        {
          title: "Begränsa åtkomst och få insyn (artikel 8–9)",
          bullets: [
            "Personen får begränsa vårdpersonalens åtkomst till hela eller delar av sina data",
            "Personen ska informeras om att begränsningen kan påverka vården",
            "Att en begränsning finns ska inte synas för vårdgivaren",
            "Rätt att få veta vem som haft åtkomst, när och till vilka data – tillgängligt minst tre år"
          ],
          refs: [8, 9, 11],
          recitals: [16, 17],
          notes: "Personen kan välja att dölja känsliga delar, till exempel uppgifter om psykisk hälsa. Begränsningen kan i nödsituationer hävas enligt artikel elva, och den åtkomsten ska loggas. Artikel nio ger rätt till insyn i vem som har tittat på ens data."
        },
        {
          title: "Opt-out för primäranvändning (artikel 10)",
          bullets: [
            "Medlemsstaterna FÅR ge personer rätt att motsätta sig åtkomst via tjänsterna",
            "Utövandet ska vara reversibelt",
            "Medlemsstaten fastställer skyddsåtgärder och får tillåta åtkomst för att skydda grundläggande intressen",
            "Inga avgifter för delning eller åtkomst får tas ut av den registrerade (artikel 18)"
          ],
          refs: [10, 18],
          recitals: [18],
          notes: "Rätten att motsätta sig primäranvändning är frivillig för medlemsstaterna. Om ett land inför den måste det gå att ångra sig. Notera skillnaden mot artikel sjuttioett, där rätten att motsätta sig sekundäranvändning är obligatorisk."
        }
      ],
      reflect: [
        "Vilka processer i en vårdverksamhet påverkas av att patienten kan se data omedelbart efter registrering?",
        "Hur bör information om risker med att begränsa åtkomst utformas för att vara begriplig?"
      ],
      quiz: [
        { q: "När ska personen få tillgång till sina prioriterade data enligt artikel 3?", opts: ["Inom en månad", "Omedelbart efter registrering, i den mån det är tekniskt genomförbart", "Efter läkarens godkännande i varje enskilt fall", "Inom tre år"], a: 1, why: "Artikel 3.1." },
        { q: "Får patienten ändra data som vårdpersonal har fört in?", opts: ["Ja, alltid", "Nej, men patienten kan föra in egen information och begära rättelse", "Ja, efter godkännande från IMY", "Bara om data är äldre än tre år"], a: 1, why: "Artikel 5 och 6." },
        { q: "Hur länge ska information om åtkomst vara tillgänglig?", opts: ["Minst ett år", "Minst tre år", "Minst tio år", "Tills patienten avlider"], a: 1, why: "Artikel 9.2." },
        { q: "Är rätten att motsätta sig primäranvändning obligatorisk för medlemsstaterna?", opts: ["Ja", "Nej, den är frivillig", "Bara för genetiska data", "Bara för minderåriga"], a: 1, why: "Artikel 10.1: medlemsstaternas lagstiftning får föreskriva en sådan rätt." }
      ]
    },
    {
      id: 4,
      title: "Primäranvändning II: vården, formatet och MinHälsa@EU",
      time: "60 min",
      goals: [
        "Redogöra för vårdpersonalens tillgång och vårdgivarnas registreringsskyldighet",
        "Lista de sex prioriterade datakategorierna",
        "Förklara det europeiska formatet för utbyte av elektronisk hälsodokumentation",
        "Beskriva myndigheter för digital hälsa och infrastrukturen MinHälsa@EU"
      ],
      articles: [11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24],
      annexes: ["I"],
      slides: [
        {
          title: "Vårdpersonalens tillgång (artikel 11–12)",
          bullets: [
            "Tillgång till relevanta och nödvändiga data om patienter under behandling – oavsett medlemsstat",
            "Medlemsstaterna bestämmer vilka kategorier olika yrkesgrupper får se",
            "Vid behandling i annan medlemsstat gäller den behandlande medlemsstatens regler",
            "Tjänsterna ska vara kostnadsfria och kräva godkänd elektronisk identifiering"
          ],
          refs: [11, 12],
          recitals: [19, 22],
          notes: "Vårdpersonal ska kunna få tillgång till de data som behövs, även när patienten kommer från ett annat land. Principen om uppgiftsminimering gäller, och nationell rätt avgör vilka yrkesgrupper som får se vad."
        },
        {
          title: "Registrering och datakvalitet (artikel 13)",
          bullets: [
            "Vårdgivare ska registrera relevanta data i de prioriterade kategorierna elektroniskt i ett EHR-system",
            "Dokumentationen ska visa vem som registrerade, vilken vårdgivare och när",
            "Kommissionen fastställer datakvalitetskrav – semantik, enhetlighet, korrekthet och fullständighet – senast 26 mars 2027",
            "Vid vård i annan medlemsstat registreras patientens identitetsuppgifter från försäkringsmedlemsstaten"
          ],
          refs: [13],
          recitals: [27],
          notes: "Artikel tretton gör elektronisk registrering till en skyldighet för de prioriterade kategorierna. Det är en viktig förutsättning för att resten av förordningen ska fungera. Kraven på datakvalitet kommer genom genomförandeakter."
        },
        {
          title: "Sex prioriterade kategorier (artikel 14, bilaga I)",
          bullets: [
            "a) Patientöversikter",
            "b) Elektroniska recept",
            "c) Elektroniska expedieringar",
            "d) Bilddiagnostiska undersökningar och relaterade rapporter",
            "e) Resultat av medicinska undersökningar, inklusive laboratorieresultat",
            "f) Utskrivningsrapporter"
          ],
          refs: [14, 105],
          annexes: ["I"],
          notes: "Förordningen prioriterar sex kategorier. De tre första, patientöversikt, e-recept och e-expediering, införs från mars 2029. De tre andra, bilddiagnostik, undersökningsresultat och utskrivningsrapporter, införs från mars 2031. Bilaga ett beskriver innehållet, och patientöversikten har arton delar."
        },
        {
          title: "Europeiskt format för utbyte (artikel 15)",
          bullets: [
            "Kommissionen fastställer formatet genom genomförandeakter senast 26 mars 2027",
            "Omfattar harmoniserade dataset, kodsystem och värden samt tekniska interoperabilitetsspecifikationer",
            "Ska vara maskinläsbart och stödja både strukturerade och ostrukturerade data",
            "Mottagaren ska godta formatet och kunna läsa data"
          ],
          refs: [15, 36],
          recitals: [26],
          notes: "Det europeiska formatet för utbyte av elektronisk hälsodokumentation bygger på kommissionens rekommendation från 2019. Formatet är navet som binder ihop individens rättigheter, journalsystemens krav och den gränsöverskridande infrastrukturen."
        },
        {
          title: "Myndigheter för digital hälsa (artikel 19–22)",
          bullets: [
            "Varje medlemsstat utser en eller flera myndigheter för digital hälsa senast 26 mars 2027",
            "Uppgifter: tekniska lösningar, information, formatets genomförande, marknadskontroll, samverkan",
            "Verksamhetsrapport vartannat år (artikel 20)",
            "Klagomål kan lämnas till myndigheten; rättighetsfrågor går vidare till dataskyddsmyndigheten (artikel 21–22)"
          ],
          refs: [19, 20, 21, 22],
          recitals: [30, 32],
          notes: "Myndigheten för digital hälsa ansvarar för genomförandet av kapitel två på nationell nivå. Den ska vara oberoende, undvika intressekonflikter och samarbeta med bland annat dataskyddsmyndigheten. Vilken myndighet som utses är ett nationellt beslut."
        },
        {
          title: "MinHälsa@EU (artikel 23–24)",
          bullets: [
            "Central interoperabilitetsplattform som kommissionen inrättar",
            "Varje medlemsstat utser en nationell kontaktpunkt för digital hälsa",
            "Alla vårdgivare ska vara anslutna till den nationella kontaktpunkten",
            "Apotek ska kunna expediera e-recept från andra medlemsstater",
            "Kontaktpunkterna är gemensamt personuppgiftsansvariga; kommissionen är personuppgiftsbiträde"
          ],
          refs: [23, 24],
          recitals: [33, 34, 35],
          notes: "MinHälsa@EU är infrastrukturen för gränsöverskridande primäranvändning. Den fanns tidigare på frivillig basis och blir nu obligatorisk. Kompletterande tjänster, som vaccinationskort, kan också erbjudas via plattformen."
        }
      ],
      reflect: [
        "Vilka av de prioriterade kategorierna registreras redan strukturerat i dina system, och vilka gör det inte?",
        "Vad krävs för att en vårdgivare ska kunna ta emot och läsa data i det europeiska formatet?"
      ],
      quiz: [
        { q: "Vilken av följande är INTE en prioriterad kategori enligt artikel 14?", opts: ["Patientöversikter", "Utskrivningsrapporter", "Vårdens fakturor", "Elektroniska recept"], a: 2, why: "Artikel 14.1 listar sex kategorier; fakturor ingår inte." },
        { q: "Vilka regler gäller för vilka data personalen får se när en patient behandlas i en annan medlemsstat?", opts: ["Försäkringsmedlemsstatens", "Den behandlande medlemsstatens", "Kommissionens", "Patientens egna val"], a: 1, why: "Artikel 11.4." },
        { q: "Vem ska vara ansluten till den nationella kontaktpunkten för digital hälsa?", opts: ["Endast universitetssjukhus", "Alla vårdgivare", "Endast apotek", "Endast privata vårdgivare"], a: 1, why: "Artikel 23.5." },
        { q: "Hur ofta ska myndigheter för digital hälsa publicera en verksamhetsrapport?", opts: ["Varje år", "Vartannat år", "Vart femte år", "Aldrig"], a: 1, why: "Artikel 20." }
      ]
    },
    {
      id: 5,
      title: "EHR-system och hälsoapplikationer",
      time: "75 min",
      goals: [
        "Förklara självbedömningen och CE-märkningen av EHR-system",
        "Beskriva tillverkares, importörers och distributörers skyldigheter",
        "Redogöra för de väsentliga kraven i bilaga II",
        "Förstå marknadskontrollen och märkningen av hälsoappar"
      ],
      articles: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
      annexes: ["II", "III", "IV"],
      slides: [
        {
          title: "Vad regleras – och vad inte? (artikel 25–29)",
          bullets: [
            "EHR-system ska innehålla de två harmoniserade programvarukomponenterna",
            "Egenutvecklade system och system som erbjuds som tjänst (SaaS) räknas som ibruktagna (artikel 26.2)",
            "Medicintekniska produkter och AI-system med hög risk som hävdar interoperabilitet ska uppfylla bilaga II (artikel 27)",
            "Vilseledande påståenden om funktion, interoperabilitet och säkerhet är förbjudna (artikel 28)",
            "Medlemsstaterna får ha egna regler för upphandling och finansiering (artikel 29)"
          ],
          refs: [25, 26, 27, 28, 29],
          recitals: [36, 38, 42, 44],
          notes: "Kapitel tre gäller alla EHR-system som släpps ut på marknaden eller tas i bruk, även system som en vårdgivare utvecklar själv. För egenutvecklade system gäller kraven från mars 2031. Medicintekniska produkter och AI-system omfattas om de påstår att de är interoperabla med journalsystem."
        },
        {
          title: "Självbedömning i stället för certifiering",
          bullets: [
            "Tillverkaren visar själv att kraven är uppfyllda – ingen tredjepartscertifiering på EU-nivå (skäl 39)",
            "Teknisk dokumentation enligt bilaga III (artikel 37)",
            "Test i en europeisk digital testmiljö före utsläppande (artikel 40)",
            "EU-försäkran om överensstämmelse enligt bilaga IV och CE-märkning (artikel 39, 41)",
            "Registrering i EU-databasen (artikel 49)"
          ],
          refs: [37, 39, 40, 41, 49],
          annexes: ["III", "IV"],
          recitals: [39, 40],
          notes: "Förordningen väljer självbedömning för att inte skapa onödig börda. Tillverkaren upprättar teknisk dokumentation, testar i en digital testmiljö som kommissionen utvecklar med öppen källkod och medlemsstaterna driver, skriver en EU-försäkran och CE-märker produkten."
        },
        {
          title: "Väsentliga krav (bilaga II)",
          bullets: [
            "Allmänna krav: avsedd prestanda, patientsäkerhet och tillförlitlig samverkan med andra produkter",
            "Interoperabilitet: lämna ut och ta emot data i det europeiska formatet; tillräcklig detaljnivå vid inmatning",
            "Inga funktioner som hindrar behörig åtkomst eller export för att byta system (punkt 2.5–2.6)",
            "Säkerhet och loggning: identifiering av personal; logg över vem, vilken patient, vilka kategorier, när och datakälla"
          ],
          refs: [30, 36],
          annexes: ["II"],
          notes: "Bilaga två innehåller de väsentliga kraven. Särskilt viktigt är förbudet mot funktioner som låser in data. Ett system ska inte göra det onödigt svårt att exportera data för att byta leverantör. Loggningskraven gör det möjligt att uppfylla individens rätt till insyn enligt artikel nio."
        },
        {
          title: "Ekonomiska aktörer (artikel 30–35)",
          bullets: [
            "Tillverkare: uppfylla kraven, dokumentation, försäkran, CE-märkning, korrigerande åtgärder, klagomålskanaler",
            "Dokumentation och försäkran sparas i tio år; källkod kan behöva visas på motiverad begäran",
            "Auktoriserad representant krävs för tillverkare utanför EU",
            "Importörer och distributörer har kontrollskyldigheter; den som ändrar eller märker om systemet kan bli tillverkare (artikel 34)"
          ],
          refs: [30, 31, 32, 33, 34, 35],
          recitals: [45],
          notes: "Skyldigheterna följer varje aktörs roll i leveranskedjan. En viktig regel finns i artikel trettiofyra: den som ändrar ett system så att överensstämmelsen påverkas, eller säljer det under eget namn, anses vara tillverkare."
        },
        {
          title: "Marknadskontroll (artikel 43–46)",
          bullets: [
            "Marknadskontrollförordningen (EU) 2019/1020 tillämpas",
            "Myndigheten för digital hälsa kan vara marknadskontrollmyndighet, utan intressekonflikter",
            "Allvarliga incidenter rapporteras snarast och senast tre dagar efter kännedom (artikel 44.7)",
            "Bristande överensstämmelse kan leda till förbud, återkallelse och unionens skyddsförfarande"
          ],
          refs: [43, 44, 45, 46],
          recitals: [47, 48],
          notes: "Marknadskontrollen följer de vanliga EU-reglerna för produkter. Tillverkare ska rapportera allvarliga incidenter senast tre dagar efter att de fått kännedom om dem."
        },
        {
          title: "Hälsoapplikationer (artikel 47–48)",
          bullets: [
            "Appar som hävdar interoperabilitet med EHR-system ska ha en märkning som tillverkaren utfärdar",
            "Märkningen anger datakategorier, gemensamma specifikationer och giltighetstid – högst tre år",
            "Interoperabilitet får inte innebära automatisk delning av data till EHR-systemet",
            "Delning sker bara med personens samtycke och personen väljer vilka kategorier som delas"
          ],
          refs: [47, 48, 5],
          recitals: [49, 50],
          notes: "För hälsoappar valde lagstiftaren märkning i stället för certifiering, eftersom antalet appar är stort. Personen bestämmer själv vilka data från appen som ska föras in i journalen."
        },
        {
          title: "Koppling till cyberresiliensförordningen",
          bullets: [
            "EHR-system som är produkter med digitala element ska även uppfylla cybersäkerhetskraven i förordning (EU) 2024/2847",
            "Överensstämmelse visas via förfarandet i kapitel III; en gemensam teknisk dokumentation får upprättas",
            "SaaS och internt utvecklade system omfattas inte direkt av cyberresiliensförordningen (skäl 112)"
          ],
          refs: [104],
          recitals: [112],
          notes: "Artikel hundrafyra ändrar cyberresiliensförordningen så att tillverkare av journalsystem kan visa överensstämmelse med båda regelverken i ett och samma förfarande."
        }
      ],
      reflect: [
        "Vilka system i din verksamhet är egenutvecklade eller köps som tjänst – och vad innebär artikel 26.2 för dem?",
        "Hur kan kraven i bilaga II användas som krav i en upphandling?"
      ],
      quiz: [
        { q: "Hur visar en tillverkare att ett EHR-system uppfyller kraven?", opts: ["Genom certifiering av ett anmält organ", "Genom självbedömning, EU-försäkran och CE-märkning", "Genom godkännande från kommissionen", "Genom ett avtal med vårdgivaren"], a: 1, why: "Skäl 39, artiklarna 37–41." },
        { q: "Hur länge får märkningen av en hälsoapp vara giltig?", opts: ["Ett år", "Högst tre år", "Fem år", "Obegränsat"], a: 1, why: "Artikel 47.5." },
        { q: "Inom vilken tid ska en allvarlig incident senast rapporteras?", opts: ["24 timmar", "Tre dagar efter kännedom", "30 dagar", "Vid nästa årsrapport"], a: 1, why: "Artikel 44.7." },
        { q: "När blir en distributör att anse som tillverkare?", opts: ["Aldrig", "Om den ändrar systemet så att överensstämmelsen kan påverkas eller säljer det under eget namn", "Om den säljer i fler än tre länder", "Om den har fler än 50 anställda"], a: 1, why: "Artikel 34." }
      ]
    },
    {
      id: 6,
      title: "Sekundäranvändning I: villkor, ändamål och aktörer",
      time: "60 min",
      goals: [
        "Lista vilka datakategorier som ska göras tillgängliga",
        "Skilja mellan tillåtna och förbjudna ändamål",
        "Beskriva organen för tillgång till hälsodata och deras uppgifter",
        "Redogöra för skyldigheter, avgifter och sanktioner"
      ],
      articles: [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65],
      slides: [
        {
          title: "Vem omfattas? (artikel 50)",
          bullets: [
            "Hälsodatainnehavare inom vård, omsorg, forskning, apputveckling m.fl. ska göra data tillgängliga",
            "Undantag: fysiska personer (inklusive enskilda forskare) och mikroföretag",
            "Medlemsstaterna får utvidga skyldigheterna till dem",
            "Medlemsstaterna får låta förmedlingsenheter för hälsodata fullgöra skyldigheterna"
          ],
          refs: [50, 2],
          recitals: [55, 59],
          notes: "Kretsen av hälsodatainnehavare är bred och omfattar både offentliga och privata aktörer. För att undvika oproportionerlig börda undantas fysiska personer och mikroföretag, men medlemsstaterna kan välja att inkludera dem."
        },
        {
          title: "Minimikategorier av data (artikel 51)",
          bullets: [
            "Data från elektronisk hälsodokumentation och om faktorer som påverkar hälsan",
            "Aggregerade data om vårdbehov, resurser och kostnader; administrativa data",
            "Patogendata, genetiska och genomiska data samt andra -omiska data",
            "Data från medicintekniska produkter, hälsoappar, register, kliniska prövningar, kohorter och biobanker",
            "Medlemsstaterna får lägga till kategorier och införa strängare skydd för känsliga kategorier (51.4)"
          ],
          refs: [51],
          recitals: [56, 57],
          notes: "Artikel femtioett listar sjutton kategorier, från journaldata till biobanksdata. Vissa kategorier, som genetiska data och vissa forskningsdata, börjar gälla först 2031. Medlemsstaterna får införa strängare regler för särskilt känsliga data."
        },
        {
          title: "Tillåtna ändamål (artikel 53)",
          bullets: [
            "a) Allmänintresse i fråga om folkhälsa eller företagshälsovård",
            "b) Beslutsfattande och reglering, c) statistik – endast offentliga myndigheter och EU-organ",
            "d) Utbildning eller undervisning inom vård och omsorg",
            "e) Vetenskaplig forskning, inklusive utveckling, innovation och träning av algoritmer och AI",
            "f) Förbättrad vård och behandlingsoptimering baserat på andra personers data"
          ],
          refs: [53],
          recitals: [61],
          notes: "Data får bara användas för de ändamål som räknas upp i artikel femtiotre. Ändamålen a till c är förbehållna offentliga myndigheter. Forskning tolkas brett och inkluderar privatfinansierad forskning och träning av AI-algoritmer."
        },
        {
          title: "Förbjudna ändamål (artikel 54)",
          bullets: [
            "Beslut till nackdel för en person eller grupp med rättsliga, sociala eller ekonomiska verkningar",
            "Beslut om anställning, försäkring, kredit eller sämre villkor för varor och tjänster",
            "Reklam och marknadsföring",
            "Utveckling av skadliga produkter, t.ex. narkotika, alkohol, tobak, vapen eller beroendeframkallande tjänster",
            "Verksamhet som strider mot nationella etikbestämmelser"
          ],
          refs: [54, 64],
          recitals: [62],
          notes: "Förbuden i artikel femtiofyra skyddar förtroendet. Att använda hälsodata för att höja försäkringspremier eller för marknadsföring är uttryckligen förbjudet och kan ge sanktionsavgifter på upp till tjugo miljoner euro eller fyra procent av omsättningen."
        },
        {
          title: "Organ för tillgång till hälsodata (artikel 55–59)",
          bullets: [
            "Varje medlemsstat utser ett eller flera organ – ett av dem samordnar – senast 26 mars 2027",
            "Prövar ansökningar och begäranden, utfärdar datatillstånd och tillhandahåller säker behandlingsmiljö",
            "Behandlar data: tar emot, kombinerar, pseudonymiserar och anonymiserar",
            "Offentliggör katalog, ansökningar, beslut och resultat; informerar allmänheten (artikel 58)",
            "Kommissionen fungerar som unionens tjänst för tillgång för EU-institutioners data (artikel 56)"
          ],
          refs: [55, 56, 57, 58, 59],
          recitals: [64, 65, 66, 68],
          notes: "Organen för tillgång till hälsodata, ofta kallade HDAB efter engelskans Health Data Access Body, är navet i sekundäranvändningen. De ska vara oberoende, öppna och ha tillräckliga resurser."
        },
        {
          title: "Skyldigheter, avgifter och sanktioner (artikel 60–65)",
          bullets: [
            "Innehavare lämnar begärda data inom tre månader, med möjlig förlängning på tre månader",
            "Användare får inte återidentifiera; resultat offentliggörs inom 18 månader och får bara innehålla anonymiserade uppgifter",
            "Avgifter ska vara proportionella, transparenta och icke-diskriminerande (artikel 62)",
            "Sanktionsavgifter upp till 10 MEUR/2 % respektive 20 MEUR/4 % av global omsättning; uteslutning i upp till fem år"
          ],
          refs: [60, 61, 62, 63, 64, 65],
          recitals: [69, 70, 71],
          notes: "Både innehavare och användare har skyldigheter. Användaren måste offentliggöra resultaten och ange att data kommer från det europeiska hälsodataområdet. Allvarliga överträdelser, som återidentifiering eller att föra ut personuppgifter ur den säkra miljön, ger de högsta sanktionsavgifterna."
        }
      ],
      reflect: [
        "Vilka dataset i din organisation skulle omfattas av artikel 51?",
        "Var går gränsen mellan tillåten produktutveckling (artikel 53.1 e) och förbjuden användning (artikel 54)?"
      ],
      quiz: [
        { q: "Vilka är undantagna från skyldigheterna för hälsodatainnehavare?", opts: ["Universitet", "Fysiska personer och mikroföretag", "Privata vårdgivare", "Apotek"], a: 1, why: "Artikel 50.1." },
        { q: "Vilket ändamål är förbjudet?", opts: ["Träning av AI-algoritmer för vården", "Officiell statistik", "Att höja försäkringspremier för en grupp", "Utbildning av vårdpersonal"], a: 2, why: "Artikel 54 b." },
        { q: "Inom vilken tid ska hälsodataanvändaren offentliggöra resultat?", opts: ["6 månader", "18 månader efter avslutad behandling", "5 år", "Det finns inget krav"], a: 1, why: "Artikel 61.4." },
        { q: "Vilka ändamål är förbehållna offentliga myndigheter och EU-organ?", opts: ["Forskning och innovation", "Folkhälsa, beslutsfattande och statistik (53.1 a–c)", "Utbildning", "Behandlingsoptimering"], a: 1, why: "Artikel 53.2." }
      ]
    },
    {
      id: 7,
      title: "Sekundäranvändning II: från ansökan till säker behandlingsmiljö",
      time: "75 min",
      goals: [
        "Beskriva processen från ansökan till datatillstånd",
        "Skilja mellan datatillstånd och begäran om hälsodata",
        "Förklara rätten att motsätta sig sekundäranvändning",
        "Redogöra för säker behandlingsmiljö, Hälsodata@EU och datakvalitetsmärkning"
      ],
      articles: [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81],
      slides: [
        {
          title: "Dataminimering (artikel 66)",
          bullets: [
            "Endast data som är adekvata, relevanta och inte för omfattande för ändamålet",
            "Anonymiserade data i första hand",
            "Pseudonymiserade data bara om ändamålet inte kan uppnås med anonymiserade data",
            "Nyckeln för att avpseudonymisera finns bara hos organet eller en betrodd tredje part"
          ],
          refs: [66],
          recitals: [72],
          notes: "Principen om uppgiftsminimering löper genom hela kapitel fyra. Utgångspunkten är anonymiserade data. Den som vill ha pseudonymiserade data måste motivera varför."
        },
        {
          title: "Ansökan om tillgång (artikel 67)",
          bullets: [
            "Sökandens identitet och de personer som ska få åtkomst",
            "Ändamål, avsedd användning och förväntad nytta",
            "Beskrivning av data, format och källor; anonymiserat eller pseudonymiserat",
            "Skyddsåtgärder, tidsperiod, verktyg och eventuell etisk bedömning",
            "En enda ansökan räcker för data från flera medlemsstater (artikel 67.3)"
          ],
          refs: [67, 70],
          recitals: [73, 83],
          notes: "Ansökan ska ge organet tillräckligt underlag för att pröva den. Principen om en enda ansökan gör det möjligt att söka data från flera länder samtidigt. Kommissionen tar fram mallar för ansökan, datatillstånd och begäran."
        },
        {
          title: "Datatillståndet (artikel 68)",
          bullets: [
            "Organet prövar ändamål, nödvändighet, rättslig grund, kompetens och skyddsåtgärder",
            "Beslut inom tre månader från fullständig ansökan – kan förlängas med tre månader",
            "Kortare förfarande för offentliga folkhälsoaktörer: två månader plus en",
            "Data görs tillgängliga inom två månader efter att organet tagit emot dem",
            "Giltigt i högst tio år, en förlängning med högst tio år; data raderas senast sex månader efter"
          ],
          refs: [68],
          recitals: [74, 75],
          notes: "Artikel sextioåtta beskriver prövningen och tidsfristerna. Om ansökan är ofullständig har sökanden fyra veckor att komplettera. Tillståndet anger villkor, behöriga personer, verktyg och avgifter."
        },
        {
          title: "Begäran om hälsodata (artikel 69)",
          bullets: [
            "Ett alternativ när sökanden bara behöver ett svar i anonymiserat statistiskt format",
            "Användaren får aldrig tillgång till de underliggande data",
            "Bedömning inom tre månader och svar, om möjligt, inom ytterligare tre månader",
            "Organet kan erbjuda statistiskt svar i stället för datatillstånd (artikel 68.3)"
          ],
          refs: [69, 68],
          notes: "Begäran om hälsodata är en lättare väg. Den passar till exempel för en fråga om hur många patienter som har en viss diagnos i en region. Organet tar fram svaret och användaren ser bara statistiken."
        },
        {
          title: "Rätten att motsätta sig (artikel 71)",
          bullets: [
            "Fysiska personer får när som helst och utan skäl motsätta sig sekundäranvändning – reversibelt",
            "Medlemsstaterna ska erbjuda en lättillgänglig och begriplig mekanism",
            "Gäller tillstånd och begäranden som beviljas efter att personen motsatt sig",
            "Medlemsstater får införa undantag för offentliga folkhälsoaktörer och forskning av viktiga skäl av allmänintresse"
          ],
          refs: [71, 58],
          recitals: [54],
          notes: "Rätten att motsätta sig sekundäranvändning är obligatorisk. Den balanserar forskningens behov av fullständiga dataset mot individens kontroll. Undantag är möjliga men kringgärdade av strikta villkor."
        },
        {
          title: "Säker behandlingsmiljö (artikel 73–74)",
          bullets: [
            "All åtkomst enligt datatillstånd sker i en säker behandlingsmiljö",
            "Endast behöriga personer, individuella identiteter och de data som omfattas av tillståndet",
            "Loggar över åtkomst och aktiviteter – åtkomstloggar sparas minst ett år",
            "Endast data utan personuppgifter får laddas ned; regelbundna revisioner",
            "Rollfördelning: innehavaren, organet och användaren är personuppgiftsansvariga för olika delar"
          ],
          refs: [73, 74],
          recitals: [77, 79],
          notes: "Den säkra behandlingsmiljön är den viktigaste tekniska skyddsåtgärden. Data flyttas inte till användaren; användaren arbetar i miljön och kan bara ta ut anonymiserade resultat."
        },
        {
          title: "Hälsodata@EU, kataloger och datakvalitet (artikel 75–81)",
          bullets: [
            "Nationella kontaktpunkter för sekundäranvändning ansluts till Hälsodata@EU",
            "Organen publicerar en maskinläsbar datasetkatalog; EU:s datasetkatalog kopplar ihop dem",
            "Datakvalitets- och funktionalitetsmärkning – obligatorisk för offentligt finansierade dataset (artikel 78.2)",
            "Rätt att lämna klagomål till organet för tillgång till hälsodata (artikel 81)"
          ],
          refs: [75, 76, 77, 78, 79, 80, 81, 72],
          recitals: [80, 84, 85],
          notes: "Hälsodata@EU är den gränsöverskridande infrastrukturen för sekundäranvändning. Kataloger och kvalitetsmärkning gör det möjligt för forskare att hitta lämpliga dataset och bedöma deras kvalitet innan de ansöker."
        }
      ],
      reflect: [
        "Beskriv ett tänkt forskningsprojekt: ska det använda datatillstånd eller begäran om hälsodata, och varför?",
        "Vilka uppgifter i datakvalitetsmärkningen (artikel 78.3) är svårast för din organisation att ta fram?"
      ],
      quiz: [
        { q: "Vilket format ska data i första hand lämnas ut i?", opts: ["Pseudonymiserat", "Anonymiserat", "Identifierbart", "Valfritt"], a: 1, why: "Artikel 66.2–3." },
        { q: "Hur lång är den maximala giltighetstiden för ett datatillstånd innan förlängning?", opts: ["Två år", "Fem år", "Tio år", "Obegränsad"], a: 2, why: "Artikel 68.12." },
        { q: "Vad får en hälsodataanvändare ladda ned från den säkra behandlingsmiljön?", opts: ["Alla data", "Pseudonymiserade data", "Endast data utan personuppgifter", "Inga data alls"], a: 2, why: "Artikel 73.2." },
        { q: "Är rätten att motsätta sig sekundäranvändning obligatorisk?", opts: ["Ja, enligt artikel 71", "Nej, det är frivilligt för medlemsstaterna", "Bara för genetiska data", "Bara för kliniska prövningar"], a: 0, why: "Artikel 71.1–2." }
      ]
    },
    {
      id: 8,
      title: "Styrning, kompletterande åtgärder och internationell överföring",
      time: "45 min",
      goals: [
        "Beskriva EHDS-styrelsen, intressentforumet och styrgrupperna",
        "Redogöra för krav på utbildning, digital hälsokunskap och upphandling",
        "Förklara reglerna om lagring inom EU och överföring till tredjeland"
      ],
      articles: [82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104],
      slides: [
        {
          title: "Styrning på EU-nivå (artikel 92–96)",
          bullets: [
            "EHDS-styrelsen: två företrädare per medlemsstat (primär- och sekundäranvändning), en röst per land",
            "Leds gemensamt av kommissionen och en medlemsstat; beslut i konsensus eller med två tredjedelars majoritet",
            "Intressentforum med patienter, vårdpersonal, industri, forskare och akademi",
            "Styrgrupper för MinHälsa@EU och Hälsodata@EU fattar operativa beslut",
            "Kommissionen driver centrala tjänster och infrastrukturer (artikel 96)"
          ],
          refs: [92, 93, 94, 95, 96],
          recitals: [95, 96, 97, 98],
          notes: "Styrningen sker på flera nivåer. EHDS-styrelsen samordnar tillämpningen, intressentforumet ger råd och styrgrupperna sköter den dagliga driften av de två infrastrukturerna."
        },
        {
          title: "Kompetens och upphandling (artikel 82–85)",
          bullets: [
            "Kommissionen stöder kapacitetsuppbyggnad och tar fram indikatorer för självskattning",
            "Medlemsstaterna ska erbjuda utbildningsprogram för hälso- och sjukvårdspersonal",
            "Medlemsstaterna ska främja digital hälsokunskap och informera om rättigheter, nytta och risker",
            "Upphandlande myndigheter ska hänvisa till förordningens specifikationer och standarder"
          ],
          refs: [82, 83, 84, 85],
          recitals: [88, 89, 90],
          notes: "Förordningen erkänner att teknik inte räcker. Vårdpersonal behöver utbildning och invånare behöver digital hälsokunskap. Offentlig upphandling blir ett viktigt verktyg för att få genomslag för standarderna."
        },
        {
          title: "Lagring och överföring (artikel 86–91)",
          bullets: [
            "Medlemsstaterna får kräva att data för primäranvändning lagras inom EU (artikel 86)",
            "Organ för tillgång och säkra behandlingsmiljöer ska lagra och behandla personuppgifter i EU, utom vid beslut om adekvat skyddsnivå (artikel 87)",
            "Vissa anonymiserade data kan anses mycket känsliga vid överföring till tredjeland (artikel 88)",
            "Skydd mot statlig tillgång från tredjeland och ömsesidighet för sökande från tredjeland (artikel 89–91)"
          ],
          refs: [86, 87, 88, 89, 90, 91],
          recitals: [92, 93, 94],
          notes: "Reglerna om lagring och överföring skyddar mot obehörig åtkomst. Även anonymiserade data kan i vissa fall, till exempel vid sällsynta sjukdomar, innebära risk för återidentifiering och omfattas då av särskilda skyddsåtgärder."
        },
        {
          title: "Sanktioner, ersättning och utvärdering (artikel 97–104)",
          bullets: [
            "Medlemsstaterna fastställer sanktioner som är effektiva, proportionella och avskräckande (artikel 99)",
            "Rätt till ersättning för materiell och immateriell skada (artikel 100)",
            "Ideella organisationer kan företräda en person (artikel 101)",
            "Riktad utvärdering senast 26 mars 2033 och övergripande senast 26 mars 2035 (artikel 102)",
            "Artikel 14 i patientrörlighetsdirektivet upphör 26 mars 2031 (artikel 103)"
          ],
          refs: [97, 98, 99, 100, 101, 102, 103],
          recitals: [99, 100, 101, 106, 108],
          notes: "De avslutande kapitlen innehåller regler om delegering, kommittéförfarande, sanktioner, skadestånd och utvärdering. Kommissionen ska rapportera årligen om framstegen fram till dess att förordningen tillämpas fullt ut."
        }
      ],
      reflect: [
        "Hur kan kraven i artikel 85 användas i en upphandling av ett nytt journalsystem?",
        "Vilka målgrupper behöver särskilda insatser för digital hälsokunskap i din region?"
      ],
      quiz: [
        { q: "Hur många röster har varje medlemsstat i EHDS-styrelsen?", opts: ["En", "Två", "Beroende på befolkning", "Ingen"], a: 0, why: "Artikel 92.1." },
        { q: "När ska den riktade utvärderingen av förordningen vara klar?", opts: ["26 mars 2029", "26 mars 2031", "26 mars 2033", "26 mars 2035"], a: 2, why: "Artikel 102.1." },
        { q: "Var ska organ för tillgång till hälsodata som huvudregel lagra personuppgifter?", opts: ["Var som helst", "Inom unionen, om inte ett beslut om adekvat skyddsnivå gäller", "Endast i Sverige", "I kommissionens molntjänst"], a: 1, why: "Artikel 87." }
      ]
    },
    {
      id: 9,
      title: "Tidslinjen – när gäller vad?",
      time: "30 min",
      goals: [
        "Placera förordningens viktigaste datum på en tidslinje",
        "Förklara den stegvisa tillämpningen för primäranvändning och EHR-system",
        "Planera förberedelser utifrån tidslinjen"
      ],
      articles: [105, 102, 103],
      timeline: [
        { date: "11 feb 2025", text: "Förordningen antas", ref: 105 },
        { date: "5 mar 2025", text: "Publicering i EUT; ikraftträdande den tjugonde dagen därefter", ref: 105 },
        { date: "26 mar 2027", text: "Allmän tillämpning. Myndigheter för digital hälsa, nationella kontaktpunkter och organ för tillgång till hälsodata utsedda. Centrala genomförandeakter (format, datakvalitet, gemensamma specifikationer, mallar, säkra miljöer) antagna.", ref: 105 },
        { date: "26 mar 2029", text: "Primäranvändning för patientöversikter, e-recept och e-expediering samt EHR-system för dessa. Kapitel IV om sekundäranvändning börjar tillämpas.", ref: 105 },
        { date: "26 mar 2031", text: "Bilddiagnostik, undersökningsresultat och utskrivningsrapporter. Kapitel III för egenutvecklade och ibruktagna EHR-system. Vissa datakategorier i artikel 51. Artikel 14 i direktiv 2011/24/EU utgår.", ref: 105 },
        { date: "26 mar 2033", text: "Riktad utvärdering av förordningen", ref: 102 },
        { date: "26 mar 2035", text: "Artikel 75.5 om tredjeländer i Hälsodata@EU. Övergripande utvärdering.", ref: 105 }
      ],
      slides: [
        {
          title: "2025–2027: förberedelser",
          bullets: [
            "Förordningen trädde i kraft i mars 2025",
            "Allmän tillämpning från 26 mars 2027",
            "Senast då: utsedda myndigheter och kontaktpunkter, samt centrala genomförandeakter",
            "Kommissionen rapporterar årligen om framstegen (artikel 102.4)"
          ],
          refs: [105, 19, 23, 55, 75, 102],
          notes: "De första åren handlar om förberedelser. Medlemsstaterna ska utse sina myndigheter och kontaktpunkter, och kommissionen ska anta de genomförandeakter som beskriver formatet och de tekniska kraven."
        },
        {
          title: "26 mars 2029: första vågen",
          bullets: [
            "Individens rättigheter och vårdens skyldigheter för patientöversikter, e-recept och e-expediering",
            "Krav på EHR-system som är avsedda att behandla dessa kategorier",
            "Kapitel IV om sekundäranvändning tillämpas (med vissa undantag)"
          ],
          refs: [105, 14],
          notes: "Den första vågen gäller de tre kategorier som redan har kommit längst i standardisering och gränsöverskridande utbyte. Samtidigt börjar reglerna om sekundäranvändning tillämpas."
        },
        {
          title: "26 mars 2031: andra vågen",
          bullets: [
            "Bilddiagnostik, undersökningsresultat inklusive labb, och utskrivningsrapporter",
            "Kapitel III gäller även EHR-system som tagits i bruk enligt artikel 26.2, t.ex. egenutvecklade system",
            "Artikel 51.1 b, f, g, m och p blir tillämpliga för sekundäranvändning"
          ],
          refs: [105, 26, 51],
          notes: "Den andra vågen omfattar mer komplexa kategorier, och nu måste också egenutvecklade journalsystem uppfylla kraven."
        },
        {
          title: "Planera bakåt från datumen",
          bullets: [
            "Kartlägg vilka system och dataset som berörs av varje våg",
            "Följ genomförandeakterna – de innehåller de tekniska detaljerna",
            "Bygg in kraven i upphandlingar och avtal i god tid",
            "Planera utbildning och information till personal och invånare"
          ],
          refs: [105, 85, 83, 84],
          notes: "Ett bra sätt att använda tidslinjen är att planera bakåt. Om ett system måste uppfylla kraven 2029 behöver kraven finnas med i upphandlingar och utvecklingsplaner flera år innan."
        }
      ],
      reflect: [
        "Vilka beslut i din organisation behöver fattas före 2027 för att klara 2029?",
        "Vilka genomförandeakter är mest kritiska för dina system?"
      ],
      quiz: [
        { q: "När börjar rättigheterna gälla för e-recept och patientöversikter?", opts: ["26 mars 2027", "26 mars 2029", "26 mars 2031", "26 mars 2033"], a: 1, why: "Artikel 105 tredje stycket a." },
        { q: "När gäller kapitel III för egenutvecklade EHR-system som tagits i bruk?", opts: ["2027", "2029", "2031", "2035"], a: 2, why: "Artikel 105 fjärde stycket." },
        { q: "När börjar kapitel IV om sekundäranvändning som huvudregel tillämpas?", opts: ["26 mars 2027", "26 mars 2029", "26 mars 2031", "26 mars 2035"], a: 1, why: "Artikel 105 femte stycket." }
      ]
    },
    {
      id: 10,
      title: "Tillämpning: från förordning till krav och genomförande",
      time: "90 min",
      goals: [
        "Använda en strukturerad metod för att bryta ned förordningen i verksamhets- och systemkrav",
        "Analysera konsekvenser för olika aktörer",
        "Ta fram en enkel färdplan för genomförande"
      ],
      articles: [3, 7, 9, 13, 15, 26, 30, 51, 60, 73, 78, 85, 105],
      annexes: ["II"],
      slides: [
        {
          title: "Från paragraf till krav – en arbetsgång",
          bullets: [
            "1. Identifiera aktörsroll: vårdgivare, systemleverantör, apputvecklare, hälsodatainnehavare, användare eller myndighet",
            "2. Sök fram artiklar som gäller rollen – använd sökfunktionen och korsreferenserna",
            "3. Formulera krav: \"Systemet ska …\" eller \"Verksamheten ska …\" med spårbar källa",
            "4. Klassa kraven: rättighet, skyldighet, teknik, process, styrning",
            "5. Koppla till tidslinjen och till kommande genomförandeakter"
          ],
          refs: [],
          notes: "Den här modulen är praktisk. Förordningen är skriven som rättsregler, men en verksamhet behöver krav som går att genomföra och följa upp. Arbetsgången hjälper dig att göra den översättningen med spårbarhet tillbaka till artiklarna."
        },
        {
          title: "Exempel: krav på ett journalsystem",
          bullets: [
            "Systemet ska kunna lämna ut patientöversikt i det europeiska formatet (bilaga II 2.1, artikel 15)",
            "Systemet ska logga åtkomst med användare, patient, datakategori, tidpunkt och källa (bilaga II 3.2)",
            "Systemet ska tillåta export för byte av system utan onödig börda (bilaga II 2.6)",
            "Leverantören ska tillhandahålla EU-försäkran och CE-märkning (artikel 30, 39, 41)"
          ],
          refs: [15, 30, 39, 41],
          annexes: ["II"],
          notes: "Här ser du exempel på hur bilaga två kan bli konkreta krav i en kravspecifikation. Varje krav har en källa, vilket gör det lätt att motivera och följa upp."
        },
        {
          title: "Exempel: krav på verksamheten",
          bullets: [
            "Vårdgivaren ska registrera prioriterade kategorier elektroniskt och strukturerat (artikel 13)",
            "Vårdgivaren ska kunna ta emot och läsa data från andra vårdgivare, även från andra länder (artikel 7, 15.4)",
            "Hälsodatainnehavaren ska beskriva sina dataset för katalogen och hålla beskrivningen aktuell (artikel 60.3)",
            "Hälsodatainnehavaren ska kunna leverera data inom tre månader efter begäran (artikel 60.2)"
          ],
          refs: [13, 7, 15, 60, 77],
          notes: "Kraven på verksamheten handlar om processer, ansvar och kompetens. De kräver ofta förändringar i arbetssätt och inte bara i system."
        },
        {
          title: "Konsekvensanalys per aktör",
          bullets: [
            "Patient/invånare: nya rättigheter – behov av information och stöd",
            "Vårdgivare: registrering, tillgång, portabilitet, loggning och information om åtkomst",
            "Leverantör: harmoniserade komponenter, dokumentation, testmiljö, CE-märkning",
            "Forskare och innovatörer: ansökan, säker miljö, offentliggörande av resultat",
            "Myndigheter: tjänster, kontaktpunkter, tillståndsprövning, marknadskontroll"
          ],
          refs: [3, 13, 30, 61, 19, 55],
          notes: "En konsekvensanalys per aktör gör det tydligt vem som behöver göra vad. Använd jämförelsefunktionen för att lägga närliggande artiklar bredvid varandra, till exempel artikel nitton och femtiofem om de två typerna av myndigheter."
        },
        {
          title: "Färdplan och projekt",
          bullets: [
            "Nuläge: system, dataflöden, dataset och avtal",
            "Gap: jämför nuläget med kraven per våg (2027, 2029, 2031)",
            "Åtgärder: system, processer, kompetens, styrning och upphandling",
            "Uppföljning: indikatorer kopplade till verksamhetsrapporterna (artikel 20 och 59)",
            "Kom ihåg: kursen är inte juridisk rådgivning – stäm av tolkningar med jurister och kommande vägledningar"
          ],
          refs: [20, 59, 105],
          notes: "Avsluta med en färdplan. Den bör utgå från nuläget, identifiera gap mot kraven i varje våg och omfatta mer än teknik. Tänk på att tolkningar behöver stämmas av med jurister och att många detaljer kommer i genomförandeakter."
        }
      ],
      exercise: {
        title: "Övning: kravmatris",
        steps: [
          "Välj en roll (t.ex. regional vårdgivare eller journalleverantör).",
          "Använd Sök för att hitta minst tio artiklar eller bilagepunkter som gäller rollen.",
          "Skriv ett krav per rad i en tabell med kolumnerna: ID, krav, källa (artikel), typ, ansvarig, datum (våg), status.",
          "Jämför två artiklar som ofta förväxlas med jämförelsefunktionen och notera skillnaden i matrisen.",
          "Prioritera kraven utifrån tidslinjen och beroenden till genomförandeakter."
        ]
      },
      reflect: [
        "Vilka tre krav skulle ha störst påverkan på din organisation?",
        "Var finns de största osäkerheterna i väntan på genomförandeakter?"
      ],
      quiz: [
        { q: "Varför är spårbarhet till artiklar viktig i en kravspecifikation?", opts: ["Den behövs inte", "Den gör det möjligt att motivera, följa upp och uppdatera krav när genomförandeakter kommer", "Den är ett krav från EU-domstolen", "Den ersätter juridisk granskning"], a: 1, why: "God kravhantering bygger på spårbarhet till källan." },
        { q: "Vilken bilaga är mest användbar för krav på ett journalsystems interoperabilitet och loggning?", opts: ["Bilaga I", "Bilaga II", "Bilaga III", "Bilaga IV"], a: 1, why: "Bilaga II innehåller de väsentliga kraven." },
        { q: "Inom vilken tid ska en hälsodatainnehavare som huvudregel leverera begärda data till organet?", opts: ["En vecka", "Tre månader", "Ett år", "Ingen tidsgräns"], a: 1, why: "Artikel 60.2." }
      ]
    }
  ],
  glossary: [
    { term: "Elektroniska hälsodata med personuppgifter", def: "Uppgifter om hälsa och genetiska uppgifter som behandlas i elektroniskt format.", ref: 2 },
    { term: "Elektroniska hälsodata utan personuppgifter", def: "Anonymiserade hälsodata eller data som aldrig har avsett en registrerad.", ref: 2 },
    { term: "Primäranvändning", def: "Behandling av elektroniska hälsodata för att ge hälso- och sjukvård till den person som data avser.", ref: 2 },
    { term: "Sekundäranvändning", def: "Behandling av elektroniska hälsodata för ändamålen i kapitel IV, utöver de ursprungliga ändamålen.", ref: 2 },
    { term: "Interoperabilitet", def: "Förmåga hos organisationer, programvara eller anordningar att samverka och utbyta information utan att innehållet ändras.", ref: 2 },
    { term: "Elektronisk hälsodokumentation", def: "En uppsättning elektroniska hälsodata om en person som samlats in i hälso- och sjukvården.", ref: 2 },
    { term: "EHR-system (elektroniskt hälsodokumentationssystem)", def: "System som lagrar, förmedlar, exporterar, importerar, konverterar, redigerar eller visar data i de prioriterade kategorierna.", ref: 2 },
    { term: "Harmoniserade programvarukomponenter", def: "Den europeiska komponenten för interoperabilitet och den europeiska komponenten för loggning i EHR-system.", ref: 25 },
    { term: "Prioriterade kategorier", def: "Patientöversikter, e-recept, e-expedieringar, bilddiagnostik, undersökningsresultat och utskrivningsrapporter.", ref: 14 },
    { term: "Europeiskt format för utbyte av elektronisk hälsodokumentation", def: "Gemensamt maskinläsbart format med dataset, kodsystem och tekniska specifikationer.", ref: 15 },
    { term: "Tjänst för tillgång till elektroniska hälsodata", def: "Portal eller app där en person får tillgång till sina egna hälsodata.", ref: 4 },
    { term: "Fullmaktstjänst", def: "Tjänst där en person kan ge andra tillstånd att få tillgång till hens hälsodata.", ref: 4 },
    { term: "Myndighet för digital hälsa", def: "Nationell myndighet som ansvarar för genomförandet av kapitel II.", ref: 19 },
    { term: "MinHälsa@EU", def: "Den gränsöverskridande infrastrukturen för primäranvändning.", ref: 23 },
    { term: "Nationell kontaktpunkt för digital hälsa", def: "Organisatorisk och teknisk ingång till MinHälsa@EU.", ref: 23 },
    { term: "Hälsoapplikation", def: "Programvara som en fysisk person använder för hälsodata för andra ändamål än hälso- och sjukvård.", ref: 2 },
    { term: "Hälsodatainnehavare", def: "Aktör inom vård, omsorg, forskning m.m. som har rätt eller skyldighet att behandla hälsodata.", ref: 2 },
    { term: "Hälsodataanvändare", def: "Den som har beviljats laglig tillgång till hälsodata för sekundäranvändning.", ref: 2 },
    { term: "Organ för tillgång till hälsodata", def: "Nationellt organ som prövar ansökningar, utfärdar datatillstånd och tillhandahåller säker behandlingsmiljö.", ref: 55 },
    { term: "Datatillstånd", def: "Administrativt beslut som ger tillgång till vissa hälsodata för vissa ändamål.", ref: 68 },
    { term: "Begäran om hälsodata", def: "Begäran om svar enbart i anonymiserat statistiskt format.", ref: 69 },
    { term: "Säker behandlingsmiljö", def: "Kontrollerad miljö där hälsodataanvändare behandlar data enligt datatillstånd.", ref: 73 },
    { term: "Betrodd hälsodatainnehavare", def: "Innehavare som får bedöma ansökningar i ett förenklat förfarande.", ref: 72 },
    { term: "Hälsodata@EU", def: "Den gränsöverskridande infrastrukturen för sekundäranvändning.", ref: 75 },
    { term: "Datasetkatalog", def: "Systematiskt ordnade beskrivningar av dataset, offentligt tillgängliga.", ref: 77 },
    { term: "Datakvalitets- och funktionalitetsmärkning", def: "Grafiskt diagram med skala som beskriver ett datasets kvalitet och villkor.", ref: 78 },
    { term: "EHDS-styrelsen", def: "Styrelsen för det europeiska hälsodataområdet med företrädare för medlemsstaterna och kommissionen.", ref: 92 },
    { term: "Allvarlig incident", def: "Fel eller försämring i ett EHR-system som kan leda till dödsfall, allvarlig hälsoskada, allvarlig påverkan på rättigheter eller störning i kritisk infrastruktur.", ref: 2 }
  ],
  compareSuggestions: [
    { a: "19", b: "55", why: "Myndighet för digital hälsa jämfört med organ för tillgång till hälsodata" },
    { a: "20", b: "59", why: "Verksamhetsrapporter för primär- och sekundäranvändning" },
    { a: "21", b: "81", why: "Klagomål inom primär- och sekundäranvändning" },
    { a: "22", b: "65", why: "Förhållandet till tillsynsmyndigheter enligt GDPR" },
    { a: "10", b: "71", why: "Opt-out för primär- respektive sekundäranvändning" },
    { a: "23", b: "75", why: "MinHälsa@EU jämfört med Hälsodata@EU" },
    { a: "68", b: "69", why: "Datatillstånd jämfört med begäran om hälsodata" },
    { a: "47", b: "38", why: "Märkning av hälsoappar jämfört med informationsblad för EHR-system" },
    { a: "86", b: "87", why: "Lagring för primäranvändning respektive hos organ och säkra miljöer" },
    { a: "3", b: "7", why: "Rätt till tillgång jämfört med dataportabilitet" }
  ]
};
