import { detailedArticles } from "@/data/articles";
import type { HistoricalPeriod, LocalizedText, Topic } from "@/data/types";

const t = (en: string, ru: string, ar?: string, zh?: string): LocalizedText => ({
  en,
  ru,
  ar,
  zh
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const makeTopic = (
  titleEn: string,
  titleRu: string,
  years: string,
  sectionHint: string[],
  articleKey?: string
): Topic => ({
  slug: slugify(titleEn),
  title: t(titleEn, titleRu),
  summary: t(
    `Study the causes, actors, and consequences of ${titleEn}.`,
    `Изучите причины, действующих лиц и последствия темы «${titleRu}».`
  ),
  years,
  imageHint: [...sectionHint, titleEn],
  status: articleKey ? "detailed" : "planned",
  article: articleKey ? detailedArticles[articleKey] : undefined
});

type TopicBlueprint = [string, string, string, string?];

type SectionBlueprint = {
  id: string;
  title: [string, string];
  description: [string, string];
  imageHint: string[];
  topics: TopicBlueprint[];
};

type PeriodBlueprint = {
  id: string;
  title: [string, string];
  years: string;
  description: [string, string];
  sections: SectionBlueprint[];
};

const blueprint: PeriodBlueprint[] = [
  {
    id: "ancient-rus",
    title: ["Ancient Rus", "Древняя Русь"],
    years: "9th-11th centuries",
    description: [
      "The formation of dynastic rule, the first political centers, and the Christian turn of early Rus.",
      "Формирование династической власти, первых политических центров и христианский поворот ранней Руси."
    ],
    sections: [
      {
        id: "origins-of-rus",
        title: ["Origins of Rus", "Истоки Руси"],
        description: [
          "How trade routes, princely power, and chronicles shaped the first state narrative.",
          "Как торговые пути, княжеская власть и летописи сформировали первый государственный сюжет."
        ],
        imageHint: ["chronicle", "river route", "shield"],
        topics: [
          ["Calling of the Varangians", "Призвание варягов", "862", "calling-of-the-varangians"],
          ["Rurik", "Рюрик", "9th century"],
          ["Oleg the Prophet", "Олег Вещий", "879-912"],
          ["Formation of Kievan Rus", "Образование Киевской Руси", "9th-10th centuries"],
          ["Oleg's Campaign against Constantinople", "Поход Олега на Константинополь", "907"],
          ["Igor Rurikovich", "Игорь Рюрикович", "912-945"],
          ["Princess Olga", "Княгиня Ольга", "945-969"]
        ]
      },
      {
        id: "christianization",
        title: ["Christianization", "Христианизация"],
        description: [
          "The road from pagan cults to a new religious and political model.",
          "Путь от языческих культов к новой религиозной и политической модели."
        ],
        imageHint: ["cross", "mosaic", "cathedral"],
        topics: [
          ["Svyatoslav Igorevich", "Святослав Игоревич", "964-972"],
          ["Vladimir the Great", "Владимир Святославич", "980-1015"],
          ["Baptism of Rus", "Крещение Руси", "988", "baptism-of-rus"],
          ["Church Organization in Rus", "Церковная организация на Руси", "10th-11th centuries"],
          ["Literacy after Baptism", "Письменность после Крещения", "10th-11th centuries"],
          ["International Ties of Christian Rus", "Международные связи христианской Руси", "10th-11th centuries"]
        ]
      },
      {
        id: "state-and-society",
        title: ["State and Society", "Государство и общество"],
        description: [
          "Law, cities, commerce, and the social texture of the early polity.",
          "Право, города, торговля и социальная ткань раннего государства."
        ],
        imageHint: ["market", "city walls", "law code"],
        topics: [
          ["Yaroslav the Wise", "Ярослав Мудрый", "1019-1054"],
          ["Russkaya Pravda", "Русская правда", "11th century"],
          ["Urban Development in Kievan Rus", "Развитие городов в Киевской Руси", "10th-11th centuries"],
          ["Veche Traditions", "Вечевые традиции", "10th-12th centuries"],
          ["The Route from the Varangians to the Greeks", "Путь из варяг в греки", "9th-11th centuries"],
          ["Culture of Early Rus", "Культура ранней Руси", "10th-11th centuries"]
        ]
      }
    ]
  },
  {
    id: "fragmentation",
    title: ["Fragmentation of Rus", "Раздробленность Руси"],
    years: "11th-13th centuries",
    description: [
      "Competing principalities, regional elites, and the political geography before the Mongol invasion.",
      "Соперничающие княжества, региональные элиты и политическая география накануне монгольского нашествия."
    ],
    sections: [
      {
        id: "princes-and-succession",
        title: ["Princes and Succession", "Князья и наследование"],
        description: [
          "How dynastic politics shaped the map of medieval Rus.",
          "Как династическая политика формировала карту средневековой Руси."
        ],
        imageHint: ["prince", "seal", "dynasty"],
        topics: [
          ["Dynastic Succession Disputes", "Династические споры о наследовании", "11th-12th centuries"],
          ["Vladimir Monomakh", "Владимир Мономах", "1113-1125"],
          ["Mstislav the Great", "Мстислав Великий", "1125-1132"],
          ["Political Fragmentation", "Политическая раздробленность", "12th century"],
          ["Princely Congresses", "Княжеские съезды", "11th-12th centuries"],
          ["Boyar Elites", "Боярская элита", "12th-13th centuries"],
          ["Internal Colonization", "Внутренняя колонизация", "12th-13th centuries"]
        ]
      },
      {
        id: "regional-centers",
        title: ["Regional Centers", "Региональные центры"],
        description: [
          "Novgorod, Vladimir, Galicia, and other competing political models.",
          "Новгород, Владимир, Галич и другие конкурирующие политические модели."
        ],
        imageHint: ["fortress", "bell", "cathedral"],
        topics: [
          ["Novgorod Republic", "Новгородская республика", "12th-15th centuries"],
          ["Suzdal Land", "Суздальская земля", "12th century"],
          ["Vladimir-Suzdal Principality", "Владимиро-Суздальское княжество", "12th-13th centuries"],
          ["Andrei Bogolyubsky", "Андрей Боголюбский", "1157-1174"],
          ["Vsevolod the Big Nest", "Всеволод Большое Гнездо", "1176-1212"],
          ["Galician-Volhynian Principality", "Галицко-Волынское княжество", "12th-13th centuries"]
        ]
      },
      {
        id: "culture-of-appanage-rus",
        title: ["Culture of Appanage Rus", "Культура удельной Руси"],
        description: [
          "Monasticism, literature, trade, and architecture in a divided political world.",
          "Монашество, литература, торговля и архитектура в условиях политической раздробленности."
        ],
        imageHint: ["manuscript", "church", "trade"],
        topics: [
          ["Orthodox Monasticism", "Православное монашество", "11th-13th centuries"],
          ["The Tale of Igor's Campaign", "Слово о полку Игореве", "12th century"],
          ["Architecture of the 12th Century", "Архитектура XII века", "12th century"],
          ["Trade and Crafts in Appanage Rus", "Торговля и ремесла удельной Руси", "12th-13th centuries"],
          ["Steppe Frontier", "Степная граница", "11th-13th centuries"],
          ["Relations with Byzantium", "Связи с Византией", "11th-13th centuries"]
        ]
      }
    ]
  },
  {
    id: "mongol-period",
    title: ["Mongol Period and Rise of Moscow", "Монгольский период и возвышение Москвы"],
    years: "13th-15th centuries",
    description: [
      "Invasion, dependency, adaptation, and the emergence of Moscow as the dominant center.",
      "Нашествие, зависимость, адаптация и превращение Москвы в ведущий центр."
    ],
    sections: [
      {
        id: "invasion-and-horde",
        title: ["Invasion and Horde Rule", "Нашествие и власть Орды"],
        description: [
          "How conquest changed politics, tribute systems, and military realities.",
          "Как завоевание изменило политику, систему дани и военную реальность."
        ],
        imageHint: ["horsemen", "burning city", "tribute"],
        topics: [
          ["Causes of the Mongol Invasion", "Причины монгольского нашествия", "13th century"],
          ["Batu Khan", "Батый", "13th century"],
          ["Mongol Invasion of Rus", "Монгольское нашествие на Русь", "1237-1240"],
          ["Destruction of Kiev", "Разорение Киева", "1240"],
          ["Golden Horde and Tribute", "Золотая Орда и дань", "13th-15th centuries"],
          ["Yarliq System", "Система ярлыков", "13th-15th centuries"],
          ["Tokhtamysh's Raid", "Поход Тохтамыша", "1382"]
        ]
      },
      {
        id: "defense-and-resistance",
        title: ["Defense and Resistance", "Оборона и сопротивление"],
        description: [
          "Military leaders, church networks, and coalitions against external dominance.",
          "Военные лидеры, церковные сети и коалиции против внешнего господства."
        ],
        imageHint: ["sword", "banner", "cavalry"],
        topics: [
          ["Alexander Nevsky", "Александр Невский", "13th century"],
          ["Battle on the Ice", "Ледовое побоище", "1242"],
          ["Sergius of Radonezh", "Сергий Радонежский", "14th century"],
          ["Dmitry Donskoy", "Дмитрий Донской", "1359-1389"],
          ["Battle of Kulikovo", "Куликовская битва", "1380", "battle-of-kulikovo"],
          ["Vasily I", "Василий I", "1389-1425"]
        ]
      },
      {
        id: "moscow-rises",
        title: ["Moscow Rises", "Возвышение Москвы"],
        description: [
          "The gradual concentration of power in the northeast.",
          "Постепенная концентрация власти на северо-востоке."
        ],
        imageHint: ["kremlin", "tax collection", "monastery"],
        topics: [
          ["Daniil of Moscow", "Даниил Московский", "1270s-1303"],
          ["Ivan Kalita", "Иван Калита", "1325-1340"],
          ["Moscow and Tver Rivalry", "Соперничество Москвы и Твери", "14th century"],
          ["Feudal War of Moscow", "Феодальная война в Москве", "1425-1453"],
          ["Basil II the Blind", "Василий II Темный", "1425-1462"],
          ["Church Autocephaly", "Автокефалия русской церкви", "15th century"]
        ]
      }
    ]
  },
  {
    id: "moscow-state",
    title: ["Unified Russian State", "Единое Русское государство"],
    years: "15th-16th centuries",
    description: [
      "Centralization, legal change, conquest, and the tensions of the Muscovite state.",
      "Централизация, правовые перемены, завоевания и напряжения Московского государства."
    ],
    sections: [
      {
        id: "gathering-of-lands",
        title: ["Gathering of Lands", "Собирание земель"],
        description: [
          "The end of fragmentation and the consolidation of grand princely power.",
          "Конец раздробленности и укрепление великокняжеской власти."
        ],
        imageHint: ["seal", "kremlin", "eagle"],
        topics: [
          ["Ivan III", "Иван III", "1462-1505"],
          ["Standing on the Ugra River", "Стояние на Угре", "1480"],
          ["Unification of Russian Lands", "Объединение русских земель", "15th century"],
          ["Sudebnik of 1497", "Судебник 1497 года", "1497"],
          ["Sophia Paleologue and Court Culture", "Софья Палеолог и придворная культура", "15th century"],
          ["Aristocracy and Service Class", "Боярство и служилое сословие", "15th-16th centuries"]
        ]
      },
      {
        id: "toward-tsardom",
        title: ["Toward Tsardom", "На пути к царству"],
        description: [
          "Administrative expansion and dynastic consolidation before Ivan IV.",
          "Административное расширение и династическое укрепление перед Иваном IV."
        ],
        imageHint: ["throne", "document", "cathedral"],
        topics: [
          ["Vasily III", "Василий III", "1505-1533"],
          ["Annexation of Pskov and Ryazan", "Присоединение Пскова и Рязани", "16th century"],
          ["Elena Glinskaya", "Елена Глинская", "1533-1538"],
          ["State and Church in the 16th Century", "Государство и церковь в XVI веке", "16th century"],
          ["Late Muscovite Culture", "Позднемосковская культура", "16th century"],
          ["The Stoglav Council", "Стоглавый собор", "1551"]
        ]
      },
      {
        id: "ivan-the-terrible",
        title: ["Ivan IV", "Иван IV"],
        description: [
          "Reform, conquest, war, and the deep contradictions of the first tsar's reign.",
          "Реформы, завоевания, войны и глубокие противоречия правления первого царя."
        ],
        imageHint: ["armor", "horse", "fortress"],
        topics: [
          ["Ivan IV", "Иван IV Грозный", "1547-1584"],
          ["Reforms of the Chosen Council", "Реформы Избранной рады", "1550s"],
          ["Kazan Campaigns", "Казанские походы", "1552"],
          ["Astrakhan Campaign", "Астраханский поход", "1556"],
          ["Livonian War", "Ливонская война", "1558-1583"],
          ["Oprichnina", "Опричнина", "1565-1572"],
          ["Yermak's Siberian Expedition", "Поход Ермака в Сибирь", "1580s"]
        ]
      }
    ]
  },
  {
    id: "troubles-and-romanovs",
    title: ["Time of Troubles and Early Romanovs", "Смутное время и первые Романовы"],
    years: "Late 16th-17th centuries",
    description: [
      "Dynastic collapse, foreign intervention, and the rebuilding of the state under a new dynasty.",
      "Династический кризис, иностранная интервенция и восстановление государства при новой династии."
    ],
    sections: [
      {
        id: "time-of-troubles",
        title: ["Time of Troubles", "Смутное время"],
        description: [
          "The political, social, and military collapse after the end of the Rurikid line.",
          "Политический, социальный и военный кризис после пресечения династии Рюриковичей."
        ],
        imageHint: ["burning kremlin", "militia", "chaos"],
        topics: [
          ["Causes of the Time of Troubles", "Причины Смуты", "1598-1613"],
          ["Boris Godunov", "Борис Годунов", "1598-1605"],
          ["False Dmitry I", "Лжедмитрий I", "1604-1606"],
          ["Vasily Shuisky", "Василий Шуйский", "1606-1610"],
          ["Bolotnikov Uprising", "Восстание Болотникова", "1606-1607"],
          ["Polish Intervention", "Польская интервенция", "1609-1612"]
        ]
      },
      {
        id: "national-mobilization",
        title: ["National Mobilization", "Народная мобилизация"],
        description: [
          "Volunteer forces, symbolic unity, and the liberation of the capital.",
          "Ополчения, символическое единство и освобождение столицы."
        ],
        imageHint: ["militia banner", "cathedral", "city gates"],
        topics: [
          ["Kuzma Minin", "Кузьма Минин", "17th century"],
          ["Dmitry Pozharsky", "Дмитрий Пожарский", "17th century"],
          ["Liberation of Moscow in 1612", "Освобождение Москвы в 1612 году", "1612"],
          ["Election of Mikhail Romanov", "Избрание Михаила Романова", "1613"],
          ["Patriarch Filaret", "Патриарх Филарет", "17th century"],
          ["Pereyaslav Council", "Переяславская рада", "1654"]
        ]
      },
      {
        id: "17th-century-state",
        title: ["The 17th-Century State", "Государство XVII века"],
        description: [
          "Law, church reform, rebellion, and expansion under the first Romanovs.",
          "Право, церковная реформа, восстания и расширение государства при первых Романовых."
        ],
        imageHint: ["law code", "icon", "steppe"],
        topics: [
          ["Sobornoye Ulozheniye 1649", "Соборное уложение 1649 года", "1649"],
          ["Alexei Mikhailovich", "Алексей Михайлович", "1645-1676"],
          ["Church Reform of Nikon", "Церковная реформа Никона", "1650s-1660s"],
          ["Old Believers", "Старообрядчество", "17th century"],
          ["Stenka Razin", "Степан Разин", "1670-1671"],
          ["Expansion to Siberia in the 17th Century", "Освоение Сибири в XVII веке", "17th century"],
          ["Culture of the 17th Century", "Культура XVII века", "17th century"]
        ]
      }
    ]
  },
  {
    id: "eighteenth-century-empire",
    title: ["Russian Empire in the 18th Century", "Российская империя XVIII века"],
    years: "1682-1801",
    description: [
      "Imperial growth, court politics, enlightened projects, and social contradictions.",
      "Имперский рост, придворная политика, просветительские проекты и социальные противоречия."
    ],
    sections: [
      {
        id: "peterine-era",
        title: ["Petrine Era", "Петровская эпоха"],
        description: [
          "War, reform, and the remaking of Russia as an empire.",
          "Война, реформы и превращение России в империю."
        ],
        imageHint: ["ship", "map", "compass"],
        topics: [
          ["Peter I", "Петр I", "1682-1725", "peter-i"],
          ["Grand Embassy", "Великое посольство", "1697-1698"],
          ["Northern War", "Северная война", "1700-1721"],
          ["Battle of Poltava", "Полтавская битва", "1709"],
          ["Founding of Saint Petersburg", "Основание Санкт-Петербурга", "1703"],
          ["State Reforms of Peter I", "Государственные реформы Петра I", "1700s-1720s"],
          ["Table of Ranks", "Табель о рангах", "1722"]
        ]
      },
      {
        id: "after-peter",
        title: ["After Peter", "После Петра"],
        description: [
          "The age of palace coups and the search for imperial stability.",
          "Эпоха дворцовых переворотов и поиск имперской устойчивости."
        ],
        imageHint: ["palace", "guard", "court"],
        topics: [
          ["Fiscal and Industrial Policy of Peter I", "Финансовая и промышленная политика Петра I", "18th century"],
          ["Palace Coups", "Дворцовые перевороты", "1725-1762"],
          ["Anna Ioannovna", "Анна Иоанновна", "1730-1740"],
          ["Elizabeth Petrovna", "Елизавета Петровна", "1741-1761"],
          ["Seven Years' War", "Семилетняя война", "1756-1763"],
          ["Russian Enlightenment", "Русское Просвещение", "18th century"]
        ]
      },
      {
        id: "catherine-the-great",
        title: ["Catherine the Great", "Екатерина II"],
        description: [
          "Imperial expansion, administration, and the promises and limits of enlightened absolutism.",
          "Имперская экспансия, управление и обещания и пределы просвещенного абсолютизма."
        ],
        imageHint: ["crown", "document", "steppe empire"],
        topics: [
          ["Catherine II", "Екатерина II", "1762-1796"],
          ["Legislative Commission", "Уложенная комиссия", "1767-1768"],
          ["Provincial Reform of Catherine II", "Губернская реформа Екатерины II", "1775"],
          ["Pugachev Rebellion", "Восстание Пугачева", "1773-1775"],
          ["Charter to the Nobility", "Жалованная грамота дворянству", "1785"],
          ["Annexation of Crimea", "Присоединение Крыма", "1783"]
        ]
      }
    ]
  },
  {
    id: "nineteenth-century-empire",
    title: ["Russian Empire in the 19th Century", "Российская империя XIX века"],
    years: "1801-1905",
    description: [
      "From Napoleonic wars to reforms, industrialization, and the rise of modern politics.",
      "От наполеоновских войн к реформам, индустриализации и возникновению современной политики."
    ],
    sections: [
      {
        id: "alexander-and-nicholas",
        title: ["Alexander I and Nicholas I", "Александр I и Николай I"],
        description: [
          "Reform attempts, imperial war, and conservative stabilization.",
          "Попытки реформ, имперская война и консервативная стабилизация."
        ],
        imageHint: ["uniform", "eagle", "column"],
        topics: [
          ["Paul I", "Павел I", "1796-1801"],
          ["Alexander I", "Александр I", "1801-1825"],
          ["Unofficial Committee", "Негласный комитет", "1801-1803"],
          ["Ministries Reform", "Реформа министерств", "1802"],
          ["Speransky's Projects", "Проекты Сперанского", "1809-1811"],
          ["Patriotic War of 1812", "Отечественная война 1812 года", "1812", "patriotic-war-of-1812"],
          ["Battle of Borodino", "Бородинское сражение", "1812"]
        ]
      },
      {
        id: "after-1812",
        title: ["After 1812", "После 1812 года"],
        description: [
          "European politics, constitutional hopes, and the conservative order.",
          "Европейская политика, конституционные надежды и консервативный порядок."
        ],
        imageHint: ["paris", "congress", "manifesto"],
        topics: [
          ["Foreign Campaigns of 1813-1814", "Заграничные походы 1813-1814 годов", "1813-1814"],
          ["Congress of Vienna", "Венский конгресс", "1814-1815"],
          ["Decembrists", "Декабристы", "1825"],
          ["Nicholas I", "Николай I", "1825-1855"],
          ["Codification of Laws", "Кодификация законов", "1830s"],
          ["Official Nationality Doctrine", "Теория официальной народности", "1830s"]
        ]
      },
      {
        id: "modernization-before-great-reforms",
        title: ["Modernization Before the Great Reforms", "Модернизация до Великих реформ"],
        description: [
          "War, infrastructure, culture, and the social strains of the imperial order.",
          "Война, инфраструктура, культура и социальные напряжения имперского порядка."
        ],
        imageHint: ["railway", "factory", "mountains"],
        topics: [
          ["Caucasus War", "Кавказская война", "1817-1864"],
          ["Industrial Beginnings", "Начало индустриализации", "1830s-1850s"],
          ["Railways in the Russian Empire", "Железные дороги в Российской империи", "19th century"],
          ["Education under Nicholas I", "Образование при Николае I", "1825-1855"],
          ["Culture of the Golden Age", "Культура золотого века", "19th century"],
          ["Peasant Question before Reforms", "Крестьянский вопрос перед реформами", "first half of 19th century"]
        ]
      }
    ]
  },
  {
    id: "great-reforms",
    title: ["Great Reforms and Late Imperial Society", "Великие реформы и позднеимперское общество"],
    years: "1855-1914",
    description: [
      "Reform, reaction, industrial capitalism, and the emergence of mass politics.",
      "Реформы, реакция, промышленный капитализм и возникновение массовой политики."
    ],
    sections: [
      {
        id: "alexander-ii-reforms",
        title: ["Alexander II and Reforms", "Александр II и реформы"],
        description: [
          "The attempt to renew empire through legal and social restructuring.",
          "Попытка обновить империю через правовые и социальные преобразования."
        ],
        imageHint: ["court", "peasants", "document"],
        topics: [
          ["Alexander II", "Александр II", "1855-1881"],
          ["Emancipation Reform of 1861", "Отмена крепостного права", "1861"],
          ["Zemstvo Reform", "Земская реформа", "1864"],
          ["Judicial Reform", "Судебная реформа", "1864"],
          ["Military Reform of Milyutin", "Военная реформа Милютина", "1860s-1870s"],
          ["Urban Reform", "Городская реформа", "1870"],
          ["Polish Uprising of 1863", "Польское восстание 1863 года", "1863-1864"]
        ]
      },
      {
        id: "social-movements-and-war",
        title: ["Society, Movements, and War", "Общество, движения и война"],
        description: [
          "Populism, radicalization, and imperial competition in the Balkans.",
          "Народничество, радикализация и имперское соперничество на Балканах."
        ],
        imageHint: ["printing press", "manifesto", "battle"],
        topics: [
          ["Narodnik Movement", "Народническое движение", "1860s-1880s"],
          ["Russo-Turkish War of 1877-1878", "Русско-турецкая война 1877-1878 годов", "1877-1878"],
          ["Alexander III", "Александр III", "1881-1894"],
          ["Counter-Reforms", "Контрреформы", "1880s-1890s"],
          ["Industrial Modernization under Witte", "Индустриальная модернизация при Витте", "1890s"],
          ["Sergei Witte", "Сергей Витте", "late 19th century"]
        ]
      },
      {
        id: "road-to-revolution",
        title: ["Road to Revolution", "Дорога к революции"],
        description: [
          "Late imperial modernization, parliamentarism, and cultural acceleration.",
          "Позднеимперская модернизация, парламентаризм и культурное ускорение."
        ],
        imageHint: ["duma", "railway", "city lights"],
        topics: [
          ["Trans-Siberian Railway", "Транссибирская магистраль", "1891-1916"],
          ["Nicholas II", "Николай II", "1894-1917"],
          ["Revolution of 1905", "Революция 1905 года", "1905-1907"],
          ["State Duma", "Государственная дума", "1906-1917"],
          ["Stolypin Agrarian Reform", "Столыпинская аграрная реформа", "1906-1911"],
          ["Silver Age Culture", "Культура Серебряного века", "late 19th-early 20th centuries"]
        ]
      }
    ]
  },
  {
    id: "revolution-and-civil-war",
    title: ["Revolution and Civil War", "Революция и Гражданская война"],
    years: "1914-1928",
    description: [
      "War collapse, revolutions, and the violent creation of a new state.",
      "Крушение войны, революции и насильственное создание нового государства."
    ],
    sections: [
      {
        id: "world-war-and-february",
        title: ["War and February", "Война и Февраль"],
        description: [
          "How the First World War destabilized the empire and destroyed the monarchy.",
          "Как Первая мировая война дестабилизировала империю и разрушила монархию."
        ],
        imageHint: ["trenches", "snowy capital", "protest"],
        topics: [
          ["Russia in World War I", "Россия в Первой мировой войне", "1914-1917"],
          ["February Revolution", "Февральская революция", "1917"],
          ["Provisional Government", "Временное правительство", "1917"],
          ["Petrograd Soviet", "Петроградский совет", "1917"],
          ["July Crisis of 1917", "Июльский кризис 1917 года", "1917"],
          ["Kornilov Affair", "Корниловское выступление", "1917"]
        ]
      },
      {
        id: "october-and-power",
        title: ["October and Power", "Октябрь и новая власть"],
        description: [
          "The Bolshevik seizure of power and the first decrees of the new regime.",
          "Приход большевиков к власти и первые декреты нового режима."
        ],
        imageHint: ["red banner", "smolny", "workers"],
        topics: [
          ["October Revolution", "Октябрьская революция", "1917", "october-revolution"],
          ["Decrees on Peace and Land", "Декреты о мире и земле", "1917"],
          ["Brest-Litovsk Treaty", "Брестский мир", "1918"],
          ["Constitution of 1918", "Конституция 1918 года", "1918"],
          ["Lenin", "Владимир Ленин", "1917-1924"],
          ["Early Soviet Diplomacy", "Ранняя советская дипломатия", "1918-1922"]
        ]
      },
      {
        id: "civil-war-and-nep",
        title: ["Civil War and NEP", "Гражданская война и НЭП"],
        description: [
          "Military struggle, emergency economics, and the first stabilization of the Soviet state.",
          "Вооруженная борьба, чрезвычайная экономика и первая стабилизация советского государства."
        ],
        imageHint: ["armored train", "grain", "factory"],
        topics: [
          ["Civil War", "Гражданская война", "1918-1922"],
          ["Red Army", "Красная армия", "1918-1922"],
          ["White Movement", "Белое движение", "1918-1922"],
          ["War Communism", "Военный коммунизм", "1918-1921"],
          ["Kronstadt Uprising", "Кронштадтское восстание", "1921"],
          ["NEP", "НЭП", "1921-1928"],
          ["Formation of the USSR", "Образование СССР", "1922"],
          ["Nationalities Policy in the 1920s", "Национальная политика 1920-х годов", "1920s"],
          ["Soviet Culture of the 1920s", "Советская культура 1920-х годов", "1920s"],
          ["Constitution of 1924", "Конституция 1924 года", "1924"]
        ]
      }
    ]
  },
  {
    id: "stalin-and-ww2",
    title: ["Stalin Era and the Great Patriotic War", "Сталинская эпоха и Великая Отечественная война"],
    years: "1928-1945",
    description: [
      "Rapid industrial growth, coercion, and the war that defined the Soviet twentieth century.",
      "Быстрый индустриальный рост, принуждение и война, определившая советский XX век."
    ],
    sections: [
      {
        id: "stalinist-transformation",
        title: ["Stalinist Transformation", "Сталинское преобразование"],
        description: [
          "Centralization, planning, and the social cost of forced modernization.",
          "Централизация, планирование и социальная цена форсированной модернизации."
        ],
        imageHint: ["factory", "tractor", "red star"],
        topics: [
          ["Power Struggle after Lenin", "Борьба за власть после Ленина", "1924-1929"],
          ["Joseph Stalin", "Иосиф Сталин", "1920s-1953"],
          ["Collectivization", "Коллективизация", "1929-1933"],
          ["Industrialization", "Индустриализация", "1928-1941"],
          ["Five-Year Plans", "Пятилетки", "1928-1941"],
          ["Great Terror", "Большой террор", "1937-1938"],
          ["Constitution of 1936", "Конституция 1936 года", "1936"]
        ]
      },
      {
        id: "before-the-war",
        title: ["Before the War", "Накануне войны"],
        description: [
          "Education, diplomacy, and the dangerous international landscape of the late 1930s.",
          "Образование, дипломатия и опасная международная ситуация конца 1930-х годов."
        ],
        imageHint: ["school", "airplane", "treaty"],
        topics: [
          ["Soviet Science and Education in the 1930s", "Советская наука и образование 1930-х годов", "1930s"],
          ["Molotov-Ribbentrop Pact", "Пакт Молотова - Риббентропа", "1939"],
          ["Soviet Foreign Policy before 1941", "Советская внешняя политика перед 1941 годом", "1930s-1941"],
          ["Rearmament of the USSR", "Перевооружение СССР", "1930s"],
          ["Society on the Eve of War", "Советское общество накануне войны", "late 1930s"],
          ["The Great Patriotic War", "Великая Отечественная война", "1941-1945"]
        ]
      },
      {
        id: "war-fronts-and-memory",
        title: ["War Fronts and Memory", "Фронты войны и память"],
        description: [
          "The main battles, civilian endurance, and the meaning of victory.",
          "Главные битвы, стойкость гражданского населения и смысл Победы."
        ],
        imageHint: ["monument", "soldier", "winter road"],
        topics: [
          ["Defense of Moscow", "Оборона Москвы", "1941-1942"],
          ["Siege of Leningrad", "Блокада Ленинграда", "1941-1944", "siege-of-leningrad"],
          ["Battle of Stalingrad", "Сталинградская битва", "1942-1943"],
          ["Battle of Kursk", "Курская битва", "1943"],
          ["Partisan Movement", "Партизанское движение", "1941-1945"],
          ["Home Front during the War", "Тыл в годы войны", "1941-1945"],
          ["Liberation of Eastern Europe", "Освобождение Восточной Европы", "1944-1945"],
          ["Victory in 1945", "Победа в 1945 году", "1945"],
          ["Postwar Reconstruction", "Послевоенное восстановление", "1945-late 1940s"]
        ]
      }
    ]
  },
  {
    id: "late-ussr",
    title: ["Late USSR and Cold War", "Поздний СССР и холодная война"],
    years: "1945-1991",
    description: [
      "Superpower competition, social change, scientific triumphs, stagnation, and reform.",
      "Соперничество сверхдержав, социальные перемены, научные триумфы, застой и реформы."
    ],
    sections: [
      {
        id: "postwar-superpower",
        title: ["Postwar Superpower", "Послевоенная сверхдержава"],
        description: [
          "Atomic parity, de-Stalinization, and the search for a new Soviet model.",
          "Ядерный паритет, десталинизация и поиск новой советской модели."
        ],
        imageHint: ["atom", "launch pad", "conference"],
        topics: [
          ["Beginning of the Cold War", "Начало холодной войны", "late 1940s"],
          ["Soviet Atomic Project", "Советский атомный проект", "1940s-1950s"],
          ["Khrushchev Thaw", "Хрущевская оттепель", "1950s-1960s"],
          ["De-Stalinization", "Десталинизация", "1956 onward"],
          ["Virgin Lands Campaign", "Освоение целины", "1954 onward"],
          ["Space Program", "Космическая программа СССР", "1950s-1960s"]
        ]
      },
      {
        id: "space-and-brezhnev-era",
        title: ["Space and the Brezhnev Era", "Космос и эпоха Брежнева"],
        description: [
          "Scientific prestige, military tension, and the stabilization of the Soviet model.",
          "Научный престиж, военное напряжение и стабилизация советской модели."
        ],
        imageHint: ["cosmos", "rocket", "city"],
        topics: [
          ["Yuri Gagarin", "Юрий Гагарин", "1961", "yuri-gagarin"],
          ["Cuban Missile Crisis", "Карибский кризис", "1962"],
          ["Brezhnev Era", "Эпоха Брежнева", "1964-1982"],
          ["Planned Economy in the 1970s", "Плановая экономика 1970-х годов", "1970s"],
          ["Soviet Education and Everyday Life", "Советское образование и повседневность", "1960s-1980s"],
          ["Dissident Movement", "Диссидентское движение", "1960s-1980s"]
        ]
      },
      {
        id: "perestroika-and-end",
        title: ["Perestroika and the End of the USSR", "Перестройка и конец СССР"],
        description: [
          "War fatigue, reform, openness, and the collapse of the union state.",
          "Усталость от войн, реформы, гласность и распад союзного государства."
        ],
        imageHint: ["glasnost", "television", "crowd"],
        topics: [
          ["War in Afghanistan", "Война в Афганистане", "1979-1989"],
          ["Perestroika", "Перестройка", "1985-1991"],
          ["Glasnost", "Гласность", "1980s"],
          ["Chernobyl Disaster and Society", "Чернобыльская катастрофа и общество", "1986"],
          ["New Political Institutions of the Late USSR", "Новые политические институты позднего СССР", "1988-1991"],
          ["August Coup of 1991", "Августовский путч 1991 года", "1991"],
          ["Dissolution of the USSR", "Распад СССР", "1991", "dissolution-of-the-ussr"]
        ]
      }
    ]
  },
  {
    id: "modern-russia",
    title: ["Contemporary Russia", "Современная Россия"],
    years: "1991-21st century",
    description: [
      "Post-Soviet state building, social transformation, and the uses of history in the present.",
      "Постсоветское государственное строительство, социальные преобразования и использование истории в настоящем."
    ],
    sections: [
      {
        id: "transition-1990s",
        title: ["Transition of the 1990s", "Переход 1990-х годов"],
        description: [
          "Institutional redesign, crisis, and the difficult birth of a new state.",
          "Институциональная перестройка, кризис и трудное рождение нового государства."
        ],
        imageHint: ["constitution", "city skyline", "newspaper"],
        topics: [
          ["Russian Federation in the 1990s", "Российская Федерация в 1990-х", "1990s"],
          ["Economic Reforms of the 1990s", "Экономические реформы 1990-х годов", "1990s"],
          ["Constitution of 1993", "Конституция 1993 года", "1993"],
          ["Federal Structure of Russia", "Федеративное устройство России", "1990s-2000s"],
          ["Chechen Campaigns", "Чеченские кампании", "1990s-2000s"],
          ["Culture of the 1990s", "Культура 1990-х годов", "1990s"]
        ]
      },
      {
        id: "twenty-first-century-state",
        title: ["21st-Century State", "Государство XXI века"],
        description: [
          "Administrative reforms, technology, and national development priorities.",
          "Административные реформы, технологии и национальные приоритеты развития."
        ],
        imageHint: ["digital map", "government", "education"],
        topics: [
          ["Transition to the 2000s", "Переход к 2000-м годам", "late 1990s-early 2000s"],
          ["State Reforms in the 2000s", "Государственные реформы 2000-х годов", "2000s"],
          ["National Projects", "Национальные проекты", "21st century"],
          ["Energy Diplomacy", "Энергетическая дипломатия", "21st century"],
          ["Digital Transformation", "Цифровая трансформация", "21st century"],
          ["Russian Science and Education in the 21st Century", "Российская наука и образование XXI века", "21st century"]
        ]
      },
      {
        id: "history-memory-and-society",
        title: ["History, Memory, and Society", "История, память и общество"],
        description: [
          "How modern Russia studies, teaches, and publicly remembers its past.",
          "Как современная Россия изучает, преподает и публично помнит свое прошлое."
        ],
        imageHint: ["museum", "archive", "language"],
        topics: [
          ["Memory Politics and Museums", "Политика памяти и музеи", "21st century"],
          ["Multinational Society of Russia", "Многонациональное общество России", "21st century"],
          ["Russian Language in the World", "Русский язык в мире", "21st century"],
          ["Civic Initiatives and Volunteering", "Гражданские инициативы и волонтерство", "21st century"],
          ["Contemporary Historical Scholarship", "Современная историческая наука", "21st century"],
          ["Digital Archives and Public History", "Цифровые архивы и публичная история", "21st century"],
          ["Historical Education in Modern Russia", "Историческое образование в современной России", "21st century"]
        ]
      }
    ]
  }
];

export const historicalPeriods: HistoricalPeriod[] = blueprint.map((period) => ({
  id: period.id,
  title: t(period.title[0], period.title[1]),
  years: period.years,
  description: t(period.description[0], period.description[1]),
  sections: period.sections.map((section) => ({
    id: section.id,
    title: t(section.title[0], section.title[1]),
    description: t(section.description[0], section.description[1]),
    imageHint: section.imageHint,
    topics: section.topics.map(([titleEn, titleRu, years, articleKey]) =>
      makeTopic(titleEn, titleRu, years, section.imageHint, articleKey)
    )
  }))
}));

export const allTopics = historicalPeriods.flatMap((period) =>
  period.sections.flatMap((section) => section.topics)
);

export const featuredTopicSlugs = [
  "calling-of-the-varangians",
  "baptism-of-rus",
  "battle-of-kulikovo",
  "peter-i",
  "patriotic-war-of-1812",
  "october-revolution",
  "siege-of-leningrad",
  "yuri-gagarin",
  "dissolution-of-the-ussr"
];
