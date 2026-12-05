// Obsah úvodní stránky. Texty jsou převzaté 1:1 z původního webu na Wixu.
// Šablony v src/_includes/sections jen vykreslují tato data.

export default {
  hero: {
    title: "Nadační fond Helikoptéra",
    tagline: "Pomáháme vzlétnout",
    image: { src: "hero.jpg", alt: "Usměvavý chlapec drží za oknem obrázek duhy a helikoptéry" },
  },

  // Barevné dlaždice pod úvodní fotkou, odkazují na sekce.
  tiles: [
    { title: "O nás", subtitle: "Komu pomáháme", href: "#ons", tone: "pink" },
    { title: "Zakladatelé", subtitle: "Tomáš a Natálie Součkovi", href: "#zakladatel", tone: "blue" },
    { title: "Jak pomoci", subtitle: "Jak se zapojit", href: "#jakpomoci", tone: "navy" },
  ],

  about: {
    id: "ons",
    heading: "O nás",
    image: { src: "o-nas-kresba.jpg", alt: "Dětská kresba barevné helikoptéry" },
    items: [
      {
        title: "O nadačním fondu",
        text: "Helikoptéra je nadační fond, který pomáhá dětem, rodinám, komunitám i lidem, kteří se ocitli v náročné nebo sociálně slabší situaci najít sílu růst, zvednout se a mířit ke svým snům. Stavíme na podpoře, naději, respektu, odpovědnosti a radosti.",
      },
      {
        title: "Komu pomáháme",
        text: "Jsme tu pro lidi, kteří potřebují podporu, víc možností nebo jen šanci začít znovu. Pomáháme dětem, rodinám i komunitám najít odvahu růst, uspět a mířit ke svým snům.",
      },
      {
        title: "Proč Helikoptéra",
        text: "Helikoptéra je symbolem radosti, volnosti a energie, která dokáže člověka zvednout. Stejně jako v oslavě gólu má i nadace jediný cíl — pomáhat lidem najít sílu posunout se dál, růst a získat vlastní vzlet ke svým snům — bez ohledu na to, odkud začínají nebo jak náročnou cestu mají za sebou.",
      },
    ],
  },

  quote: "Každý si zaslouží šanci růst, zvednout se a mířit ke svým snům.",

  founders: {
    id: "zakladatel",
    heading: "Zakladatelé",
    people: [
      {
        name: "Tomáš Souček",
        role: "Zakladatel nadačního fondu",
        intro:
          "Český fotbalový záložník hrající anglickou Premier League za West Ham United FC, kapitán české fotbalové reprezentace.",
        image: { src: "tomas-soucek.jpg", alt: "Tomáš Souček slaví v dresu West Ham United" },
        social: [
          { id: "instagram", label: "Instagram Tomáše Součka", href: "https://www.instagram.com/tomassoucek28/" },
          { id: "x", label: "X (Twitter) Tomáše Součka", href: "https://x.com/tomassoucek28" },
        ],
        bio: [
          "Manžel, táta tří dětí a člověk, pro kterého jsou <strong>rodina, pokora a zodpovědnost základními hodnotami</strong>. Lidé mě znají z hřiště i z médií – vidí nasazení, odhodlání i chování. Stejné hodnoty platí i mimo fotbal: <strong>férovost, respekt a ochota udělat správnou věc, když je potřeba.</strong>",
          "Rodina mě naučila stát pevně na nohou, nezapomenout, odkud pocházím, a vážit si každé příležitosti pomoci dál.<br><strong>Oslava „helikoptéra“</strong> pro mě vždy symbolizovala volnost, radost a ten pocit, kdy můžu létat ve hvězdách. Připomíná mi, <strong>proč miluji fotbal – a proč má smysl pomáhat dál.</strong>",
          "Z tohoto symbolu vznikla <strong>Helikoptéra – nadační fond</strong>, který <strong>podporuje děti, rodiny a komunity na jejich cestě vzhůru</strong>. Věřím, že každý si zaslouží šanci znovu se zvednout, růst a plnit si své sny. Někdy stačí povzbuzení, jindy podaná ruka. Fond buduji zodpovědně a dlouhodobě. Nejde o jednorázový projekt, ale o trvalou podporu, která mění životy – krok po kroku, příběh po příběhu, vzlet po vzletu.",
        ],
      },
      {
        name: "Natálie Součková",
        role: "Zakladatelka nadačního fondu",
        intro: "Manželka a máma tří dětí",
        image: { src: "rodina-souckovi.jpg", alt: "Natálie a Tomáš Součkovi s dcerami na stadionu" },
        social: [],
        bio: [
          "<strong>Rodina je pro mě kotvou, jistotou i největší životní motivací</strong>. Učí mě trpělivosti, pravdě, upřímnosti a tomu, jak důležité je stát jeden za druhým. Díky nim vím, že když je doma láska a pevné zázemí, může člověk zvládnout i to, co se zdá být nemožné.",
          "Jako sportovkyně jsem se naučila <strong>nevzdávat se</strong>. Jako máma jsem se naučila <strong>naslouchat.</strong> A jako žena, která žije naplno pro svou rodinu, jsem pochopila, <strong>jak důležité je být k dispozici i tam, kde druhým chybí opora.</strong>",
          "Mám v sobě potřebu pomáhat — ať už drobným slovem, objetím nebo činem, který dokáže změnit něčí den.<br>Do nadačního fondu vstupuji s velkým srdcem a opravdovou chutí být její součástí. <strong>Chci pomáhat dětem, rodičům i komunitám najít znovu sílu, směr a pocit, že na to nejsou sami.</strong><br>Vím, že někdo má milující rodinu po svém boku a někdo takové štěstí neměl. A právě proto chci, aby náš nadační fond byl místem, kde oporu najde každý – <strong>bez rozdílu, s otevřenou náručí a lidskostí.</strong>",
        ],
      },
    ],
  },

  book: {
    text: "Zpověď zakladatele nadačního fondu v nové knize. Popisuje jeho životní příběh, včetně úspěchů i těžkých chvil, jako zdroj inspirace.",
    image: { src: "kniha-suk.jpg", alt: "Obálka knihy SUK – oficiální autobiografie Tomáše Součka" },
    cta: { label: "Koupit knihu", href: "https://fanshop.slavia.cz/p3585-suk-oficialni-autobiografie-cerna" },
  },

  help: {
    id: "jakpomoci",
    heading: "Jak pomoci",
    decoration: { src: "helikoptera-od-deti.png" },
    tiers: [
      {
        title: "Fanoušci",
        image: { src: "fanousci.jpg", alt: "Fanoušci fandí na tribuně" },
        text: "Fanoušci jsou vždy nejdůležitější částí každého týmu a stejně je to i u nás. Jsou to lidé, kteří stojí u Helikoptéry, fandí její cestě a pomáhají tak, jak sami chtějí. Ať už jednorázovým darem, sdílením, podporou na akcích nebo tím, že o nadaci mluví dál, každý fanoušek posouvá děti, rodiny a komunity blíž k jejich vlastním cílům. Fanouškem může být kdokoliv: rodič, student, sportovec, pracující člověk, někdo z druhého konce republiky nebo člověk, který nás sleduje jen na dálku. Všichni dohromady vytvářejí sílu, která dává lidem šanci najít svůj vzlet.",
      },
      {
        title: "Kapitáni",
        image: { src: "kapitani.jpg", alt: "Fotbalista ve výskoku kope do míče" },
        text: "Kapitáni jsou lidé, kteří vedou příkladem. Ať už je člověk kapitánem v jakémkoliv sportu, nebo CEO či ředitelem ve své práci, může mít v Helikoptéře svoje místo — svou vlastní kolonku. Tato skupina zahrnuje všechny, kteří se rozhodnou pomáhat pravidelně. Jejich měsíční podpora dává nadačnímu fondu jistotu, díky které můžeme stabilně a dlouhodobě pomáhat dětem, rodinám a komunitám. Každý kapitán je součástí týmu, který pomáhá lidem najít jejich vlastní cestu.",
      },
      {
        title: "Hráči",
        image: { src: "hraci.jpg", alt: "Fotbalistka odpočívá na hřišti s míčem" },
        text: "Hráči tvoří tým Helikoptéry. Ať už přispějí jednorázově nebo pravidelně, pomáhají držet rytmus, tempo a energii našich projektů. Každý hráč je důležitý - bez ohledu na to, jestli stojí na hřišti, pracuje v kanceláři, učí ve škole, podniká, stará se o rodinu nebo tráví čas venku v přírodě. Každý z nich přidává sílu tam, kde může i malá pomoc změnit celý příběh. Díky hráčům má náš tým široká ramena a může růst směrem, který pomáhá druhým najít jejich vlastní vzlet.",
      },
    ],
    cta: { label: "Stát se součástí projektu", href: "#zapojitse" },
  },

  partners: {
    heading: "Partneři fondu",
    text: "Partneři fondu stojí po našem boku a pomáhají nám realizovat projekty, které mají skutečný dopad. Jejich podpora — finanční, materiální i odborná — přináší dětem, rodinám a komunitám nové příležitosti.",
    cta: { label: "Stát se partnerem", href: "#zapojitse" },
  },

  contact: {
    id: "zapojitse",
    heading: "Potřebujete<br> pomoct nebo se chcete zapojit?",
    lead: "Napište nám:",
    image: { src: "kontakt-ruce.jpg", alt: "" },
  },

  footer: {
    // Text převzatý z původního webu (včetně tvaru „Tomáš Součka“).
    heading: "Nadační fond Tomáš Součka",
    text: "Helikoptéra je nadační fond, který pomáhá dětem, rodinám a mladým talentům najít sílu růst, zvednout se a mířit ke svým snům. Stavíme na podpoře, naději, respektu, odpovědnosti a radosti.",
  },
};
