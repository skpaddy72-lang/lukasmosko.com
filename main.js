(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(Math.max(v, 0), 1);
  let lenis = null; // smooth scroller, set up near the end

  // Slovak version: English text (exactly as in the HTML) → Slovak. Swapped in before any text gets split for animation.
  const SK = {
    'Lukas Mosko — Portfolio': 'Lukas Mosko — Portfólio', 'Investing strategy — Lukas Mosko': 'Investičná stratégia — Lukas Mosko',
    '● Loading portfolio': '● Načítavam portfólio',
    'Main': 'Hlavné menu', 'Intro': 'Úvod', 'Statement': 'Motto',
    'About': 'O mne', 'Skills': 'Zručnosti', 'Experience': 'Skúsenosti', 'Projects': 'Projekty', 'Investing': 'Investovanie', 'References': 'Referencie', 'Contact': 'Kontakt',
    'Get in touch <i>→</i>': 'Kontaktujte ma <i>→</i>',
    'Lukas, third from left, pitching Jobino on stage with his team': 'Lukas, tretí zľava, prezentuje Jobino na pódiu so svojím tímom',
    'Student · Investor · Builder': 'Študent · Investor · Tvorca',
    'Years of experience in investing': 'Roky skúseností s investovaním',
    'Raised for a non-profit organisation': 'Vyzbierané pre neziskovú organizáciu',
    'Jury Award': 'Cena poroty',
    '€3,360': '3 360 €',
    "Where I've worked, built and won": 'Kde som pracoval, tvoril a vyhral',
    'Jury Award 2024': 'Cena poroty 2024',
    'AI study plans': 'AI študijné plány',
    'Hockey grips': 'Gripy na hokejky',
    'Sparx project': 'Projekt Sparx',
    'Internships': 'Stáže',
    '01 / 07 — About': '01 / 07 — O mne',
    'Value has <em>a number.</em>': 'Hodnota má <em>číslo.</em>',
    "I'm Lukas, a student who likes things that can be measured. I invest my own money, I've worked inside a bank, and I build projects with real outcomes: an award-winning AI platform, a hockey brand and a crowdfunding campaign.": 'Som Lukas, študent, ktorý má rád veci, ktoré sa dajú zmerať. Investujem vlastné peniaze, pracoval som priamo v banke a tvorím projekty so skutočnými výsledkami: ocenenú AI platformu, hokejovú značku a crowdfundingovú kampaň.',
    'Raised for Theatre Without Home': 'Vyzbierané pre Divadlo bez domova',
    'Years of team football': 'Rokov tímového futbalu',
    'Jury Award, Social Impact Awards': 'Cena poroty, Social Impact Awards',
    'Pitching Jobino': 'Prezentácia Jobina',
    'In one sentence': 'Jednou vetou',
    'I work where finance, marketing and AI meet, and turn ideas into projects that win awards and raise real money.': 'Pracujem tam, kde sa stretávajú financie, marketing a AI, a mením nápady na projekty, ktoré vyhrávajú ocenenia a zbierajú skutočné peniaze.',
    '02 / 07 — Skills': '02 / 07 — Zručnosti',
    'Numbers, stories <em>and people.</em>': 'Čísla, príbehy <em>a ľudia.</em>',
    'What I bring to a team, from campaign ideas to spreadsheets to standing in front of a room.': 'Čo prinášam do tímu: od nápadov na kampane cez tabuľky až po vystupovanie pred publikom.',
    'Sales &amp; marketing': 'Predaj a marketing',
    '<strong>Marketing and project leadership</strong>Led marketing and project progress at Purplemilo, an AI study-plan platform.': '<strong>Marketing a vedenie projektu</strong>Viedol som marketing a postup projektu v Purplemilo, AI platforme na študijné plány.',
    '<strong>Sales and promotion</strong>Ran promo and sales stands at hockey tournaments for Rezztek, with positive feedback.': '<strong>Predaj a propagácia</strong>Pre Rezztek som viedol promo a predajné stánky na hokejových turnajoch, s pozitívnou odozvou.',
    '<strong>Video and AI content</strong>Video editing in Premiere Pro; with my teammate David, built an AI-agent workflow (Claude Code) that produces Reels and social content.': '<strong>Video a AI obsah</strong>Strih videa v Premiere Pro; s tímovým kolegom Davidom sme postavili workflow s AI agentmi (Claude Code), ktorý vytvára Reels a obsah na sociálne siete.',
    '<strong>Fundraising</strong>Raised €3,360 with four other students for Theatre Without Home.': '<strong>Fundraising</strong>So štyrmi ďalšími študentmi sme vyzbierali 3 360 € pre Divadlo bez domova.',
    'Tools &amp; analysis': 'Nástroje a analýza',
    '<strong>Excel, Figma, Adobe Creative Cloud</strong>Confident working knowledge, beyond the basics.': '<strong>Excel, Figma, Adobe Creative Cloud</strong>Istá pracovná znalosť, nad rámec základov.',
    '<strong>AI prototyping</strong>Vibe-coded a new feature for the Martinus website.': '<strong>AI prototypovanie</strong>Pomocou vibe-codingu som vytvoril novú funkciu pre web Martinus.',
    '<strong>Equity analysis</strong>3 years of independent investing, with my own research framework.': '<strong>Analýza akcií</strong>Už 3 roky samostatne investujem podľa vlastného postupu analýzy.',
    'Working with people': 'Práca s ľuďmi',
    '<strong>Teamwork</strong>12 years of team football, plus teams of 5 at Purplemilo and in the crowdfunding campaign.': '<strong>Tímová práca</strong>12 rokov tímového futbalu a päťčlenné tímy v Purplemilo a v crowdfundingovej kampani.',
    "<strong>Presenting</strong>Pitched my work to Martinus's Head of AI Marketing.": '<strong>Prezentovanie</strong>Svoju prácu som predstavil vedúcemu AI marketingu v Martinuse.',
    '<strong>Project management</strong>Managed a project and a team and kept deadlines in the crowdfunding campaign.': '<strong>Projektový manažment</strong>V crowdfundingovej kampani som riadil projekt aj tím a dodržiaval termíny.',
    'Languages': 'Jazyky',
    '<strong>Slovak</strong>Native': '<strong>Slovenčina</strong>Materinský jazyk',
    '<strong>English</strong>C1': '<strong>Angličtina</strong>C1',
    '03 / 07 — Experience': '03 / 07 — Skúsenosti',
    'In a bank <em>and on my own.</em>': 'V banke <em>aj na vlastnú päsť.</em>',
    'Two internships at Tatra banka, one finished and one coming up in autumn 2026, plus sales work for Rezztek on my own freelance licence (živnosť).': 'Dve stáže v Tatra banke, jednu mám za sebou a ďalšia ma čaká na jeseň 2026, a k tomu predaj pre Rezztek na vlastnú živnosť.',
    'Rezztek · Freelance': 'Rezztek · Živnosť', 'Sales and promotion': 'Predaj a propagácia',
    'Autumn 2026': 'Jeseň 2026',
    'Further internship': 'Ďalšia stáž',
    'Details coming soon.': 'Podrobnosti čoskoro.',
    'Tatra banka · 2 weeks': 'Tatra banka · 2 týždne',
    'Marketing &amp; Capital Markets': 'Marketing a kapitálové trhy',
    'Job-shadowing internship': 'Stáž formou job-shadowingu',
    'Helped shape a student-focused ad campaign and learned how a bank analyses and earns from capital markets.': 'Pomáhal som tvoriť reklamnú kampaň pre študentov a naučil som sa, ako banka analyzuje kapitálové trhy a ako na nich zarába.',
    'Internship': 'Stáž',
    'Lukas with other students at Tatra banka during the internship': 'Lukas s ďalšími študentmi v Tatra banke počas stáže',
    'Read more': 'Čítať viac',
    'Capital Markets': 'Kapitálové trhy',
    'In the Marketing department, I got an inside look at how a large corporation approaches marketing. What stood out most was how strong and recognisable the brand identity is, and how much it shapes the way the company presents itself. I also became part of the creation of an advertising campaign aimed at students. We helped develop influencer proposals, both which influencers to approach and ideas for the content they would create, matching exactly what the marketing team asked for, and we presented them to the department. I also gave feedback on what I thought would work for young students like me, and the bank actually used it.': 'V oddelení marketingu som nahliadol do toho, ako k marketingu pristupuje veľká korporácia. Najviac ma zaujalo, aká silná a rozpoznateľná je identita značky a ako veľmi ovplyvňuje to, ako sa firma prezentuje. Zapojil som sa aj do tvorby reklamnej kampane zameranej na študentov. Pomáhali sme pripraviť návrhy na influencerov – koho osloviť aj nápady na obsah, ktorý by tvorili – presne podľa zadania marketingového tímu, a predstavili sme ich oddeleniu. Dal som aj spätnú väzbu, čo by podľa mňa fungovalo na mladých študentov, ako som ja, a banka ju naozaj využila.',
    'In the Capital Markets department, I learned how capital markets work and how a bank actually earns money. I saw the different ways companies can tailor the fixed interest rate period of their loans. I also learned how fundamental and technical analysis is done, the two main approaches analysts use to evaluate a stock. This connected directly with how I analyse companies and share prices in my own investing.': 'V oddelení kapitálových trhov som sa naučil, ako fungujú kapitálové trhy a ako banka v skutočnosti zarába peniaze. Videl som rôzne spôsoby, ako si firmy môžu prispôsobiť obdobie fixácie úrokovej sadzby pri svojich úveroch. Naučil som sa aj, ako sa robí fundamentálna a technická analýza – dva hlavné prístupy, ktorými analytici hodnotia akcie. To priamo nadviazalo na to, ako analyzujem firmy a ceny akcií pri vlastnom investovaní.',
    '04 / 07 — Selected work': '04 / 07 — Vybrané projekty',
    'Things I <em>made happen.</em>': 'Veci, ktoré som <em>dotiahol.</em>',
    'Projects in school and beyond: an award-winning AI platform, a hockey brand, a crowdfunding campaign, a part-time job platform and two volunteering roles.': 'Projekty v škole aj mimo nej: ocenená AI platforma, hokejová značka, crowdfundingová kampaň, platforma na brigády a dve dobrovoľnícke skúsenosti.',
    'Team of 5': 'Tím 5 ľudí',
    'The Purplemilo team at the hackathon': 'Tím Purplemilo na hackathone',
    'Hockey grip brand': 'Značka hokejových gripov',
    'Sales': 'Predaj', 'Own business': 'Vlastná živnosť', 'AI video': 'AI videá',
    'Lukas at the Rezztek stand at a hockey tournament': 'Lukas pri stánku Rezztek na hokejovom turnaji',
    '€3,360 raised': 'Vyzbieraných 3 360 €',
    'Five students raised €3,360 for Theatre Without Home, 560% of our goal on StartLab. It taught me to manage a project and a team and to keep deadlines, and showed me that project work can have a real impact on society.': 'Piati študenti vyzbierali 3 360 € pre Divadlo bez domova, 560 % nášho cieľa na StartLabe. Naučilo ma to riadiť projekt aj tím a dodržiavať termíny a ukázalo mi, že projektová práca môže mať skutočný dopad na spoločnosť.',
    'Team of 4': 'Tím 4 ľudí',
    'Meeting with the theatre during the crowdfunding campaign': 'Stretnutie s divadlom počas crowdfundingovej kampane',
    'Web platform': 'Webová platforma', 'Pitching': 'Pitchovanie',
    'Lukas presenting Jobino at the project stand': 'Lukas prezentuje Jobino pri stánku',
    'Volunteering': 'Dobrovoľníctvo', 'Event organising': 'Organizovanie podujatí',
    'Inclusion': 'Inklúzia', 'People': 'Ľudia',
    'An AI tool that prepares tasks for every student in a class, matched to their level. Built in 48 hours at a hackathon in Partizánske, it won the Jury Award at Social Impact Awards.': 'AI nástroj, ktorý pripraví zadania pre každého študenta v triede podľa jeho úrovne. Vznikol za 48 hodín na hackathone v Partizánskom a vyhral Cenu poroty na Social Impact Awards.',
    'Sales and promo for a hockey grip brand at hockey tournaments. Still running: it has brought real sales and led to marketing work for other brands. I do it on my own freelance licence (živnosť).': 'Predaj a promo značky hokejových gripov na hokejových turnajoch. Stále beží: priniesol prvé tržby aj marketingovú prácu pre ďalšie značky. Robím to na vlastnú živnosť.',
    'A platform for quick, short-term jobs like mowing a lawn or walking a dog, where students could pick up work and earn extra. In a team of 4, I handled marketing, sales and user feedback.': 'Platforma na rýchle brigády, napríklad pokosiť trávnik alebo vyvenčiť psa, kde si študenti mohli privyrobiť. V štvorčlennom tíme som mal na starosti marketing, predaj a spätnú väzbu.',
    'I volunteered for Theatre Without Home and Malteser Aid Slovakia, and learned to work with people from different marginalised groups.': 'Ako dobrovoľník som pomáhal v Divadle bez domova a v Maltézskej pomoci Slovensko a naučil som sa pracovať s ľuďmi z rôznych marginalizovaných skupín.',
    'I work for Rezztek on my own freelance licence (živnosť), which I set up for this job. I sell the brand\'s products and run promo at hockey tournaments, and make promo videos for social media. We have already generated sales, and the collaboration has led to marketing work for other brands too.': 'Pre Rezztek pracujem na vlastnú živnosť, ktorú som si na to založil. Na hokejových turnajoch predávam produkty značky a robím jej promo a tvorím promo videá na sociálne siete. Už sa nám podarilo dosiahnuť prvé tržby a spolupráca nám priniesla aj marketingovú prácu pre ďalšie značky.',
    'Purplemilo started at a hackathon in Partizánske, where we had 48 hours to come up with a way to improve education with modern tools. Our team of 5 decided to build an AI tool for teachers.': 'Purplemilo vzniklo na hackathone v Partizánskom, kde sme mali 48 hodín na to, aby sme vymysleli, ako zlepšiť vzdelávanie pomocou moderných nástrojov. Náš päťčlenný tím sa rozhodol postaviť AI nástroj pre učiteľov.',
    'The problem was that a teacher can\'t give every student individual attention. Our platform prepared lesson tasks for each student based on their level, for the faster ones, the slower ones and everyone in between, so the whole class could gradually reach the same, highest level.': 'Problém bol v tom, že učiteľ sa nedokáže venovať každému študentovi individuálne. Naša platforma pripravila zadania na hodinu pre každého študenta podľa jeho úrovne, pre rýchlejších, pomalších aj priemerných, aby sa celá trieda postupne dostala na spoločnú, tú najvyššiu úroveň.',
    'This was 2024, the early days of AI. While building it we learned how to write prompts and a lot about how AI works. I was responsible for marketing and the project\'s progress. The project won the Jury Award at Social Impact Awards.': 'Bol rok 2024 a s AI sa ešte len začínalo. Pri práci sme sa naučili promptovať a veľa o tom, ako AI funguje. Ja som mal na starosti marketing a postup projektu. Projekt vyhral Cenu poroty na Social Impact Awards.',
    'Later, as AI improved and agents arrived, anyone could build something similar on their own, so the project lost its purpose.': 'Neskôr, keď sa AI zlepšila a prišli agenti, si už každý vedel niečo podobné spraviť sám, a tak projekt stratil zmysel.',
    'For Rezztek I sell the brand\'s products at hockey tournaments and promote it, building awareness in places where people may not have heard of it yet. At kids\' tournaments we filmed videos with the players, gave talks, put products up as prizes in competitions, and let people try out how the product works.': 'Pre Rezztek predávam produkty značky na hokejových turnajoch a robím jej promo, budujem povedomie tam, kde o nej možno ešte nepočuli. Na detských turnajoch sme s hráčmi natáčali videá, robili prednášky, dávali produkty do súťaží a nechali ľudí vyskúšať si, ako produkt funguje.',
    'The project is still running. We have already generated sales with Rezztek, the collaboration continues, and it has also led to marketing work for other brands. I do it on my own freelance licence (živnosť), which I set up for this work.': 'Projekt stále beží. S Rezztekom sa nám už podarilo dosiahnuť prvé tržby, spolupráca pokračuje a priniesla nám aj marketingovú prácu pre ďalšie značky. Robím to na vlastnú živnosť, ktorú som si na to založil.',
    'Together with my colleague, I also learned to work with AI here: we use AI agents to create and edit videos and to prepare content for social media.': 'Spolu s mojím kolegom som sa tu naučil aj pracovať s AI: používame AI agentov na tvorbu a úpravu videí a prípravu obsahu na sociálne siete.',
    'Jobino was a platform for quick, short-term jobs. Someone who needed help, for example with mowing a lawn or walking a dog, posted the task with an hourly rate or a price for the whole job. Students, or anyone without time for a regular part-time job who still wanted to earn extra, could pick it up, contact the person directly, agree on the details and go to work.': 'Jobino bola platforma na rýchle krátkodobé brigády. Kto potreboval pomoc, napríklad pokosiť trávnik alebo vyvenčiť psa, pridal úlohu s hodinovou sadzbou alebo cenou za celú prácu. Študenti alebo ľudia, ktorí nemali čas na klasickú brigádu, no chceli si privyrobiť, si ju mohli zobrať, priamo sa s danou osobou skontaktovať, dohodnúť sa a ísť pracovať.',
    'We built it as a school project in a team of 4. I was responsible for marketing and sales, and for collecting feedback from users. We presented it at the school event Sparx and got a very good response.': 'Robili sme ju v rámci školy vo štvorčlennom tíme. Ja som mal na starosti marketing a predaj a tiež zbieranie spätnej väzby od používateľov. Projekt sme predstavili na školskom evente Sparx a mali sme veľmi dobrú odozvu.',
    'Later the project came to an end: the legislation was demanding, and none of us was 18 yet. Each founder went their own way, but every one of us took a lot from it.': 'Neskôr sa projekt zastavil: legislatíva bola náročná a nikto z nás ešte nemal 18 rokov. Každý zo zakladateľov sa vydal vlastnou cestou, no každému z nás to dalo veľmi veľa.',
    'At Theatre Without Home (Divadlo bez domova), people facing homelessness and hard times become the actors. I volunteered there and helped with their yearly festival: the work behind the curtain, where every small detail decides whether the show goes on.': 'V Divadle bez domova sa z ľudí, ktorí čelia bezdomovectvu a ťažkým časom, stávajú herci. Pomáhal som tam ako dobrovoľník, aj pri ich každoročnom festivale: práca za oponou, kde každý drobný detail rozhoduje o tom, či sa predstavenie odohrá.',
    'At Malteser Aid Slovakia I worked with people with different disabilities.': 'V Maltézskej pomoci Slovensko som pracoval s ľuďmi s rôznymi znevýhodneniami.',
    'Both taught me to work with people from different marginalised groups, and gave me what no classroom can: patience, really listening, and adapting to the person in front of me instead of expecting them to adapt to me.': 'Obe skúsenosti ma naučili pracovať s ľuďmi z rôznych marginalizovaných skupín a dali mi to, čo žiadna trieda nedokáže: trpezlivosť, skutočné počúvanie a prispôsobiť sa človeku predo mnou namiesto toho, aby som čakal, že sa on prispôsobí mne.',
    'Marketing &amp; sales': 'Marketing a predaj', 'Two organisations': 'Dve organizácie', 'Charity': 'Dobročinnosť', 'Close': 'Zavrieť',
    'Theatre Without Home actors on stage in white masks': 'Herci Divadla bez domova na javisku v bielych maskách',
    'Malteser Aid Slovakia volunteers and participants in front of a castle': 'Dobrovoľníci a účastníci Maltézskej pomoci Slovensko pred hradom',
    'Previous project': 'Predchádzajúci projekt', 'Next project': 'Ďalší projekt',
    'Previous reference': 'Predchádzajúca referencia', 'Next reference': 'Ďalšia referencia',
    '05 / 07 — Investing': '05 / 07 — Investovanie',
    'Bull case, bear case, <em>and what proves me wrong.</em>': 'Čo musí vyjsť, čo sa môže pokaziť <em>a čo ma vyvráti.</em>',
    'I invest in stocks and index funds, and I use the same method for every company. Before I buy, I analyse the business and its share price, write out the bull case and the bear case, decide in advance what would prove me wrong, and check the key numbers.': 'Investujem do akcií a indexových fondov a pri každej firme postupujem rovnako. Pred kúpou analyzujem firmu a cenu jej akcií, spíšem si, čo musí vyjsť a čo sa môže pokaziť, vopred si stanovím, čo by ma vyvrátilo, a skontrolujem kľúčové čísla.',
    'Over the years I have made my share of mistakes, and I have learned a lot from them. Each one has made my method better.': 'Za tie roky som urobil aj chyby a veľa som sa z nich naučil. Každá z nich môj postup zlepšila.',
    'My investing strategy <i>→</i>': 'Moja investičná stratégia <i>→</i>',
    'Investing strategy': 'Investičná stratégia',
    'How I decide <em>what to buy.</em>': 'Ako sa rozhodujem, <em>čo kúpiť.</em>',
    'Every company I consider goes through the same four steps before I buy. Here they are, one by one.': 'Každá firma, o ktorej uvažujem, prejde pred kúpou rovnakými štyrmi krokmi. Tu sú, jeden po druhom.',
    '← Back to portfolio': '← Späť na portfólio',
    '01 · My framework': '01 · Môj postup', '02 · My framework': '02 · Môj postup', '03 · My framework': '03 · Môj postup', '04 · My framework': '04 · Môj postup',
    'The bull case': 'Čo musí vyjsť', 'The bear case': 'Čo sa môže pokaziť', 'What proves me wrong': 'Čo ma vyvráti', 'The numbers': 'Čísla',
    'For every company, I write out what has to go right.': 'Pri každej firme si spíšem, čo musí vyjsť.',
    'Then I write out what could go wrong.': 'Potom si spíšem, čo sa môže pokaziť.',
    'The conditions that would break my thesis, set before I buy.': 'Podmienky, za ktorých by moja téza neplatila, stanovené ešte pred kúpou.',
    'P/E, free cash flow, debt and profit margins.': 'P/E, voľný cash flow, dlh a ziskové marže.',
    'Research framework': 'Postup analýzy',
    '06 / 07 — References': '06 / 07 — Referencie',
    'Lukas is a focused and diligent student who approaches his work with concentration and commitment.': 'Lukas je sústredený a svedomitý študent, ktorý k svojej práci pristupuje so sústredením a nasadením.',
    'He communicates respectfully and builds good working relationships with the people around him, which makes him a reliable and pleasant colleague. His strongest areas are economics, finance and business, where he shows an excellent understanding of the subject matter combined with strong analytical skills. He excelled in particular in the courses Financial Analysis in Spreadsheets and Business Planning and Strategy. He is also able to present and explain complex ideas clearly, in a way that others can easily follow.': 'Komunikuje s rešpektom a buduje dobré pracovné vzťahy s ľuďmi okolo seba, vďaka čomu je spoľahlivým a príjemným kolegom. Jeho najsilnejšími oblasťami sú ekonómia, financie a podnikanie, kde preukazuje výborné porozumenie látke spolu so silnými analytickými schopnosťami. Vynikal najmä v predmetoch Finančná analýza v tabuľkových procesoroch a Podnikové plánovanie a stratégia. Dokáže tiež zrozumiteľne prezentovať a vysvetliť zložité myšlienky tak, aby ich ostatní ľahko pochopili.',
    'Emil Zvárik · Teacher, Digital Track': 'Emil Zvárik · Učiteľ, Digital Track',
    'When we agree on something, I know it will get done.': 'Keď sa na niečom dohodneme, viem, že to bude urobené.',
    'I have known Lukas for a long time, and we have worked together on several projects. In that time I have come to know him as someone you can rely on. When we agree on something, I know it will get done.': 'Lukáša poznám dlhšie a spolupracovali sme spolu na viacerých projektoch. Za ten čas som ho spoznal ako človeka, na ktorého sa dá spoľahnúť. Keď sa na niečom dohodneme, viem, že to bude urobené.',
    'He is responsible and takes ownership. He doesn\'t wait for someone to tell him what to do. He sees for himself what needs to be done and gets on with it. He is also not afraid of responsibility or of situations that are new to him.': 'Je zodpovedný a berie veci za svoje. Nečaká, kým mu niekto povie, čo má robiť. Sám vidí, čo treba vybaviť, a pustí sa do toho. Zároveň sa nebojí zodpovednosti ani situácií, ktoré sú preňho nové.',
    'He gets on very well with people. He can talk naturally with anyone, whether it\'s someone his own age, a customer or an adult partner he needs to agree something with. He comes across as calm and trustworthy, and people feel comfortable with him.': 'Veľmi dobre vychádza s ľuďmi. Vie sa prirodzene rozprávať s kýmkoľvek, či je to rovesník, zákazník alebo dospelý partner, s ktorým treba niečo dohodnúť. Pôsobí pokojne a dôveryhodne, ľudia sa s ním cítia príjemne.',
    'This shows best in Rezztek, our biggest joint project. Alongside school, we sold and promoted grips and accessories at hockey tournaments. Lukas was in charge of sales and the till, and even with a full stand he had everything under control. Together we negotiated with organisers, partners and clubs.': 'Najlepšie to vidno na projekte REZZTEK, ktorý je naším najväčším spoločným projektom. Popri škole sme na hokejových turnajoch predávali a propagovali gripy a príslušenstvo. Lukáš mal na starosti predaj a pokladňu a aj pri plnom stánku mal všetko pod kontrolou. Spolu sme jednali s organizátormi, partnermi aj klubmi.',
    'He is good to work with even when things don\'t go to plan. He doesn\'t panic, he looks for a solution and keeps the team in good spirits.': 'Robí sa s ním dobre aj vtedy, keď veci nejdú podľa plánu. Nepanikári, hľadá riešenie a dokáže udržať dobrú náladu v tíme.',
    'I recommend Lukas without hesitation for any team or project that needs someone reliable, communicative and independent.': 'Lukáša bez váhania odporúčam do akéhokoľvek tímu alebo projektu, kde je potrebný spoľahlivý, komunikatívny a samostatný človek.',
    'Dávid Dobrík · Business partner, Rezztek': 'Dávid Dobrík · Obchodný partner, Rezztek',
    'At their age, this level of independence and responsibility is exceptional.': 'Pri ich veku je takáto miera samostatnosti a zodpovednosti výnimočná.',
    'Dávid and Lukas make an excellent team in which they complement each other perfectly. Dávid is the engine of the whole project: as a former hockey player he understands exactly what players need, can explain the product to them from his own experience, and players trust him because he speaks their language. He communicates with organisers, clubs and with us, takes care of product orders, and creates videos and reels from tournaments that we use as marketing content. He is exceptionally proactive and creative, finds new opportunities on his own, comes to me with a well-thought-out solution and has natural leadership skills.': 'Dávid a Lukáš tvoria výborný tím, v ktorom sa navzájom dokonale dopĺňajú. Dávid je motorom celého projektu – ako bývalý hokejista presne rozumie, čo hráči potrebujú, vie im produkt vysvetliť z vlastnej skúsenosti a hráči mu dôverujú, pretože hovorí ich jazykom. Komunikuje s organizátormi, klubmi aj s nami, stará sa o objednávky tovaru a vytvára videá a reels z turnajov, ktoré používame ako marketingový obsah. Je mimoriadne iniciatívny a kreatívny, nové príležitosti si hľadá sám, prichádza za mnou už s premysleným riešením a má prirodzené vodcovské schopnosti.',
    'Lukas, in turn, is the backbone of the operation on site: he is in charge of the till and sales at tournaments, which means he is responsible for the money as well as for how customers experience the brand at the stand, and he is reliable, precise and calm even in the busiest moments of a tournament day. Both are also actively involved in marketing our padel products.': 'Lukáš je zase pilierom prevádzky na mieste – má na starosti pokladňu a predaj na turnajoch, čiže zodpovedá za financie aj za to, ako zákazník značku zažije pri stánku, a je spoľahlivý, presný a pokojný aj v najrušnejších chvíľach turnajového dňa. Obaja sa navyše aktívne podieľajú na marketingu našich padelových produktov.',
    'They have been working together for many years, and it shows in their work. They act professionally, keep to agreements, report to me regularly and raise problems early and openly. At their age, this level of independence and responsibility is exceptional, which is why I recommend them without hesitation, whether for further study, a job or any collaboration that needs initiative, reliability and business thinking.': 'Spolupracujú spolu už dlhé roky a je to na ich práci vidieť. Správajú sa profesionálne, dodržiavajú dohody, pravidelne mi reportujú a o problémoch hovoria včas a otvorene. Pri ich veku je takáto miera samostatnosti a zodpovednosti výnimočná, a preto ich bez váhania odporúčam – či už na ďalšie štúdium, pracovnú pozíciu alebo akúkoľvek spoluprácu, kde je potrebná iniciatíva, spoľahlivosť a obchodné myslenie.',
    'Andrej Dula · Founder &amp; CEO, Rezztek': 'Andrej Dula · Zakladateľ a CEO, Rezztek',
    '07 / 07 — Contact': '07 / 07 — Kontakt',
    'Get in <em>touch.</em>': 'Kontaktujte <em>ma.</em>',
    "Internships, projects or a conversation about a stock. I'd like to hear from you.": 'Stáže, projekty alebo debata o nejakej akcii. Budem rád, keď sa ozvete.',
    'Navigation': 'Navigácia', 'Social': 'Sociálne siete',
    'Back to top ↑': 'Späť hore ↑', 'Email me ↗': 'Napíšte mi ↗',
    'Price is what you pay. Value is what you get.': 'Cena je to, čo zaplatíš. Hodnota je to, čo dostaneš.',
  };
  const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: v => { try { localStorage.setItem('lang', v); } catch {} } };
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked === 'sk' || asked === 'en') store.set(asked);
  const lang = asked || store.get() || 'en';
  const langBtn = document.querySelector('.lang');
  if (lang === 'sk') {
    const norm = s => s.replace(/\s+/g, ' ').trim();
    const dict = Object.fromEntries(Object.entries(SK).map(([k, v]) => [norm(k), v]));
    // replace the outermost element whose whole content is a known English text
    const walk = el => [...el.children].forEach(c => {
      if (c.tagName === 'SCRIPT') return;
      const k = norm(c.innerHTML);
      if (k in dict) c.innerHTML = dict[k]; else walk(c);
    });
    walk(document.body);
    document.querySelectorAll('[alt], [aria-label], [data-name]').forEach(el => ['alt', 'aria-label', 'data-name'].forEach(a => {
      const v = el.getAttribute(a);
      if (v && norm(v) in dict) el.setAttribute(a, dict[norm(v)]);
    }));
    root.lang = 'sk';
    document.title = dict[norm(document.title)] || document.title;
    langBtn.textContent = 'EN'; langBtn.href = '?lang=en'; langBtn.hreflang = 'en';
    langBtn.setAttribute('aria-label', 'Switch to English');
  }


  // wrap each word of .split text in a mask span; headings get an aria-label and hide the pieces
  document.querySelectorAll('.split').forEach(el => {
    let i = 0;
    const label = /^H\d$/.test(el.tagName);
    if (label) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 1) { walk(c); return; }
      if (c.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (!t.trim()) { frag.append(' '); return; }
        const w = document.createElement('span'), s = document.createElement('span');
        w.className = 'w'; if (label) w.setAttribute('aria-hidden', 'true');
        s.textContent = t; s.style.setProperty('--i', i++);
        w.append(s); frag.append(w);
      });
      c.replaceWith(frag);
    });
    walk(el);
  });


  // split text into one span per letter, keeping inner tags (like <q>) intact
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const letters = el => {
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 1) { walk(c); return; }
      if (c.nodeType !== 3) return;
      const tmp = document.createElement('span');
      tmp.innerHTML = [...c.textContent].map(ch => /\s/.test(ch) ? ch : `<span class="ch">${esc(ch)}</span>`).join('');
      c.replaceWith(...tmp.childNodes);
    });
    walk(el);
    return [...el.querySelectorAll('.ch')];
  };

  // [data-fill] text: letters go from faint to full as the text scrolls up the screen
  const fills = reduce ? [] : [...document.querySelectorAll('[data-fill]')].map(el => ({ el, chs: letters(el), k: -1 }));
  const fillTick = () => fills.forEach(f => {
    const r = f.el.getBoundingClientRect();
    // starts when the text's top is at 90% of the screen, done when its middle reaches 40%
    const k = Math.round(clamp((innerHeight * .9 - r.top) / (innerHeight * .5 + r.height / 2)) * f.chs.length);
    if (k === f.k) return;
    f.k = k;
    f.chs.forEach((c, i) => c.style.opacity = i < k ? 1 : .2);
  });

  // shutter between sections of different colour
  const shutters = reduce ? [] : [...document.querySelectorAll('[data-shutter]')].map(sec => {
    const sh = document.createElement('div');
    sh.className = 'shutter'; sh.setAttribute('aria-hidden', 'true');
    sh.style.setProperty('--c', `var(--${sec.dataset.shutter})`);
    sh.innerHTML = '<i></i>'.repeat(10);
    sec.append(sh);
    return { sec, rows: [...sh.children] };
  });
  const shutterTick = () => shutters.forEach(({ sec, rows }) => {
    // closes while the section's bottom edge moves from 85% to 15% of the screen, bottom row first
    const p = clamp((innerHeight * .85 - sec.getBoundingClientRect().bottom) / (innerHeight * .7));
    rows.forEach((r, i) => r.style.transform = `scaleY(${clamp(p * 1.8 - (rows.length - 1 - i) * .088)})`);
  });

  // photos drift inside their frames
  const pImgs = reduce ? [] : [...document.querySelectorAll('.img .frame img')];
  const parTick = () => pImgs.forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    img.style.translate = `0 ${(.5 - clamp((innerHeight - r.top) / (innerHeight + r.height))) * 13.8}%`;
  });

  // footer slides out from under the contact section; the big name's two words come together
  const foot = document.querySelector('.foot'), footIn = foot.querySelector('.foot-in'), footWords = foot.querySelectorAll('.foot-name span');
  const footTick = () => {
    const r = foot.getBoundingClientRect();
    const p = clamp((innerHeight - r.top) / Math.min(r.height, innerHeight));
    footIn.style.transform = `translateY(${(p - 1) * 25}%)`;
    foot.style.setProperty('--dark', ((1 - p) * .5).toFixed(3));
    footWords.forEach((w, i) => w.style.transform = `translateX(${(1 - p) * (i ? .35 : -.35)}em)`);
  };

  // stat numbers become rolling digit columns
  document.querySelectorAll('[data-odo]').forEach(el => {
    const text = el.textContent; let i = 0;
    el.setAttribute('aria-label', text);
    el.innerHTML = [...text].map(ch => /\d/.test(ch)
      ? `<span class="odo" aria-hidden="true" data-d="${ch}"><span style="--i:${i++}">${'0123456789'.split('').map(d => `<span>${d}</span>`).join('')}</span></span>`
      : `<span aria-hidden="true">${ch}</span>`).join('');
  });

  // crumb labels decode from random characters
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const scramble = el => {
    const final = el.textContent; let f = 0;
    el.setAttribute('aria-label', final);
    const id = setInterval(() => {
      el.textContent = [...final].map((ch, k) => k < f / 2 || ch === ' ' ? ch : glyphs[Math.random() * glyphs.length | 0]).join('');
      if (++f > final.length * 2) { clearInterval(id); el.textContent = final; }
    }, 26);
  };

  // reveal on enter
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add('in'); io.unobserve(t);
    if (t.classList.contains('label') && !reduce) scramble(t);
    t.querySelectorAll('.odo').forEach(o => o.firstElementChild.style.transform = `translateY(-${o.dataset.d * 10}%)`);
  }), { threshold: .15 });
  document.querySelectorAll('.reveal, .split, .label').forEach(el => io.observe(el));

  // intro loader counts to 100, then lifts away and lets the hero animate in
  const loader = document.querySelector('.loader');
  const ready = () => root.classList.add('ready');
  if (reduce || !loader) { loader?.remove(); ready(); }
  else {
    const count = loader.querySelector('.count'), t0 = performance.now();
    const step = now => {
      const k = Math.min((now - t0) / 1100, 1);
      count.textContent = Math.round((1 - (1 - k) ** 3) * 100);
      if (k < 1) return requestAnimationFrame(step);
      loader.classList.add('done'); setTimeout(ready, 350); setTimeout(() => loader.remove(), 1100);
    };
    requestAnimationFrame(step);
  }

  // statement types itself out as you scroll; the newest letter is lit
  // letters fade in one after another, each over the span of ~8 letters
  const type = document.querySelector('[data-type]'), typeSec = type?.closest('section');
  type?.setAttribute('aria-label', type.textContent);
  const typeChs = type ? letters(type) : []; let shown = -1;
  const typeTick = () => {
    if (!type) return;
    const r = typeSec.getBoundingClientRect();
    const k = reduce ? 1e4 : Math.round(clamp(-r.top / (r.height - innerHeight) * 1.2) * (typeChs.length + 8) * 4) / 4;
    if (k === shown) return;
    shown = k;
    typeChs.forEach((c, i) => c.style.opacity = clamp((k - i) / 8));
  };

  // nav hides on scroll down, returns on scroll up
  const nav = document.querySelector('.nav'); let lastY = scrollY;
  const navTick = () => { nav.classList.toggle('hide', scrollY > lastY && scrollY > 200); lastY = scrollY; };

  // corner indicator: which section you're in and how far down the page
  const secs = [...document.querySelectorAll('[data-name]')];
  const where = document.querySelector('.where'), whereT = document.getElementById('where-t'), whereP = document.getElementById('where-p');
  const whereTick = () => {
    if (!where) return;
    let cur = -1;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) cur = i; });
    where.classList.toggle('on', cur >= 0 && cur < secs.length - 1); // out of the way of the footer
    if (cur >= 0) whereT.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(secs.length).padStart(2, '0')} · ${secs[cur].dataset.name}`;
    whereP.style.setProperty('--p', clamp(scrollY / (document.documentElement.scrollHeight - innerHeight)));
  };

  // scroll-driven carousels (projects, references): the section pins and scrolling down slides the cards sideways;
  // arrows and side cards jump the page to that card
  const carTicks = [...document.querySelectorAll('.car-stage')].map(stage => {
    const track = stage.querySelector('.track'), cards = [...track.children];
    const carI = stage.querySelector('.car-i'), [prev, next] = stage.querySelectorAll('.car-btn');
    const last = cards.length - 1;
    stage.querySelector('.car-n').textContent = String(cards.length).padStart(2, '0');
    stage.style.setProperty('--n', last);
    const step = () => last ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    const progress = () => { const r = stage.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
    const at = () => clamp((progress() - .05) / .9) * last; // short hold at both ends
    const current = () => Math.round(at());
    const goTo = i => {
      i = Math.max(0, Math.min(i, last));
      const y = stage.getBoundingClientRect().top + scrollY + (.05 + .9 * (last ? i / last : 0)) * (stage.offsetHeight - innerHeight);
      lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    };
    const tick = () => {
      const a = at(), cur = Math.round(a);
      track.style.transform = `translateX(${-a * step()}px)`;
      carI.textContent = String(cur + 1).padStart(2, '0');
      prev.disabled = a < .02; next.disabled = a > last - .02;
      // curved gallery wall: cards turn toward the middle and come forward the further out they sit
      cards.forEach((c, i) => {
        const d = Math.max(-2, Math.min(2, i - a)), ad = Math.abs(d);
        c.style.transform = `translateZ(${ad * 90}px) rotateY(${-d * 24}deg)`;
        c.style.opacity = 1 - .3 * Math.min(ad, 1);
        c.classList.toggle('on', i === cur);
      });
    };
    prev.onclick = () => goTo(current() - 1);
    next.onclick = () => goTo(current() + 1);
    cards.forEach((c, i) => c.addEventListener('click', () => { if (i !== current()) goTo(i); }));
    addEventListener('resize', tick);
    return tick;
  });
  const carTick = () => carTicks.forEach(t => t());

  // project and reference cards: "Read more" shows the full text in a dialog; the page stops scrolling meanwhile
  const dlg = document.querySelector('.proj-dlg');
  if (dlg) {
    document.querySelectorAll('.more-btn').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); // the card's own click would slide the carousel
      const c = b.closest('.card, .ref-card'), cite = c.querySelector('cite');
      // references: "Name · Role" becomes the title and the label above it
      const [title, top] = cite ? cite.textContent.split(' · ') : [c.querySelector('h3').textContent, c.querySelector('.top span:last-child').textContent];
      dlg.querySelector('.dlg-top').textContent = top;
      dlg.querySelector('h3').textContent = title;
      dlg.querySelector('.dlg-body').innerHTML = c.querySelector('.more').innerHTML;
      dlg.showModal(); lenis?.stop();
    }));
    dlg.addEventListener('close', () => lenis?.start());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); // click on the dimmed area around the box
  }

  const heroBg = document.querySelector('.hero-bg');
  const onScroll = () => {
    typeTick(); navTick(); whereTick(); carTick();
    fillTick(); shutterTick(); parTick();
    if (!reduce) {
      footTick();
      const h = clamp(scrollY / innerHeight);
      if (heroBg) heroBg.style.translate = `0 ${h * 25}%`; // photo scrolls slower than the page
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // smooth scrolling, with in-page links going through it
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    const tick = now => { lenis.raf(now); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(a.getAttribute('href') === '#top' ? 0 : target);
    }));
  }

  // investing framework: the item in the middle of the screen lights up and drives the sticky panel
  const pNum = document.getElementById('panel-num'), pTitle = document.getElementById('panel-title');
  const feats = document.querySelectorAll('.feat');
  const fo = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    feats.forEach(f => f.classList.toggle('on', f === e.target));
    pNum.textContent = e.target.dataset.num;
    pTitle.textContent = e.target.querySelector('h3').textContent;
  }), { rootMargin: '-45% 0px -45% 0px' });
  feats.forEach(f => fo.observe(f));
  feats[0]?.classList.add('on');

  // particle DNA helix: dots scattered around two strands plus the rungs between them, slowly spinning, with floating dust
  function dna(cv) {
    const ctx = cv.getContext('2d'), vert = cv.dataset.axis === 'y';
    const o = vert ? { cx: .64, r: .2, turns: 2.2, tilt: .2, a: 1 } : { cx: .5, r: .13, tilt: -.1, a: .7 };
    const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const pts = Array.from({ length: 5000 }, () => {
      const rung = Math.random() < .35;
      return { t: Math.random(), s: rung ? 1 - 2 * Math.random() : Math.random() < .5 ? 1 : -1, j: [bell(), bell(), bell()] };
    });
    const dust = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: .3 + Math.random(), p: Math.random() * 6.3, z: Math.random() }));
    let w = 0, h = 0;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#eef1f8';
    };
    const draw = T => {
      ctx.clearRect(0, 0, w, h);
      const L = (vert ? h : w) * 1.2, R = (vert ? w : h) * o.r, spin = T * .00025;
      const cx = w * o.cx, cy = h * .5, c = Math.cos(o.tilt), sn = Math.sin(o.tilt);
      for (const p of pts) {
        const ang = p.t * (vert ? o.turns : Math.max(1.5, w / 400)) * 6.283 + spin;
        const across = Math.cos(ang) * R * p.s + p.j[0] * R * .22, along = (p.t - .5) * L + p.j[1] * R * .14;
        const depth = (Math.sin(ang) * p.s + p.j[2] * .15 + 1) / 2; // 0 = back, 1 = front
        const x = vert ? across : along, y = vert ? along : across;
        const sz = .6 + depth * 1.4;
        ctx.globalAlpha = (.08 + depth * .8) * o.a;
        ctx.fillRect(cx + x * c - y * sn, cy + x * sn + y * c, sz, sz);
      }
      for (const d of dust) {
        const y = ((d.y - T * .000012 * d.v) % 1 + 1) % 1;
        ctx.globalAlpha = (.1 + .5 * d.z) * (.5 + .5 * Math.sin(T * .0012 * d.v + d.p)) * o.a;
        ctx.fillRect(d.x * w, y * h, 1 + d.z, 1 + d.z);
      }
    };
    run(cv, size, draw);
  }

  // moving glow: a few soft lights, each on a path made of two sine waves so it drifts, turns and changes speed;
  // drawn at 1/8 size and scaled up by the browser, which keeps it blurry and cheap
  function glow(cv) {
    const ctx = cv.getContext('2d'), k = +(cv.dataset.k || 1), S = 8, n = +cv.dataset.n;
    const tones = ['30,56,150', '52,92,215', '52,92,215', '110,145,255'];
    const lights = Array.from({ length: n }, (_, i) => ({
      x: (i + .5) / n, y: .15 + Math.random() * .6, ax: .22 + Math.random() * .18, ay: .1 + Math.random() * .12,
      f: [.45 + Math.random() * .4, .2 + Math.random() * .25, .3 + Math.random() * .35], p: [0, 0, 0, 0].map(() => Math.random() * 6.3),
      r: .28 + Math.random() * .2, c: tones[i % tones.length]
    }));
    let w = 0, h = 0;
    const size = () => { w = cv.width = Math.max(8, Math.ceil(cv.clientWidth / S)); h = cv.height = Math.max(8, Math.ceil(cv.clientHeight / S)); };
    const draw = T => {
      const t = T / 1000;
      ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const L of lights) {
        const x = (L.x + L.ax * (.65 * Math.sin(t * L.f[0] + L.p[0]) + .35 * Math.sin(t * L.f[1] * 2.7 + L.p[1]))) * w;
        const y = (L.y + L.ay * Math.sin(t * L.f[2] + L.p[2])) * h;
        const R = L.r * w * (.85 + .25 * Math.sin(t * .9 + L.p[3]));
        const a = k * (.42 + .3 * Math.sin(t * L.f[1] * 2.2 + L.p[3])); // lights fade in and out
        ctx.save(); ctx.translate(x, y); ctx.scale(.6, 1.7); // tall beams, like stage lights
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
        g.addColorStop(0, `rgba(${L.c},${a})`); g.addColorStop(.45, `rgba(${L.c},${a * .4})`); g.addColorStop(1, `rgba(${L.c},0)`);
        ctx.fillStyle = g; ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.restore();
      }
    };
    run(cv, size, draw);
  }

  // draw only while on screen; with reduced motion, one still frame
  function run(cv, size, draw) {
    let on = false, last = 0;
    size(); draw(0);
    const loop = T => { if (!on) return; last = T; draw(T); requestAnimationFrame(loop); };
    new ResizeObserver(() => { size(); if (reduce || !on) draw(last); }).observe(cv);
    new IntersectionObserver(([e]) => {
      const was = on; on = e.isIntersecting && !reduce;
      if (on && !was) requestAnimationFrame(loop);
    }).observe(cv);
  }
  document.querySelectorAll('.dna').forEach(dna);
  document.querySelectorAll('.glow').forEach(glow);

})();
