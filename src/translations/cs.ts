import { TIER_LIMITS } from "@/constants/tiers";
import { SUPPORT_TIER_PRICES_CZK } from "@/constants/support";
import type { Content } from "@/types";

export const csContent: Content = {
  nav: {
    story: "Příběh",
    game: "Hra",
    campaign: "Podpora",
    gallery: "Galerie",
    steam: "Steam"
  },
  hero: {
    subtitle: "Příběhový psychologický horor z pohledu první osoby",
    quote: "\"Některým věcem nelze uniknout pouhým zavřením dveří.\"",
    pitch: "Nový začátek jedné rodiny se postupně mění v noční můru. Prozkoumávejte proměnlivé prostředí, řešte hádanky a odhalte pravdu skrytou za zdánlivě obyčejným životem. Hra je ve vývoji — plánované vydání ve 4. čtvrtletí 2030.",
    wishlist: "Přidat do seznamu přání na Steamu",
    support: "Podpořit vývoj"
  },
  lore: {
    label: "Příběh",
    title: "Příběh rodiny Adamsovy",
    p1: "Dalton Adams se svou manželkou Lucy a synem Ethanem přijíždí do nového domova.",
    p2: "Dalton Adams se svou manželkou Lucy a synem Ethanem přijíždí do nového domova. Nový dům představuje příležitost začít znovu a vytvořit si společné vzpomínky.",
    p3: "Zpočátku se zdá být všechno v pořádku. Postupně se však objevují drobné nesrovnalosti. Předměty nejsou tam, kde by měly být, a známé prostory se mění.",
    quote: "\"Můžete vůbec důvěřovat tomu, co vidíte?\"",
    p4: "Čím více se dozvídáte o Daltonovi a jeho rodině, tím obtížnější je rozlišit skutečnost od vlastních představ."
  },
  about: {
    title: "Známý svět.",
    titleHighlight: "Neznámá pravidla.",
    envDescription: "Prozkoumávejte detailně zpracované prostředí, které se proměňuje společně s vývojem příběhu. Místa, která zpočátku působí bezpečně, se postupně stávají zdrojem neklidu. Za zdánlivě obyčejnými detaily se mohou skrývat významné souvislosti.",
    gameplayTitle: "Hratelnost",
    gameplayPoints: [
      "Průzkum a interakce s prostředím. Pozorujte, prozkoumávejte a řešte hádanky.",
      "Bez bojového systému. Neznámým hrozbám budete čelit bez ozbrojené obrany.",
      "Rozhodnutí s příběhovými důsledky. Objevujte volitelné události a různá zakončení příběhu."
    ],
    features: [
      {
        title: "Psychologický horor",
        description: "Pomalé budování napětí, nejistota a emocionální vztah k postavám.",
        icon: "brain"
      },
      {
        title: "Nespolehlivá realita",
        description: "Proměny známého prostředí narušují důvěru ve vlastní vnímání.",
        icon: "eye"
      },
      {
        title: "Příběh a rozhodnutí",
        description: "Vaše jednání může ovlivnit průběh příběhu a jeho zakončení.",
        icon: "monitor"
      },
      {
        title: "Zvuk a atmosféra",
        description: "Zvukový design, světlo a záměrné ticho pomáhají budovat pocit neklidu.",
        icon: "home"
      }
    ]
  },
  gallery: {
    title: "Galerie",
    subtitle: "Obrazové materiály z vývoje. Vizuální podoba hry se může měnit.",
    items: [
      { title: "Ložnice", desc: "Ukázka prostředí domu." },
      { title: "Předsíň", desc: "Ukázka atmosféry interiéru." },
      { title: "Obývací pokoj", desc: "Ukázka obytných prostor." },
      { title: "Koupelna", desc: "Ukázka zpracování prostředí." }
    ]
  },
  crowdfunding: {
    bank: {
      "chooseTier": "Odměny za podporu",
      "currencyNotice": "Při zahraničním převodu ověřte kurz a poplatky své banky. Částka má být připsána v CZK.",
      "tierLabel": "Úroveň podpory",
      "availabilityNotice": "Dostupnost ověříme e-mailem",
      "beforeTransfer": "Před převodem si nechte potvrdit dostupnost této odměny. Zatím neplaťte.",
      "request": "Ověřit dostupnost",
      "readTerms": "Před odesláním platby si přečtěte",
      "terms": "obchodní podmínky",
      "privacy": "zásady ochrany údajů",
      "bankTitle": "Údaje pro ruční převod",
      "paymentNote": "Načtěte kód v bankovní aplikaci a zkontrolujte částku a příjemce.",
      "recipient": "Příjemce",
      "account": "Číslo účtu (ČR)",
      "amount": "Částka zvolené úrovně",
      "copy": "Kopírovat",
      "copied": "Zkopírováno.",
      "copyFailed": "Údaj označte a zkopírujte ručně.",
      "emailBody": "Dobrý den,\n\nmám zájem o podporu Shadowless v úrovni {tier} za {amount}. Prosím o potvrzení dostupnosti před převodem.\n\nDěkuji.",
      "progressTitle": "Potvrzené příspěvky",
      "contributions": "příspěvků",
      "historyPending": "Historické příspěvky se zatím ověřují. Celkový stav zveřejníme po jejich kontrole.",
      "recorded": "Nově zaevidováno:",
      "manualUpdates": "Stav aktualizujeme po kontrole bankovních plateb. Jména zveřejňujeme pouze se souhlasem.",
      "qrTitle": "QR platba",
      "downloadQr": "Stáhnout QR kód",
      "reference": "ID objednávky / variabilní symbol",
      "afterTransfer": "Po převodu nám napište e-mail s ID objednávky, abychom mohli platbu spárovat a doručit odměnu.",
      "notifyPayment": "Oznámit platbu e-mailem",
      "paidEmailBody": "Dobrý den,\n\nposlal/a jsem příspěvek pro Shadowless: {tier}, {amount}, ID objednávky / variabilní symbol {reference}.\n\nJméno nebo přezdívka pro odměnu (volitelné): \n\nDěkuji.",
      "and": "a",
      "stockNote": "Počet volných odměn vychází z evidovaných plateb a rezervací. Web neprovádí rezervaci v reálném čase.",
      "startNote": "Vygenerujte si platební údaje s vlastním ID objednávky. QR kód platbu pouze předvyplní ve vaší bance.",
      "startPayment": "Vygenerovat QR platbu",
      "newPayment": "Nová platba"
    },
    title: "Podpořte projekt",
    intro: "Příspěvkem pomůžete financovat vývoj hry Shadowless. Vyberte si úroveň podpory a příslušné digitální odměny.",
    funded: "Vybráno",
    statusLabel: {
      live: "AKTIVNÍ",
      success: "ÚSPĚCH",
      failed: "UZAVŘENO"
    },
    backers: "Podporovatelů",
    daysLeft: "Dní do konce",
    developerTitle: "Vývojář",
    developerName: "Petr Vurm",
    developerRole: "Samostatný vývojář",
    developerBio: "Jsem Petr Vurm, nezávislý vývojář hry Shadowless. Projekt vytvářím samostatně v Unreal Engine 5 s vlastním modulárním frameworkem PVX. Mým cílem je vytvořit psychologický horor založený na příběhu, atmosféře a vztahu hráče k postavám.",
    developerQuote: "\"Chci vytvořit horor, jehož příběh v hráči zůstane i po dohrání.\"",
    breakdownTitle: "Jak jsou prostředky využity",
    breakdown: {
      dev: "Základní vývoj",
      devDesc: "3D assety, textury, prostředí, licence enginu",
      audio: "Audio a voice-over",
      audioDesc: "Dabingové testy, casting, zvukový design, atmosféra",
      tax: "Odměny pro podporovatele",
      fees: "Daně, poplatky a rezerva"
    },
    firstMilestone: {
      title: "První milník",
      amount: 60000,
      description: "Casting / voice test, anglický voice-over test, zvukový směr, příprava traileru a první veřejná prezentace.",
      note: "První milník nezaplatí celou hru — zaplatí první produkční krok."
    },
    whereMoneyGoesTitle: "Kam peníze půjdou",
    whereMoneyGoesItems: [
      { label: "Voice-over / casting / dabingové testy" },
      { label: "Zvukové assety a atmosféra" },
      { label: "3D assety, textury a prostředí" },
      { label: "Trailer a prezentační materiály" },
      { label: "Steam / technické náklady" },
      { label: "Poplatky, daně a rezerva" }
    ],
    whatExistsTitle: "Co už existuje",
    whatExistsItems: [
      "Příběhová bible",
      "Hlavní koncept hry",
      "Plán kapitol a konců",
      "Web projektu",
      "Vizuální směr",
      "Rozpracované prostředí domu",
      "Prototypování mechanik",
      "Příprava Steam prezentace",
      "Galerie a první prezentační materiály"
    ],
    fairWarning: "Shadowless je hra ve vývoji. Podporou pomáháte financovat její další tvorbu. Digitální odměny budou doručeny postupně podle stavu vývoje. Termíny se mohou změnit podle rozsahu hry, rozpočtu a technických možností. Pokud by se rozsah nebo plán výrazně změnil, podporovatelé budou informováni přes web a e-mail.",
    stretchGoalsTitle: "Milníky",
    stretchGoals: [
      { amount: 60000, title: "První hlas stínů", description: "Casting, anglický voice-over test, zvukový směr a první veřejná prezentace." },
      { amount: 250000, title: "Hratelná ukázka", description: "První hratelný vertical slice zachycující klíčovou atmosféru a mechaniky hry." },
      { amount: 600000, title: "Anglický dabing pro demo", description: "Profesionální anglický voice-over pro hratelné demo — první postavy ožívají." },
      { amount: 1200000, title: "Steam + veřejné demo", description: "Vydání veřejného dema na Steamu a širší prezentace Shadowless." },
      { amount: 2400000, title: "Širší anglická produkce", description: "Rozšíření anglického dabingu a audio produkce na větší část hry." },
      { amount: 4800000, title: "Český profesionální dabing", description: "Profesionální český dabing — hra bude plně hratelná i v češtině." },
      { amount: 9600000, title: "Český dabing se známými hlasy", description: "Vyšší rozpočet umožní oslovit známé české dabéry a herce. Konkrétní jména nejsou garantována — záleží na uzavřených smlouvách v době produkce." }
    ],
    cta: "Podpořit projekt",
    supporters: {
      title: "Příspěvky podporovatelů",
      toggleOpen: "Zobrazit podporovatele",
      toggleClose: "Skrýt podporovatele",
      loading: "Načítám podporovatele...",
      error: "Podporovatele se momentálně nepodařilo načíst.",
      empty: "Zatím není zaznamenán žádný podporovatel. Buď prvním, kdo se přidá.",
      tableHeaders: {
        name: "Jméno",
        amount: "Celkový příspěvek"
      }
    },
    modal: {
      availability: {
        available: "Zbývá {remaining} z {total}",
        soldOut: "Vyprodáno"
      },
      tiers: [
        {
          id: "tier1",
          name: "Symbolická podpora",
          price: SUPPORT_TIER_PRICES_CZK.tier1,
          currency: " CZK",
          rewards: ["Digitální poděkování", "Jméno na stránce podporovatelů webu"],
          limit: TIER_LIMITS["tier1"] ?? undefined,
          sold: 0
        },
        {
          id: "tier2",
          name: "Jméno v titulcích",
          price: SUPPORT_TIER_PRICES_CZK.tier2,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Jméno v titulcích hry v sekci podporovatelů"],
          limit: TIER_LIMITS["tier2"] ?? undefined,
          sold: 0
        },
        {
          id: "tier3",
          name: "Digitální kopie hry",
          price: SUPPORT_TIER_PRICES_CZK.tier3,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Digitální kopie Shadowless po vydání. Preferovaná platforma je Steam — konkrétní způsob doručení bude potvrzen podle pravidel distribuční platformy v době vydání."],
          limit: TIER_LIMITS["tier3"] ?? undefined,
          sold: 0
        },
        {
          id: "tier4",
          name: "Founder Pack",
          price: SUPPORT_TIER_PRICES_CZK.tier4,
          currency: " CZK",
          rewards: ["Digitální kopie hry", "Soundtrack v digitální podobě", "Balíček tapet", "Jméno na stránce podporovatelů"],
          limit: TIER_LIMITS["tier4"] ?? undefined,
          sold: 0
        },
        {
          id: "tier5",
          name: "Hledač pravdy",
          price: SUPPORT_TIER_PRICES_CZK.tier5,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Digitální artbook", "Lore dokument v PDF", "Jméno v titulcích hry"],
          recommended: true,
          limit: TIER_LIMITS["tier5"] ?? undefined,
          sold: 0
        },
        {
          id: "tier6",
          name: "Archivář",
          price: SUPPORT_TIER_PRICES_CZK.tier6,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Přístup k vývojovým novinkám a zákulisním materiálům", "Uzavřená komunita (po spuštění)"],
          limit: TIER_LIMITS["tier6"] ?? undefined,
          sold: 0
        },
        {
          id: "tier7",
          name: "Patron vývoje",
          price: SUPPORT_TIER_PRICES_CZK.tier7,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Přístup k testovací verzi, až bude připravena — termín závisí na stavu vývoje", "Výraznější poděkování v titulcích a na webu"],
          limit: TIER_LIMITS["tier7"] ?? undefined,
          sold: 0
        },
        {
          id: "tier8",
          name: "Patron hlasů",
          price: SUPPORT_TIER_PRICES_CZK.tier8,
          currency: " CZK",
          rewards: ["Všechny předchozí odměny", "Speciální poděkování v sekci 'Voice & Audio Supporters'"],
          limit: TIER_LIMITS["tier8"] ?? undefined,
          sold: 0
        },
        {
          id: "tier9",
          name: "Produkční patronát",
          price: SUPPORT_TIER_PRICES_CZK.tier9,
          currency: " CZK",
          rewards: ["Zvláštní poděkování jako významný produkční podporovatel", "Výrazné poděkování na webu a v titulcích hry"],
          limit: TIER_LIMITS["tier9"] ?? undefined,
          sold: 0
        }
      ]
    }
  },
  terms: {
    title: "Všeobecné obchodní podmínky",
    lastUpdatedLabel: "Poslední aktualizace",
    lastUpdatedValue: "18. prosince 2026",
    intro: "Tyto Všeobecné obchodní podmínky upravují účast na crowdfundingové kampani Shadowless, kterou pořádá Petr Vurm (\"Tvůrce\"). Odesláním příspěvku potvrzujete, že s nimi souhlasíte.",
    sections: [
      {
        id: "campaign",
        heading: "1. Přehled kampaně",
        paragraphs: [
          "Shadowless je nezávislá videohra ve vývoji pod vedením Tvůrce. Příspěvky odeslané prostřednictvím těchto stránek představují dobrovolnou podporu financující průběžné produkční milníky a administraci kampaně.",
          "Příspěvek nezakládá partnerství, podíl na zisku ani garanci komerčního vydání. Podporou kampaně berete na vědomí nejistoty, které jsou pro kreativní softwarové projekty typické."
        ]
      },
      {
        id: "eligibility",
        heading: "2. Způsobilost a registrace",
        paragraphs: [
          "Stvrzujete, že je vám alespoň 18 let, případně že máte souhlas zákonného zástupce, a že podle platných právních předpisů máte způsobilost k uzavření těchto Podmínek.",
          "Souhlasíte s poskytnutím přesných kontaktních údajů a s jejich včasnou aktualizací, aby vás Tvůrce mohl informovat a doručit vám odměny spojené s vybranou úrovní."
        ]
      },
      {
        id: "pledges",
        heading: "3. Příspěvky, platby a daně",
        paragraphs: [
          "Nové příspěvky se hradí bankovním převodem v CZK, pomocí QR platby nebo ručně podle zobrazených údajů. Po platbě zašlete kontaktní e-mail s údaji potřebnými ke spárování a doručení odměny. U omezených odměn se dostupnost počítá z evidovaných plateb a rezervací; pokud web požaduje potvrzení dostupnosti, před platbou vyčkejte na odpověď. Zobrazený počet není rezervací. Příspěvek zaevidujeme po připsání a spárování platby.",
          "Tvůrce použije obdržené prostředky na vývoj a administraci projektu Shadowless. Zákonná práva spotřebitelů tím nejsou dotčena."
],
        bullets: [
          "Banka může účtovat poplatky nebo převod měny. Před platbou si ověřte, že bude připsána potvrzená částka v CZK.",
          "Web nevyžaduje údaje o platební kartě. Identifikátory a potvrzení převodů jsou vedeny v neveřejné evidenci."
]
      },
      {
        id: "rewards",
        heading: "4. Odměny a plnění",
        paragraphs: [
          "Každá úroveň popisuje zamýšlené digitální odměny. Veškeré odměny jsou doručovány digitálně a elektronicky — žádná úroveň nezahrnuje fyzické zboží.",
          "Uvedené termíny jsou orientační. Produkční omezení mohou vyžadovat úpravy; Tvůrce bude o změnách informovat na e-mail připojený k vašemu příspěvku.",
          "Pokud se konkrétní odměnu nepodaří zajistit, Tvůrce bude s podporovatelem řešit další postup; případná náhrada nemění zákonná práva spotřebitele."
        ]
      },
      {
        id: "changes",
        heading: "5. Změny projektu a harmonogram",
        paragraphs: [
          "Tvůrce může upravovat rozsah, funkce nebo stretch cíle tak, aby reagoval na technické, právní či finanční okolnosti a zachoval celkovou kvalitu Shadowless.",
          "V případě podstatného zpoždění nebo změny rozsahu budou přispěvatelé informováni přes web a e-mail a obdrží aktualizovaný plán plnění. Váš nárok na odměny zvoleného stupně zůstává zachován bez ohledu na celkově vybranou částku."
        ]
      },
      {
        id: "data",
        heading: "6. Komunikace a ochrana údajů",
        paragraphs: [
          "Tvůrce používá vaše osobní údaje výhradně ke správě příspěvků, splnění zákonných povinností, doručení odměn a komunikaci o kampani. Údaje nebudou prodány třetím stranám.",
          "Z nevyžádaných novinek se můžete kdykoli odhlásit. Transakční nebo plnící e-maily budou zasílány po dobu, po kterou je váš příspěvek aktivní, aby bylo zajištěno dodání odměn.",
          "Podrobnosti o zpracování osobních údajů naleznete v Zásadách zpracování osobních údajů."
        ]
      },
      {
        id: "liability",
        heading: "7. Odpovědnost a rozhodné právo",
        paragraphs: [
          "V rozsahu dovoleném zákonem odpovídá Tvůrce pouze za škodu způsobenou úmyslně nebo z hrubé nedbalosti; vylučuje odpovědnost za nepřímé nebo následné škody.",
          "Tyto Podmínky se řídí právem České republiky s vyloučením kolizních norem. Případné spory budou řešit příslušné české soudy, ledaže vám kogentní předpisy vašeho bydliště přiznávají jiné forum."
        ]
      }
    ],
    pledgeReminderHeading: "Důležité upozornění k příspěvkům",
    pledgeReminderBody: "Shadowless je hra ve vývoji. Před platbou ověřte zobrazenou úroveň a její podmínky; pokud web požaduje potvrzení dostupnosti, nejprve nás kontaktujte. Zákonná práva spotřebitelů zůstávají nedotčena. O významných změnách budou podporovatelé informováni.",
    contactHeading: "Kontakt",
    contactBusinessLabel: "Provozovatel",
    contactBusinessValue: "Petr Vurm, živnostník (Česká republika)",
    contactBusinessIdLabel: "IČ",
    contactBusinessIdValue: "21180164",
    contactEmailLabel: "Kontaktní e-mail",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Zpět na hlavní stránku"
  },
  privacy: {
    title: "Zásady zpracování osobních údajů",
    lastUpdatedLabel: "Poslední aktualizace",
    lastUpdatedValue: "18. prosince 2026",
    intro: "Tyto Zásady zpracování osobních údajů popisují, jak Petr Vurm (\"Tvůrce\") shromažďuje, zpracovává a chrání osobní údaje v rámci crowdfundingové kampaně Shadowless provozované na adrese shadowlessthegame.eu.",
    sections: [
      {
        id: "controller",
        heading: "1. Správce osobních údajů",
        paragraphs: [
          "Správcem osobních údajů je Petr Vurm, živnostník, Česká republika, IČ 21180164. Kontakt: kontakt@petrvurm.cz."
        ]
      },
      {
        id: "data-collected",
        heading: "2. Jaké údaje shromažďujeme",
        paragraphs: [
          "Při ručním potvrzení příspěvku zpracováváme kontaktní údaje zaslané e-mailem, zvolenou odměnu, částku, měnu, datum a údaje nezbytné k identifikaci bankovního převodu a doručení odměny.",
          "Na webu není platební formulář; platba probíhá přes banku. Veřejný přehled obsahuje potvrzené částky a případně zveřejněné jméno či přezdívku se souhlasem podporovatele. E-maily a identifikátory bankovních plateb nezveřejňujeme."
]
      },
      {
        id: "purpose",
        heading: "3. Účel a právní základ zpracování",
        paragraphs: [
          "Vaše osobní údaje zpracováváme pro následující účely:",
        ],
        bullets: [
          "Správa příspěvku a doručení digitálních odměn — právní základ: plnění smlouvy.",
          "Zasílání potvrzení objednávky a novinek o kampani — právní základ: oprávněný zájem / souhlas.",
          "Plnění zákonných a účetních povinností — právní základ: zákonná povinnost.",
          "Zveřejnění jména nebo přezdívky a příspěvku v seznamu podporovatelů — pouze na základě souhlasu, který lze odvolat."
        ]
      },
      {
        id: "retention",
        heading: "4. Doba uchovávání údajů",
        paragraphs: [
          "Záznamy o příspěvcích jsou uchovávány po dobu stanovenou českým účetním zákonem (zpravidla 10 let). Kontaktní údaje jsou uchovávány do doby, kdy jsou odměny splněny a údaje již nejsou potřebné pro zákonné účely.",
          "Vymazání vašich osobních údajů lze kdykoli vyžádat, s výhradou zákonných povinností uchovávání."
        ]
      },
      {
        id: "rights",
        heading: "5. Vaše práva",
        paragraphs: [
          "Na základě GDPR a platné české legislativy máte právo na: přístup ke svým osobním údajům, opravu nepřesných údajů, výmaz (právo být zapomenut), omezení zpracování a vznesení námitky proti zpracování.",
          "Pro uplatnění jakéhokoli z těchto práv nás kontaktujte na kontakt@petrvurm.cz. Odpovíme do 30 dnů."
        ]
      },
      {
        id: "third-parties",
        heading: "6. Třetí strany",
        paragraphs: [
          "Vaše údaje sdílíme výhradně s níže uvedenými poskytovateli služeb za účelem provozu kampaně:",
        ],
        bullets: [
          "Banky zapojené do převodu — zpracování platby.",
          "Poskytovatel e-mailových služeb — komunikace a potvrzení příspěvků.",
          "Hostitel webu — zveřejnění veřejného přehledu příspěvků. Dřívější platby a záznamy mohou nadále podléhat původním službám Stripe a Supabase."
]
      },
      {
        id: "security",
        heading: "7. Bezpečnost",
        paragraphs: [
          "Soukromou evidenci a bankovní údaje nezveřejňujeme v repozitáři ani na webu. Přístup k ní je omezen na osoby oprávněné ke správě příspěvků.",
          "V případě narušení bezpečnosti dat, které představuje riziko pro vaše práva, budeme v souladu se zákonem informovat příslušný dozorový úřad a dotčené osoby."
        ]
      }
    ],
    contactHeading: "Kontakt",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Zpět na hlavní stránku"
  },
  footer: {
    rights: "Všechna práva vyhrazena.",
    madeIn: "Vyrobeno v temném srdci České republiky.",
    quote: "\"Světlo je jen dočasná iluze.\"",
    termsLink: "Obchodní podmínky",
    privacyLink: "Zásady zpracování údajů"
  }
};
