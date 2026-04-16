import type { ArticleDetail, LocalizedText } from "@/data/types";

const t = (en: string, ru: string, ar?: string, zh?: string): LocalizedText => ({
  en,
  ru,
  ar,
  zh
});

export const detailedArticles: Record<string, ArticleDetail> = {
  "calling-of-the-varangians": {
    readingMinutes: 9,
    overview: t(
      "The chronicle story about the invitation of the Varangians marks the symbolic beginning of dynastic power in Rus. Historians study it as both a source narrative and a problem of state formation.",
      "Летописный рассказ о призвании варягов символически открывает историю династической власти на Руси. Историки рассматривают его и как источник, и как проблему происхождения государства."
    ),
    keyDates: [
      { year: "862", label: t("Chronicle date of the invitation of the Varangians", "Летописная дата призвания варягов") },
      { year: "9th century", label: t("Formation of power centers in northern Rus", "Становление центров власти на севере Руси") }
    ],
    sections: [
      {
        heading: t("Source and Debate", "Источник и дискуссия"),
        paragraphs: [
          t(
            "The best-known account of the calling of the Varangians comes from the Primary Chronicle. According to the chronicle tradition, several East Slavic and Finno-Ugric groups invited Rurik and his companions to rule in 862 after internal conflict made stable authority difficult.",
            "Наиболее известный рассказ о призвании варягов содержится в «Повести временных лет». Согласно летописной традиции, несколько восточнославянских и финно-угорских общностей в 862 году пригласили Рюрика и его спутников на княжение после внутренних конфликтов, затруднявших устойчивую власть."
          ),
          t(
            "Russian historiography does not read this episode as a simple literal report. Historians compare archaeological evidence, Scandinavian contacts, local political development, and the literary character of the chronicle text. Because of this, the event is important not only for what may have happened, but also for how early Rus explained its own political origin.",
            "Российская историография не воспринимает этот эпизод как простой буквальный отчет. Историки сопоставляют археологические данные, скандинавские контакты, местное политическое развитие и литературный характер летописи. Поэтому событие важно не только тем, что произошло, но и тем, как ранняя Русь объясняла свое политическое происхождение."
          )
        ]
      },
      {
        heading: t("Varangians and Early Power", "Варяги и ранняя власть"),
        paragraphs: [
          t(
            "The word 'Varangians' in medieval sources usually referred to northern warrior-merchants connected with Baltic and river trade routes. They participated in commerce, military service, diplomacy, and princely retinues. Their presence in eastern Europe belonged to a wider network linking Scandinavia, the Baltic, Byzantium, and the lands of Rus.",
            "Слово «варяги» в средневековых источниках обычно обозначало северных воинов-торговцев, связанных с балтийскими и речными путями. Они участвовали в торговле, военной службе, дипломатии и княжеских дружинах. Их присутствие в Восточной Европе было частью широкой сети, связывавшей Скандинавию, Балтику, Византию и земли Руси."
          ),
          t(
            "The chronicle places Rurik in Ladoga and then Novgorod, presenting him as the founder of the ruling line. Even if scholars debate details, the narrative reflects a real process: by the 9th century, northern centers were becoming politically organized and connected to long-distance trade and military leadership.",
            "Летопись помещает Рюрика сначала в Ладогу, а затем в Новгород, представляя его основателем правящей линии. Даже если детали остаются предметом споров, сам рассказ отражает реальный процесс: к IX веку северные центры становились политически организованными и включенными в дальнюю торговлю и военное руководство."
          )
        ]
      },
      {
        heading: t("Historical Significance", "Историческое значение"),
        paragraphs: [
          t(
            "For later Russian historical thought, the episode became a starting point for discussing the relationship between internal development and external influence. Some scholars emphasized the role of Scandinavian elites, while others stressed the maturity of local social structures that could absorb and transform incoming military groups.",
            "Для последующей русской исторической мысли этот эпизод стал исходной точкой спора о соотношении внутреннего развития и внешнего влияния. Одни исследователи подчеркивали роль скандинавской элиты, другие делали акцент на зрелости местных социальных структур, способных принять и преобразовать пришлые военные группы."
          ),
          t(
            "In educational terms, the topic introduces a key principle of medieval history: states rarely appear in a single moment. They emerge through trade, warfare, negotiation, dynastic legitimacy, and cultural exchange. The calling of the Varangians is therefore best understood as a symbol of a broader state-building process.",
            "В учебном смысле эта тема вводит важный принцип средневековой истории: государства редко возникают в одно мгновение. Они складываются через торговлю, войны, переговоры, династическую легитимацию и культурные контакты. Поэтому призвание варягов лучше понимать как символ более широкого процесса государственного становления."
          )
        ]
      }
    ],
    figures: [
      { name: t("Rurik", "Рюрик"), role: t("Founding prince in the chronicle tradition", "Князь-основатель в летописной традиции") }
    ],
    sources: ["soloviev-history", "klyuchevsky-course", "sakharov-textbook"],
    quizPreview: [
      { type: "multiple-choice", prompt: t("Why is the calling of the Varangians important for Russian history?", "Почему призвание варягов важно для русской истории?") },
      { type: "chronology", prompt: t("Place the early rulers of Rus in sequence.", "Расположите ранних правителей Руси по порядку.") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "baptism-of-rus": {
    readingMinutes: 11,
    overview: t(
      "The baptism of Rus under Prince Vladimir became one of the turning points of East Slavic history, linking political authority, religious change, literacy, and international prestige.",
      "Крещение Руси при князе Владимире стало одним из ключевых переломов восточнославянской истории, соединив политическую власть, религиозные перемены, письменность и международный престиж."
    ),
    keyDates: [
      { year: "980", label: t("Vladimir comes to power in Kiev", "Владимир приходит к власти в Киеве") },
      { year: "988", label: t("Traditional date of the baptism of Rus", "Традиционная дата Крещения Руси") }
    ],
    sections: [
      {
        heading: t("Why Vladimir Chose Christianity", "Почему Владимир выбрал христианство"),
        paragraphs: [
          t(
            "By the late 10th century, Kievan Rus had grown into a large polity connected with Byzantium, the steppe, and northern trade routes. A shared religion could strengthen princely authority, support legal and ceremonial unity, and give the state an accepted place among Christian powers.",
            "К концу X века Киевская Русь превратилась в крупное политическое образование, связанное с Византией, степью и северными торговыми путями. Единая религия могла укрепить княжескую власть, поддержать правовое и обрядовое единство и обеспечить государству признанное место среди христианских держав."
          ),
          t(
            "Chronicle tradition ties Vladimir's conversion to contacts with Byzantium and to the marriage alliance with the imperial family. Historians note that the choice of Byzantine Christianity also offered an established liturgical culture, a written tradition, and a sophisticated model of church-state cooperation.",
            "Летописная традиция связывает обращение Владимира с контактами с Византией и брачным союзом с императорским домом. Историки отмечают, что выбор византийского христианства давал также развитую литургическую культуру, письменную традицию и сложившуюся модель взаимодействия церкви и государства."
          )
        ]
      },
      {
        heading: t("The Event and Its Spread", "Событие и его распространение"),
        paragraphs: [
          t(
            "The traditional narrative centers on the baptism of Kiev and the destruction of pagan idols. Yet conversion was not completed in a single day. Christianization moved unevenly across towns and regions, relying on princely support, clergy, church building, and long-term adaptation of local customs.",
            "Традиционный рассказ сосредоточен на крещении киевлян и уничтожении языческих идолов. Однако обращение не завершилось в один день. Христианизация шла неравномерно по городам и землям, опираясь на княжескую поддержку, духовенство, храмовое строительство и длительное приспособление местных обычаев."
          ),
          t(
            "The new faith gradually shaped the calendar, rites of passage, education, and elite culture. The establishment of dioceses and church institutions made Christianity a permanent component of political and social life in Rus.",
            "Новая вера постепенно изменила календарь, обряды жизненного цикла, образование и культуру верхушки общества. Создание епархий и церковных институтов сделало христианство устойчивой частью политической и социальной жизни Руси."
          )
        ]
      },
      {
        heading: t("Cultural Consequences", "Культурные последствия"),
        paragraphs: [
          t(
            "The baptism of Rus accelerated the spread of literacy, translation, and manuscript culture. Church texts, biblical stories, preaching, and legal concepts entered local practice. Over time, this shaped architecture, icon painting, chronicles, and a shared vocabulary of rulership and morality.",
            "Крещение Руси ускорило распространение письменности, переводов и книжной культуры. Церковные тексты, библейские сюжеты, проповедь и правовые понятия вошли в местную практику. Со временем это определило архитектуру, иконопись, летописание и общий язык власти и нравственности."
          ),
          t(
            "In Russian historical memory, the baptism of Rus is remembered not only as a religious act, but as a civilizational choice. It gave Rus durable links with the Christian world while preserving its own political and cultural path.",
            "В русской исторической памяти Крещение Руси понимается не только как религиозный акт, но и как цивилизационный выбор. Оно обеспечило Руси устойчивые связи с христианским миром при сохранении собственного политического и культурного пути."
          )
        ]
      }
    ],
    figures: [
      { name: t("Vladimir the Great", "Владимир Святославич"), role: t("Grand Prince of Kiev", "Великий князь киевский") },
      { name: t("Byzantine clergy", "Византийское духовенство"), role: t("Transmitters of liturgy and church organization", "Проводники литургии и церковной организации") }
    ],
    sources: ["soloviev-history", "klyuchevsky-course", "sakharov-textbook"],
    quizPreview: [
      { type: "matching", prompt: t("Match the consequences of the baptism of Rus with the correct sphere.", "Соотнесите последствия Крещения Руси с правильной сферой.") },
      { type: "multiple-choice", prompt: t("Why was Christianity politically useful for Vladimir?", "Почему христианство было политически выгодно Владимиру?") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "battle-of-kulikovo": {
    readingMinutes: 10,
    overview: t(
      "The Battle of Kulikovo in 1380 was a major military and symbolic victory for Moscow and its allies. It did not end dependence on the Horde immediately, but it reshaped political confidence and memory.",
      "Куликовская битва 1380 года стала крупной военной и символической победой Москвы и ее союзников. Она не прекратила зависимость от Орды сразу, но изменила политическое самосознание и историческую память."
    ),
    keyDates: [
      { year: "1378", label: t("Battle on the Vozha River", "Битва на реке Воже") },
      { year: "1380", label: t("Battle of Kulikovo", "Куликовская битва") },
      { year: "1382", label: t("Tokhtamysh raids Moscow", "Тохтамыш разоряет Москву") }
    ],
    sections: [
      {
        heading: t("The Political Context", "Политический контекст"),
        paragraphs: [
          t(
            "In the late 14th century, northeastern Rus remained connected to the Golden Horde through tribute and formal recognition. At the same time, Moscow was growing stronger as a political center, gathering support from neighboring princes and church leaders.",
            "В конце XIV века Северо-Восточная Русь оставалась связанной с Золотой Ордой системой дани и формального признания. Одновременно Москва усиливалась как политический центр, привлекая поддержку соседних князей и церковных деятелей."
          ),
          t(
            "The conflict with Mamai developed during a period of instability inside the Horde. Dmitry Ivanovich of Moscow used this moment to form a coalition and to present military resistance as both a political and moral cause.",
            "Конфликт с Мамаем разворачивался на фоне нестабильности внутри Орды. Дмитрий Иванович Московский воспользовался этим моментом, чтобы создать коалицию и представить вооруженное сопротивление как политическое и нравственное дело."
          )
        ]
      },
      {
        heading: t("The Battle Itself", "Ход битвы"),
        paragraphs: [
          t(
            "The battle took place on Kulikovo Field near the Don River. Medieval accounts emphasize the tension before the clash, the role of elite cavalry, and the arrival of the ambush regiment, which helped shift the outcome in favor of Moscow's forces.",
            "Сражение произошло на Куликовом поле у Дона. Средневековые повествования подчеркивают напряжение перед столкновением, роль элитной конницы и выступление засадного полка, которое помогло переломить ход битвы в пользу московского войска."
          ),
          t(
            "The victory strengthened Dmitry's prestige, earning him the later epithet 'Donskoy.' It also demonstrated that large-scale coordinated resistance against a Horde-backed opponent was possible.",
            "Победа укрепила престиж Дмитрия, за которым позднее закрепилось прозвище «Донской». Она также показала, что крупномасштабное согласованное сопротивление против противника, опиравшегося на ордынскую силу, возможно."
          )
        ]
      },
      {
        heading: t("Why the Battle Matters", "Почему битва важна"),
        paragraphs: [
          t(
            "Dependence on the Horde did not disappear after 1380, as the raid of Tokhtamysh soon proved. Yet Kulikovo became a turning point in political imagination. It tied Moscow's rise to the language of collective defense, princely leadership, and religious legitimation.",
            "Зависимость от Орды не исчезла после 1380 года, что вскоре показал поход Тохтамыша. Однако Куликово стало поворотным моментом в политическом воображении. Оно связало возвышение Москвы с идеями общей защиты, княжеского лидерства и религиозной легитимации."
          ),
          t(
            "Later Russian culture turned the battle into one of the symbols of national endurance. For historians, its significance lies in both the real military result and the durable memory that shaped the story of state consolidation.",
            "Позднейшая русская культура превратила битву в один из символов национальной стойкости. Для историков ее значение состоит и в реальном военном результате, и в устойчивой памяти, которая повлияла на повествование о собирании государства."
          )
        ]
      }
    ],
    figures: [
      { name: t("Dmitry Donskoy", "Дмитрий Донской"), role: t("Prince of Moscow and coalition leader", "Князь московский и лидер коалиции") },
      { name: t("Mamai", "Мамай"), role: t("Powerful commander in the Horde conflict", "Влиятельный военачальник в ордынском конфликте") }
    ],
    sources: ["soloviev-history", "klyuchevsky-course", "zimin-ivan"],
    quizPreview: [
      { type: "chronology", prompt: t("Place Vozha, Kulikovo, and Tokhtamysh's raid in order.", "Расположите по порядку Вожу, Куликово и поход Тохтамыша.") },
      { type: "multiple-choice", prompt: t("Why did Kulikovo matter even though tribute continued?", "Почему Куликово было важным, хотя выплата дани продолжалась?") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "peter-i": {
    readingMinutes: 12,
    overview: t(
      "Peter I transformed Russian government, military organization, and external orientation. His reign linked state modernization, imperial expansion, and severe social pressure.",
      "Петр I преобразовал российское управление, военную организацию и внешнеполитическую ориентацию. Его правление соединило государственную модернизацию, имперское расширение и жесткое социальное напряжение."
    ),
    keyDates: [
      { year: "1682", label: t("Peter becomes co-ruler", "Петр становится соправителем") },
      { year: "1697-1698", label: t("Grand Embassy", "Великое посольство") },
      { year: "1700-1721", label: t("Northern War", "Северная война") },
      { year: "1703", label: t("Foundation of Saint Petersburg", "Основание Санкт-Петербурга") },
      { year: "1721", label: t("Russia proclaimed an empire", "Россия провозглашена империей") }
    ],
    sections: [
      {
        heading: t("From Court Struggle to Reform", "От дворцовой борьбы к реформам"),
        paragraphs: [
          t(
            "Peter came to power in a state already aware of military and administrative challenges. Contacts with Europe existed before him, but his reign made external comparison into a principle of government action. The young ruler's experience of court conflict and military crisis shaped his determination to rebuild institutions.",
            "Петр пришел к власти в государстве, уже осознававшем военные и административные трудности. Контакты с Европой существовали и до него, но при нем внешнее сравнение стало принципом государственной политики. Опыт придворной борьбы и военных кризисов сформировал его решимость перестроить институты."
          ),
          t(
            "The Grand Embassy exposed Peter to shipbuilding, diplomacy, and urban organization abroad. It did not simply copy Europe, but convinced him that Russia needed a stronger regular army, a navy, new technical skills, and more disciplined administration.",
            "Великое посольство познакомило Петра с кораблестроением, дипломатией и городским устройством за рубежом. Речь шла не о простом копировании Европы, но поездка убедила его, что России нужны сильная регулярная армия, флот, новые технические навыки и более дисциплинированное управление."
          )
        ]
      },
      {
        heading: t("War and Empire", "Война и империя"),
        paragraphs: [
          t(
            "The Northern War against Sweden became the central test of Peter's reign. Early defeats pushed reform forward, while victories such as Poltava changed the strategic balance in northern Europe. By the end of the conflict, Russia had secured a decisive place on the Baltic.",
            "Северная война со Швецией стала главным испытанием петровского времени. Начальные поражения подтолкнули реформы, а победы, включая Полтаву, изменили стратегический баланс в Северной Европе. К концу войны Россия закрепила за собой решающее положение на Балтике."
          ),
          t(
            "The founding of Saint Petersburg was both practical and symbolic. It created a new imperial capital oriented toward maritime trade and European diplomacy, while also demonstrating the state's capacity to mobilize labor and resources on a massive scale.",
            "Основание Санкт-Петербурга было и практическим, и символическим шагом. Новый имперский центр был обращен к морской торговле и европейской дипломатии, одновременно демонстрируя способность государства мобилизовать труд и ресурсы в огромных масштабах."
          )
        ]
      },
      {
        heading: t("Administrative and Social Change", "Административные и социальные перемены"),
        paragraphs: [
          t(
            "Peter reorganized central government, created colleges, introduced the Senate, expanded fiscal oversight, and reformed service hierarchy through the Table of Ranks. These measures sought a state that worked more regularly and depended less on inherited privilege alone.",
            "Петр реорганизовал центральное управление, создал коллегии, учредил Сенат, расширил финансовый контроль и реформировал служебную иерархию через Табель о рангах. Эти меры были направлены на создание государства, действующего более регулярно и менее зависящего только от наследственных привилегий."
          ),
          t(
            "At the same time, the human cost of reform was high. Increased taxation, compulsory service, labor mobilization, and stricter discipline pressed heavily on society. Russian historians therefore view Peter's era as a period of powerful state-building with profound contradictions.",
            "Одновременно цена реформ была высокой. Усиление налогов, обязательная служба, трудовые мобилизации и ужесточение дисциплины тяжело ложились на общество. Поэтому российские историки рассматривают петровскую эпоху как время мощного государственного строительства с глубокими противоречиями."
          )
        ]
      }
    ],
    figures: [
      { name: t("Peter I", "Петр I"), role: t("Tsar and first emperor of Russia", "Царь и первый император России") },
      { name: t("Menshikov", "Меншиков"), role: t("Close associate and military administrator", "Ближайший сподвижник и военный администратор") }
    ],
    sources: ["klyuchevsky-course", "sakharov-textbook", "zimin-ivan"],
    quizPreview: [
      { type: "multiple-choice", prompt: t("What did the Table of Ranks change?", "Что изменила Табель о рангах?") },
      { type: "map", prompt: t("Identify the strategic importance of the Baltic route.", "Определите стратегическое значение балтийского направления.") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "patriotic-war-of-1812": {
    readingMinutes: 12,
    overview: t(
      "The Patriotic War of 1812 was part of the wider Napoleonic Wars, but in Russia it became a defining story of resistance, sacrifice, and strategic endurance.",
      "Отечественная война 1812 года была частью широких наполеоновских войн, но в России она стала определяющим сюжетом сопротивления, жертвы и стратегической стойкости."
    ),
    keyDates: [
      { year: "June 1812", label: t("Napoleon invades Russia", "Наполеон вторгается в Россию") },
      { year: "September 1812", label: t("Battle of Borodino", "Бородинское сражение") },
      { year: "October 1812", label: t("French retreat from Moscow", "Отступление французов из Москвы") },
      { year: "1813-1814", label: t("Foreign campaigns of the Russian army", "Заграничные походы русской армии") }
    ],
    sections: [
      {
        heading: t("War in European Context", "Война в европейском контексте"),
        paragraphs: [
          t(
            "The conflict between Napoleon and Alexander I grew out of changing alliances, continental blockade pressures, and rivalry over the future of Europe. By 1812, diplomacy had failed, and the French emperor assembled an enormous multinational army for the campaign.",
            "Конфликт между Наполеоном и Александром I вырос из меняющихся союзов, давления континентальной блокады и соперничества за будущее Европы. К 1812 году дипломатия зашла в тупик, и французский император собрал для похода огромную многонациональную армию."
          ),
          t(
            "Russian strategy combined withdrawal, preservation of forces, and the use of space. This approach was politically difficult because society expected decisive action, yet it helped wear down the invading army before the crucial battles of the campaign.",
            "Русская стратегия сочетала отступление, сохранение сил и использование пространства страны. Политически такой подход был трудным, потому что общество ожидало решительных действий, но именно он помог измотать вторгшуюся армию еще до ключевых сражений кампании."
          )
        ]
      },
      {
        heading: t("Borodino and the Burning of Moscow", "Бородино и пожар Москвы"),
        paragraphs: [
          t(
            "The Battle of Borodino became one of the bloodiest single-day battles of the age. It did not produce a clear tactical annihilation, but it inflicted heavy losses and entered Russian memory as the moment of collective national steadfastness.",
            "Бородинское сражение стало одной из самых кровопролитных однодневных битв эпохи. Оно не привело к полному тактическому уничтожению противника, но нанесло тяжелые потери и вошло в русскую память как момент общенародной стойкости."
          ),
          t(
            "The abandonment of Moscow was painful and controversial. Yet the occupation did not give Napoleon the political solution he expected. The destruction of supplies, continued Russian resistance, and the coming winter turned the occupation into a trap.",
            "Оставление Москвы было болезненным и спорным решением. Однако занятие города не принесло Наполеону ожидаемого политического результата. Утрата запасов, продолжающееся сопротивление и приближающаяся зима превратили оккупацию в ловушку."
          )
        ]
      },
      {
        heading: t("Memory and Results", "Память и итоги"),
        paragraphs: [
          t(
            "The retreat of the Grande Armée changed the European balance of power. Russia moved from defense to pursuit, and the war fed a broader coalition that eventually entered Paris in 1814.",
            "Отступление Великой армии изменило европейский баланс сил. Россия перешла от обороны к преследованию, и война подпитала широкую коалицию, которая в итоге вошла в Париж в 1814 году."
          ),
          t(
            "In Russian historical culture, 1812 joined military history with literature, memory, and civic mythology. It became a reference point for discussions of patriotism, leadership, and the mobilization of society in moments of extreme danger.",
            "В русской исторической культуре 1812 год соединил военную историю, литературу, память и гражданскую мифологию. Он стал опорной точкой для разговоров о патриотизме, лидерстве и мобилизации общества в моменты крайней опасности."
          )
        ]
      }
    ],
    figures: [
      { name: t("Alexander I", "Александр I"), role: t("Russian emperor during the campaign", "Российский император во время кампании") },
      { name: t("Mikhail Kutuzov", "Михаил Кутузов"), role: t("Commander of the Russian army", "Главнокомандующий русской армией") }
    ],
    sources: ["tarle-1812", "klyuchevsky-course", "sakharov-textbook"],
    quizPreview: [
      { type: "map", prompt: t("Trace the major stages of Napoleon's campaign in Russia.", "Проследите основные этапы похода Наполеона в России.") },
      { type: "multiple-choice", prompt: t("Why did the fall of Moscow not end the war?", "Почему взятие Москвы не завершило войну?") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "october-revolution": {
    readingMinutes: 11,
    overview: t(
      "The October Revolution emerged from war, social crisis, and the weakness of the Provisional Government. It created a new political order whose meaning remains debated by historians.",
      "Октябрьская революция выросла из войны, социального кризиса и слабости Временного правительства. Она создала новый политический порядок, смысл которого до сих пор обсуждается историками."
    ),
    keyDates: [
      { year: "February 1917", label: t("Fall of the monarchy", "Падение монархии") },
      { year: "July 1917", label: t("Escalation of the political crisis", "Обострение политического кризиса") },
      { year: "October 25-26, 1917", label: t("Armed uprising in Petrograd", "Вооруженное восстание в Петрограде") }
    ],
    sections: [
      {
        heading: t("Dual Power and Crisis", "Двоевластие и кризис"),
        paragraphs: [
          t(
            "After the February Revolution, Russia entered a period of unstable coexistence between the Provisional Government and the soviets. The war continued, economic disruption intensified, and land, labor, and national questions remained unresolved.",
            "После Февральской революции Россия вступила в период неустойчивого сосуществования Временного правительства и советов. Война продолжалась, хозяйственный кризис усиливался, а земельный, рабочий и национальный вопросы оставались нерешенными."
          ),
          t(
            "The Bolsheviks increased their influence by offering clear slogans around peace, land, and power to the soviets. Their support grew especially in major cities and among soldiers and workers who had lost confidence in compromise politics.",
            "Большевики усиливали влияние, предлагая ясные лозунги о мире, земле и власти советам. Их поддержка росла особенно в крупных городах, среди солдат и рабочих, утративших доверие к политике компромисса."
          )
        ]
      },
      {
        heading: t("The Seizure of Power", "Взятие власти"),
        paragraphs: [
          t(
            "In October, the Military Revolutionary Committee coordinated the armed uprising in Petrograd. Key communication and transport points were occupied, and the Winter Palace was taken while the Second Congress of Soviets met.",
            "В октябре Военно-революционный комитет координировал вооруженное восстание в Петрограде. Были заняты ключевые узлы связи и транспорта, а Зимний дворец взят в момент работы II Всероссийского съезда Советов."
          ),
          t(
            "The first Soviet decrees addressed peace and land, signaling a new legitimacy rooted in revolutionary action and social transformation. Yet the seizure of power did not settle the future peacefully; it opened the road to civil conflict.",
            "Первые советские декреты были посвящены миру и земле, демонстрируя новую легитимность, основанную на революционном действии и социальной перестройке. Однако взятие власти не разрешило вопрос мирно: оно открыло дорогу гражданскому конфликту."
          )
        ]
      },
      {
        heading: t("Historical Interpretation", "Историческая интерпретация"),
        paragraphs: [
          t(
            "Russian and international historians have long debated whether October should be seen primarily as a workers' revolution, a political coup, or the culmination of a broader social collapse. The answer depends on how one weighs mass participation, party organization, and the context of war.",
            "Российские и зарубежные историки давно спорят, следует ли рассматривать Октябрь прежде всего как рабочую революцию, политический переворот или итог более широкого социального распада. Ответ зависит от того, какой вес придается массовому участию, партийной организации и военному контексту."
          ),
          t(
            "What is beyond dispute is that October transformed the state, social structure, and international role of the former empire. It marked the opening of a new Soviet epoch with consequences far beyond Russia itself.",
            "Несомненно одно: Октябрь преобразил государство, социальную структуру и международную роль бывшей империи. Он открыл новую советскую эпоху с последствиями далеко за пределами самой России."
          )
        ]
      }
    ],
    figures: [
      { name: t("Vladimir Lenin", "Владимир Ленин"), role: t("Leader of the Bolsheviks", "Лидер большевиков") },
      { name: t("Alexander Kerensky", "Александр Керенский"), role: t("Head of the Provisional Government", "Глава Временного правительства") }
    ],
    sources: ["sakharov-textbook", "klyuchevsky-course"],
    quizPreview: [
      { type: "matching", prompt: t("Match the main political forces of 1917 with their goals.", "Соотнесите основные политические силы 1917 года с их целями.") },
      { type: "chronology", prompt: t("Place February, July, and October 1917 in sequence.", "Расположите по порядку Февраль, Июль и Октябрь 1917 года.") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "siege-of-leningrad": {
    readingMinutes: 10,
    overview: t(
      "The Siege of Leningrad was one of the longest and most devastating blockades in modern history. It became a symbol of civilian endurance, military defense, and cultural memory during the Great Patriotic War.",
      "Блокада Ленинграда стала одной из самых длительных и разрушительных осад в новейшей истории. Она стала символом гражданской стойкости, военной обороны и культурной памяти в годы Великой Отечественной войны."
    ),
    keyDates: [
      { year: "September 1941", label: t("The blockade begins", "Начало блокады") },
      { year: "1941-1942", label: t("First and hardest winter", "Первая и самая тяжелая зима") },
      { year: "January 1943", label: t("Blockade is partially broken", "Прорыв блокады") },
      { year: "January 1944", label: t("Blockade is fully lifted", "Полное снятие блокады") }
    ],
    sections: [
      {
        heading: t("Encirclement and Survival", "Окружение и выживание"),
        paragraphs: [
          t(
            "When German and allied forces cut off the city, Leningrad faced catastrophic shortages of food, fuel, and medicine. Civilian life became inseparable from the military defense of the city, and survival depended on rationing, discipline, and improvised logistics.",
            "Когда немецкие и союзные им силы отрезали город, Ленинград столкнулся с катастрофической нехваткой продовольствия, топлива и медикаментов. Повседневная жизнь мирных жителей стала неотделимой от военной обороны города, а выживание зависело от карточной системы, дисциплины и импровизированной логистики."
          ),
          t(
            "The winter of 1941-1942 was especially deadly. Hunger, cold, exhaustion, and bombardment killed enormous numbers of civilians. Diaries and memoirs from the city remain among the most powerful testimonies of wartime suffering.",
            "Зима 1941-1942 годов была особенно смертоносной. Голод, холод, истощение и обстрелы унесли огромное число жизней мирных жителей. Дневники и воспоминания ленинградцев остаются одними из самых сильных свидетельств военного страдания."
          )
        ]
      },
      {
        heading: t("The Road of Life", "Дорога жизни"),
        paragraphs: [
          t(
            "The route across Lake Ladoga became the city's lifeline. It carried food and supplies in, and evacuated civilians out, despite air attacks and severe weather. The route's existence did not remove suffering, but it prevented complete collapse.",
            "Трасса через Ладожское озеро стала жизненной артерией города. По ней доставляли продукты и грузы, а также эвакуировали гражданское население, несмотря на удары с воздуха и суровую погоду. Ее существование не устранило страдания, но не позволило городу окончательно погибнуть."
          ),
          t(
            "Defenders of the city combined frontline combat, anti-air defense, industrial work, and the preservation of cultural institutions. Even under blockade, Leningrad remained a functioning symbolic center of Soviet resilience.",
            "Защитники города совмещали фронтовой бой, противовоздушную оборону, промышленный труд и сохранение культурных учреждений. Даже в условиях блокады Ленинград оставался действующим символическим центром советской стойкости."
          )
        ]
      },
      {
        heading: t("Memory of the Siege", "Память о блокаде"),
        paragraphs: [
          t(
            "The siege occupies a central place in Russian memory of the Great Patriotic War because it reveals the war as a test not only of armies but of entire urban societies. Commemoration focuses on mourning, heroism, and the moral weight of civilian sacrifice.",
            "Блокада занимает центральное место в российской памяти о Великой Отечественной войне, потому что показывает войну как испытание не только для армий, но и для целых городских обществ. Память о ней строится вокруг скорби, героизма и нравственной цены гражданской жертвы."
          ),
          t(
            "For students of history, the topic is essential for understanding total war. It demonstrates how logistics, climate, morale, and civilian endurance can become decisive historical forces.",
            "Для изучающих историю эта тема необходима для понимания тотальной войны. Она показывает, как логистика, климат, моральное состояние и выносливость мирного населения могут становиться решающими историческими силами."
          )
        ]
      }
    ],
    figures: [
      { name: t("Leningrad civilians", "Жители Ленинграда"), role: t("Central actors in the history of survival", "Главные действующие лица истории выживания") },
      { name: t("Military defenders", "Военные защитники"), role: t("Forces holding the city's defense lines", "Силы, удерживавшие оборону города") }
    ],
    sources: ["nekrich-ww2", "sakharov-textbook"],
    quizPreview: [
      { type: "map", prompt: t("Locate the Road of Life and the city's supply lines.", "Покажите Дорогу жизни и линии снабжения города.") },
      { type: "multiple-choice", prompt: t("Why is the siege considered a symbol of total war?", "Почему блокада считается символом тотальной войны?") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "yuri-gagarin": {
    readingMinutes: 8,
    overview: t(
      "Yuri Gagarin's flight on 12 April 1961 became a landmark of Soviet science and a global symbol of the space age.",
      "Полет Юрия Гагарина 12 апреля 1961 года стал вехой советской науки и мировым символом космической эпохи."
    ),
    keyDates: [
      { year: "1959-1960", label: t("Selection and training of the first cosmonaut group", "Отбор и подготовка первого отряда космонавтов") },
      { year: "12 April 1961", label: t("Flight of Vostok 1", "Полет корабля «Восток-1»") }
    ],
    sections: [
      {
        heading: t("From Pilot to Cosmonaut", "От летчика к космонавту"),
        paragraphs: [
          t(
            "Gagarin came from a modest background and trained as a military pilot before entering the first Soviet cosmonaut corps. His technical discipline, calmness under pressure, and ability to represent the mission publicly all mattered in the selection process.",
            "Гагарин происходил из простой семьи и до включения в первый советский отряд космонавтов прошел путь военного летчика. При отборе важны были его техническая подготовка, самообладание и способность достойно представлять миссию публично."
          ),
          t(
            "The Soviet space program brought together engineers, physicians, pilots, and state institutions. Gagarin's mission depended on years of scientific experimentation, rocket design, and intense secrecy during the early Cold War.",
            "Советская космическая программа объединяла инженеров, врачей, летчиков и государственные структуры. Миссия Гагарина стала возможной благодаря многолетним научным экспериментам, разработке ракетной техники и высокой степени секретности в ранний период холодной войны."
          )
        ]
      },
      {
        heading: t("The Flight and Its Meaning", "Полет и его значение"),
        paragraphs: [
          t(
            "Vostok 1 completed a single orbit around Earth. The mission proved that human spaceflight was possible and dramatically advanced Soviet prestige in global competition over science and technology.",
            "«Восток-1» совершил один виток вокруг Земли. Миссия доказала возможность пилотируемого космического полета и резко повысила престиж СССР в мировой конкуренции науки и технологий."
          ),
          t(
            "Gagarin instantly became an international figure. His smile, public appearances, and biography turned him into a cultural symbol of optimism, progress, and peaceful scientific achievement.",
            "Гагарин мгновенно стал международной фигурой. Его улыбка, публичные выступления и биография превратили его в культурный символ оптимизма, прогресса и мирного научного достижения."
          )
        ]
      },
      {
        heading: t("Legacy", "Наследие"),
        paragraphs: [
          t(
            "In Russian historical memory, Gagarin represents both personal courage and collective scientific effort. His flight is studied as a milestone in aerospace history and as part of the broader Soviet project of technological modernization.",
            "В российской исторической памяти Гагарин олицетворяет и личное мужество, и коллективный научный труд. Его полет изучается как рубеж в истории авиации и космонавтики и как часть более широкого советского проекта технологической модернизации."
          ),
          t(
            "The topic also helps students connect political history with the history of science. Space exploration was never just about rockets; it was about institutions, education, engineering, and the public imagination of the future.",
            "Эта тема помогает связать политическую историю с историей науки. Освоение космоса было не только историей ракет, но и историей институтов, образования, инженерии и общественного воображения будущего."
          )
        ]
      }
    ],
    figures: [
      { name: t("Yuri Gagarin", "Юрий Гагарин"), role: t("First human in space", "Первый человек в космосе") },
      { name: t("Sergei Korolev", "Сергей Королев"), role: t("Chief designer of the Soviet space program", "Главный конструктор советской космической программы") }
    ],
    sources: ["space-collection", "sakharov-textbook"],
    quizPreview: [
      { type: "multiple-choice", prompt: t("Why did Gagarin's flight matter beyond technology?", "Почему полет Гагарина был важен не только технологически?") },
      { type: "chronology", prompt: t("Arrange the milestones of the early space race.", "Расположите по порядку ключевые вехи ранней космической гонки.") }
    ],
    availableLanguages: ["en", "ru"]
  },
  "dissolution-of-the-ussr": {
    readingMinutes: 10,
    overview: t(
      "The dissolution of the USSR in 1991 concluded the Soviet period and opened a new stage of Russian and Eurasian history shaped by institutional rupture, sovereignty, and rapid transformation.",
      "Распад СССР в 1991 году завершил советский период и открыл новый этап российской и евразийской истории, определяемый институциональным разрывом, суверенитетом и быстрыми переменами."
    ),
    keyDates: [
      { year: "1985", label: t("Start of perestroika", "Начало перестройки") },
      { year: "1990", label: t("Growth of republican sovereignty claims", "Рост требований республиканского суверенитета") },
      { year: "August 1991", label: t("Failed coup attempt", "Провал августовского путча") },
      { year: "December 1991", label: t("Belovezh agreements and end of the USSR", "Беловежские соглашения и прекращение существования СССР") }
    ],
    sections: [
      {
        heading: t("Perestroika and the Crisis of the Union", "Перестройка и кризис Союза"),
        paragraphs: [
          t(
            "Perestroika aimed to renew the Soviet system through economic reform, openness, and limited political restructuring. Instead, it exposed deep structural problems: stagnation, regional tensions, weakened party control, and a loss of confidence in the existing model.",
            "Перестройка была направлена на обновление советской системы через экономические реформы, гласность и ограниченную политическую перестройку. Вместо этого она выявила глубокие структурные проблемы: застой, региональные противоречия, ослабление партийного контроля и утрату доверия к прежней модели."
          ),
          t(
            "As public debate widened, republics pressed harder for sovereignty, and union institutions found it increasingly difficult to hold together a state built on centralized authority. The crisis became constitutional, economic, and ideological at the same time.",
            "По мере расширения публичной дискуссии республики все настойчивее требовали суверенитета, а союзным институтам становилось все труднее удерживать государство, построенное на централизованной власти. Кризис одновременно стал конституционным, экономическим и идеологическим."
          )
        ]
      },
      {
        heading: t("August 1991 and the End of the Union", "Август 1991 года и конец Союза"),
        paragraphs: [
          t(
            "The attempted coup in August 1991 accelerated the collapse of central authority. Rather than restoring control, it discredited the remaining union leadership and strengthened republican governments, especially the institutions of the Russian Soviet Federative Socialist Republic.",
            "Попытка переворота в августе 1991 года ускорила распад центральной власти. Вместо восстановления контроля она дискредитировала остатки союзного руководства и усилила республиканские правительства, особенно институты РСФСР."
          ),
          t(
            "In December 1991, the leaders of Russia, Ukraine, and Belarus signed the Belovezh agreements, declaring that the USSR had ceased to exist and creating the Commonwealth of Independent States. Soon after, the Soviet presidency formally ended.",
            "В декабре 1991 года руководители России, Украины и Белоруссии подписали Беловежские соглашения, заявив о прекращении существования СССР и создании Содружества Независимых Государств. Вскоре после этого советское президентство было официально прекращено."
          )
        ]
      },
      {
        heading: t("Historical Consequences", "Исторические последствия"),
        paragraphs: [
          t(
            "The dissolution of the USSR did not simply redraw borders. It transformed economic systems, military structures, social identities, and the geopolitical map of Eurasia. For Russia, it meant building new state institutions while managing a profound transition shock.",
            "Распад СССР не сводился к изменению границ. Он преобразовал экономические системы, военные структуры, социальные идентичности и геополитическую карту Евразии. Для России это означало построение новых государственных институтов на фоне мощного переходного шока."
          ),
          t(
            "Historians study 1991 as the end of one long 20th-century project and the beginning of another, still unfinished period. Understanding the dissolution is essential for explaining the politics, economics, and memory debates of post-Soviet Russia.",
            "Историки рассматривают 1991 год как завершение одного большого проекта XX века и начало другого, еще незавершенного периода. Понимание распада необходимо для объяснения политики, экономики и споров о памяти в постсоветской России."
          )
        ]
      }
    ],
    figures: [
      { name: t("Mikhail Gorbachev", "Михаил Горбачев"), role: t("Last leader of the USSR", "Последний руководитель СССР") },
      { name: t("Boris Yeltsin", "Борис Ельцин"), role: t("Leader of the RSFSR during the transition", "Лидер РСФСР в период перехода") }
    ],
    sources: ["sakharov-textbook"],
    quizPreview: [
      { type: "chronology", prompt: t("Arrange perestroika, the August coup, and the Belovezh agreements.", "Расположите по порядку перестройку, августовский путч и Беловежские соглашения.") },
      { type: "multiple-choice", prompt: t("Why did the failed coup accelerate the breakup of the USSR?", "Почему провал путча ускорил распад СССР?") }
    ],
    availableLanguages: ["en", "ru"]
  }
};
