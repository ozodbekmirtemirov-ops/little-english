/* LITTLE ENGLISH ADVENTURE — data: islands, 320 words, 30-day plan, stickers.
   ES5 only (old Android browsers). */
var LEA_DATA = (function () {

  // Islands (worlds). order = unlock order on the map.
  var ISLANDS = [
    { id: 'animals',   en: 'Animal Island',   ru: 'Остров зверей',      color: '#F6A04D', bg: '#FFE7C7', icon: 'lion',      x: 12, y: 30 },
    { id: 'fruit',     en: 'Fruit Island',    ru: 'Фруктовый остров',   color: '#7CC36E', bg: '#E3F5DA', icon: 'apple',     x: 27, y: 62 },
    { id: 'toys',      en: 'Toy Town',        ru: 'Город игрушек',      color: '#B48CE0', bg: '#EFE4FB', icon: 'teddy',     x: 40, y: 26 },
    { id: 'colors',    en: 'Color Forest',    ru: 'Цветной лес',        color: '#5FB7E8', bg: '#DFF1FB', icon: 'rainbow',   x: 52, y: 64 },
    { id: 'family',    en: 'Family Village',  ru: 'Деревня семьи',      color: '#F28FA6', bg: '#FDE4EA', icon: 'family',    x: 64, y: 24 },
    { id: 'food',      en: 'Food Island',     ru: 'Остров еды',         color: '#F3C64B', bg: '#FFF4D2', icon: 'cake',      x: 78, y: 56 },
    { id: 'body',      en: 'Body Island',     ru: 'Остров тела',        color: '#F49A7E', bg: '#FDE6DE', icon: 'hand',      x: 88, y: 22 },
    { id: 'numbers',   en: 'Number Mountain', ru: 'Гора чисел',         color: '#8A9BE8', bg: '#E6EAFB', icon: 'three',     x: 13, y: 132 },
    { id: 'weather',   en: 'Weather Island',  ru: 'Остров погоды',      color: '#6CC5D6', bg: '#DDF4F8', icon: 'cloud',     x: 28, y: 100 },
    { id: 'adventure', en: 'Adventure World', ru: 'Мир приключений',    color: '#D9A35B', bg: '#F8EBD7', icon: 'treasure',  x: 42, y: 136 },
    { id: 'home',      en: 'Home Island',     ru: 'Домашний остров',    color: '#E7A6C8', bg: '#FBE7F1', icon: 'house',     x: 55, y: 102 },
    { id: 'transport', en: 'Transport Island',ru: 'Остров транспорта',  color: '#EE7F6B', bg: '#FDE2DD', icon: 'bus',       x: 68, y: 138 },
    { id: 'ocean',     en: 'Ocean World',     ru: 'Мир океана',         color: '#4FA3E0', bg: '#DCEEFB', icon: 'whale',     x: 81, y: 100 },
    { id: 'nature',    en: 'Nature World',    ru: 'Мир природы',        color: '#62B26A', bg: '#DFF2E0', icon: 'tree',      x: 90, y: 140 },
    { id: 'action',    en: 'Action World',    ru: 'Мир действий',       color: '#F0915A', bg: '#FDE6D8', icon: 'jump',      x: 30, y: 172 },
    { id: 'phrases',   en: 'Hello Harbour',   ru: 'Гавань «Привет»',    color: '#9C8FE0', bg: '#ECE9FB', icon: 'hello',     x: 66, y: 176 }
  ];

  // id|english|russian|level  (id omitted => id = english lowercased)
  var RAW = {
    animals: 'cat|cat|кошка|1;dog|dog|собака|1;bird|bird|птичка|1;fish|fish|рыбка|1;rabbit|rabbit|кролик|2;mouse|mouse|мышка|2;cow|cow|корова|2;pig|pig|свинка|2;horse|horse|лошадка|2;sheep|sheep|овечка|2;duck|duck|уточка|2;chicken|chicken|курочка|2;bear|bear|медведь|2;lion|lion|лев|3;tiger|tiger|тигр|3;elephant|elephant|слон|3;monkey|monkey|обезьянка|3;frog|frog|лягушка|3;snake|snake|змея|3;giraffe|giraffe|жираф|3',
    fruit: 'apple|apple|яблоко|1;banana|banana|банан|1;orange|orange|апельсин|2;grapes|grapes|виноград|2;pear|pear|груша|2;strawberry|strawberry|клубника|2;lemon|lemon|лимон|2;cherry|cherry|вишня|2;watermelon|watermelon|арбуз|3;pineapple|pineapple|ананас|3;peach|peach|персик|3;plum|plum|слива|3;mango|mango|манго|3;kiwi|kiwi|киви|3;coconut|coconut|кокос|3;melon|melon|дыня|3;apricot|apricot|абрикос|3;lime|lime|лайм|4;raspberry|raspberry|малина|4;blueberry|blueberry|черника|4',
    toys: 'ball|ball|мяч|1;doll|doll|кукла|2;teddy|teddy bear|мишка|2;kite|kite|воздушный змей|2;robot|robot|робот|2;blocks|blocks|кубики|2;drum|drum|барабан|2;balloon|balloon|шарик|2;yoyo|yo-yo|йо-йо|3;puzzle|puzzle|пазл|3;top|spinning top|юла|3;crayons|crayons|мелки|3;bubbles|bubbles|мыльные пузыри|3;slide|slide|горка|3;swing|swing|качели|3;whistle|whistle|свисток|3;trumpet|trumpet|труба|3;guitar|guitar|гитара|3;rockinghorse|rocking horse|лошадка-качалка|4;toybox|toy box|ящик для игрушек|4',
    colors: 'red|red|красный|1;blue|blue|синий|1;green|green|зелёный|1;yellow|yellow|жёлтый|2;c_orange|orange|оранжевый|2;pink|pink|розовый|2;purple|purple|фиолетовый|2;brown|brown|коричневый|2;black|black|чёрный|2;white|white|белый|2;heart|heart|сердечко|2;grey|grey|серый|3;circle|circle|круг|3;square|square|квадрат|3;triangle|triangle|треугольник|3;gold|gold|золотой|4;silver|silver|серебряный|4;rectangle|rectangle|прямоугольник|4;oval|oval|овал|4;diamond|diamond|ромб|4',
    family: 'mum|Mum|мама|1;dad|Dad|папа|1;baby|baby|малыш|2;brother|brother|брат|2;sister|sister|сестра|2;grandma|grandma|бабушка|2;grandad|grandad|дедушка|2;family|family|семья|2;boy|boy|мальчик|2;girl|girl|девочка|2;man|man|мужчина|3;woman|woman|женщина|3;friend|friend|друг|3;teacher|teacher|учитель|3;doctor|doctor|врач|3;king|king|король|3;queen|queen|королева|3;princess|princess|принцесса|3;farmer|farmer|фермер|4;cook|cook|повар|4',
    food: 'milk|milk|молоко|1;water|water|вода|1;bread|bread|хлеб|2;cheese|cheese|сыр|2;egg|egg|яйцо|2;cake|cake|торт|2;juice|juice|сок|2;tea|tea|чай|2;pizza|pizza|пицца|2;icecream|ice cream|мороженое|2;carrot|carrot|морковка|2;soup|soup|суп|3;rice|rice|рис|3;biscuit|biscuit|печенье|3;chocolate|chocolate|шоколад|3;sandwich|sandwich|бутерброд|3;honey|honey|мёд|3;potato|potato|картошка|3;tomato|tomato|помидор|3;cucumber|cucumber|огурец|3',
    body: 'head|head|голова|2;eye|eye|глаз|2;ear|ear|ухо|2;nose|nose|нос|2;mouth|mouth|рот|2;hand|hand|ладошка|2;foot|foot|стопа|2;leg|leg|нога|3;arm|arm|рука|3;hair|hair|волосы|3;teeth|teeth|зубы|3;finger|finger|пальчик|3;face|face|лицо|3;tummy|tummy|животик|3;knee|knee|коленка|4;toes|toes|пальчики ног|4;neck|neck|шея|4;shoulders|shoulders|плечи|4;chin|chin|подбородок|4;thumb|thumb|большой палец|4',
    numbers: 'one|one|один|2;two|two|два|2;three|three|три|2;four|four|четыре|2;five|five|пять|2;six|six|шесть|3;seven|seven|семь|3;eight|eight|восемь|3;nine|nine|девять|3;ten|ten|десять|3;eleven|eleven|одиннадцать|4;twelve|twelve|двенадцать|4;thirteen|thirteen|тринадцать|4;fourteen|fourteen|четырнадцать|4;fifteen|fifteen|пятнадцать|4;sixteen|sixteen|шестнадцать|5;seventeen|seventeen|семнадцать|5;eighteen|eighteen|восемнадцать|5;nineteen|nineteen|девятнадцать|5;twenty|twenty|двадцать|5',
    weather: 'sun|sun|солнышко|1;rain|rain|дождик|2;snow|snow|снег|2;cloud|cloud|облако|2;rainbow|rainbow|радуга|2;umbrella|umbrella|зонтик|2;hat|hat|шапка|2;wind|wind|ветер|3;storm|storm|гроза|3;hot|hot|жарко|3;cold|cold|холодно|3;snowman|snowman|снеговик|3;coat|coat|пальто|3;scarf|scarf|шарф|3;boots|boots|сапожки|3;lightning|lightning|молния|4;fog|fog|туман|4;gloves|gloves|перчатки|4;sunglasses|sunglasses|солнечные очки|4;puddle|puddle|лужа|4',
    adventure: 'book|book|книга|1;bag|bag|сумка|2;key|key|ключ|2;door|door|дверь|2;box|box|коробка|2;clock|clock|часы|2;phone|phone|телефон|2;pencil|pencil|карандаш|2;present|present|подарок|2;map|map|карта|3;treasure|treasure|сокровище|3;torch|torch|фонарик|3;crown|crown|корона|3;castle|castle|замок|3;tent|tent|палатка|3;camera|camera|фотоаппарат|3;bell|bell|колокольчик|3;rope|rope|верёвка|4;compass|compass|компас|4;ladder|ladder|лестница|4',
    home: 'house|house|дом|1;bed|bed|кровать|2;chair|chair|стул|2;table|table|стол|2;window|window|окно|2;cup|cup|чашка|2;spoon|spoon|ложка|2;sofa|sofa|диван|3;lamp|lamp|лампа|3;plate|plate|тарелка|3;fork|fork|вилка|3;bath|bath|ванна|3;towel|towel|полотенце|3;soap|soap|мыло|3;toothbrush|toothbrush|зубная щётка|3;tv|TV|телевизор|3;fridge|fridge|холодильник|3;pillow|pillow|подушка|3;mirror|mirror|зеркало|3;kettle|kettle|чайник|4',
    transport: 'car|car|машинка|1;bus|bus|автобус|2;train|train|поезд|2;plane|plane|самолёт|2;boat|boat|лодка|2;bike|bike|велосипед|2;lorry|lorry|грузовик|3;taxi|taxi|такси|3;ship|ship|корабль|3;helicopter|helicopter|вертолёт|3;rocket|rocket|ракета|3;tractor|tractor|трактор|3;scooter|scooter|самокат|3;motorbike|motorbike|мотоцикл|4;fireengine|fire engine|пожарная машина|4;ambulance|ambulance|скорая помощь|4;policecar|police car|полицейская машина|4;van|van|фургон|4;submarine|submarine|подводная лодка|4;airballoon|hot-air balloon|воздушный шар|4',
    ocean: 'sea|sea|море|3;whale|whale|кит|3;dolphin|dolphin|дельфин|3;shark|shark|акула|3;octopus|octopus|осьминог|3;crab|crab|краб|3;turtle|turtle|черепаха|3;penguin|penguin|пингвин|3;shell|shell|ракушка|3;starfish|starfish|морская звезда|4;jellyfish|jellyfish|медуза|4;seahorse|seahorse|морской конёк|4;seal|seal|тюлень|4;wave|wave|волна|4;beach|beach|пляж|4;sand|sand|песок|4;island|island|остров|4;lobster|lobster|омар|5;coral|coral|коралл|5;seaweed|seaweed|водоросли|5',
    nature: 'tree|tree|дерево|1;flower|flower|цветок|1;grass|grass|травка|2;leaf|leaf|листик|2;moon|moon|луна|2;star|star|звёздочка|2;butterfly|butterfly|бабочка|2;sky|sky|небо|3;mountain|mountain|гора|3;river|river|река|3;rock|rock|камень|3;bee|bee|пчёлка|3;ant|ant|муравей|3;ladybird|ladybird|божья коровка|3;spider|spider|паучок|3;snail|snail|улитка|3;mushroom|mushroom|грибок|3;owl|owl|сова|3;nest|nest|гнездо|4;worm|worm|червячок|4',
    action: 'run|run|бегать|3;jump|jump|прыгать|3;walk|walk|ходить|3;swim|swim|плавать|3;eat|eat|кушать|3;drink|drink|пить|3;sleep|sleep|спать|3;dance|dance|танцевать|3;clap|clap|хлопать|3;sing|sing|петь|4;read|read|читать|4;write|write|писать|4;draw|draw|рисовать|4;sit|sit down|садиться|4;stand|stand up|вставать|4;wave_hi|wave|махать рукой|4;cry|cry|плакать|4;laugh|laugh|смеяться|4;play|play|играть|4;climb|climb|лазать|5',
    phrases: 'hello|Hello!|Привет!|4;goodbye|Goodbye!|Пока!|4;thankyou|Thank you!|Спасибо!|4;please|Please!|Пожалуйста!|4;yes|Yes!|Да!|4;no|No!|Нет!|4;goodmorning|Good morning!|Доброе утро!|4;goodnight|Good night!|Спокойной ночи!|4;howareyou|How are you?|Как дела?|4;imfine|I\'m fine, thank you!|У меня всё хорошо, спасибо!|5;whatsyourname|What\'s your name?|Как тебя зовут?|5;letsplay|Let\'s play!|Давай играть!|5;comehere|Come here!|Иди сюда!|5;sitdown|Sit down, please.|Садись, пожалуйста.|5;imhappy|I\'m happy!|Я рад!|5;imhungry|I\'m hungry.|Я хочу кушать.|5;iseeacat|I can see a cat.|Я вижу кошку.|5;ilikeapples|I like apples.|Я люблю яблоки.|5;itsred|It\'s red.|Оно красное.|5;iloveyou|I love you, Mum!|Я люблю тебя, мама!|5'
  };

  var WORDS = [];
  var BY_ID = {};
  var ISLAND_WORDS = {};
  var i, j, parts, w;
  for (i = 0; i < ISLANDS.length; i++) {
    var isl = ISLANDS[i];
    ISLAND_WORDS[isl.id] = [];
    parts = RAW[isl.id].split(';');
    for (j = 0; j < parts.length; j++) {
      var f = parts[j].split('|');
      w = {
        id: f[0], en: f[1], ru: f[2], level: parseInt(f[3], 10),
        island: isl.id, category: isl.id,
        phrase: isl.id === 'phrases',
        art: f[0],          // key in LEA_ART
        audio: 'assets/audio/en/' + f[0] + '.mp3',
        custom: false
      };
      WORDS.push(w);
      BY_ID[w.id] = w;
      ISLAND_WORDS[isl.id].push(w.id);
    }
  }

  // ---- 30-day starter plan -------------------------------------------------
  // new: words introduced that day; games: recommended mini-games; goal: small goal.
  var PLAN_NEW = [
    ['apple', 'cat'], ['dog', 'sun'], ['ball', 'car'], ['milk', 'water'], [],
    ['book', 'house'], ['banana', 'bird'], ['fish', 'tree'], ['flower', 'red'], [],
    ['blue', 'green'], ['mum', 'dad'], ['baby', 'hello'], ['one', 'two'], [],
    ['duck', 'cow'], ['orange', 'grapes'], ['teddy', 'balloon'], ['yellow', 'pink'], [],
    ['bread', 'egg'], ['eye', 'nose'], ['three', 'goodbye'], ['bus', 'boat'], [],
    ['cake', 'icecream'], ['mouth', 'hand'], ['pig', 'rabbit'], ['bed', 'cup'], []
  ];
  var PLAN_GAMES = [
    ['listen', 'memory'], ['listen', 'whatisit'], ['listen', 'puzzle'], ['memory', 'tap'], ['disappear', 'memory'],
    ['listen', 'puzzle'], ['whatisit', 'tap'], ['world', 'memory'], ['listen', 'puzzle'], ['sort', 'disappear'],
    ['tap', 'memory'], ['whatisit', 'listen'], ['puzzle', 'animal'], ['tap', 'memory'], ['adventure', 'disappear'],
    ['animal', 'listen'], ['sort', 'memory'], ['puzzle', 'world'], ['tap', 'whatisit'], ['adventure', 'sort'],
    ['world', 'memory'], ['listen', 'whatisit'], ['tap', 'puzzle'], ['world', 'sort'], ['adventure', 'disappear'],
    ['memory', 'puzzle'], ['whatisit', 'tap'], ['animal', 'sort'], ['world', 'listen'], ['adventure', 'memory']
  ];
  var REVIEW_OFFSETS = [1, 2, 4, 7, 14, 30];
  var PLAN = [];
  var introducedOn = {};
  for (i = 0; i < PLAN_NEW.length; i++) {
    for (j = 0; j < PLAN_NEW[i].length; j++) introducedOn[PLAN_NEW[i][j]] = i + 1;
  }
  for (i = 0; i < PLAN_NEW.length; i++) {
    var day = i + 1, review = [], k, d;
    for (k = 0; k < REVIEW_OFFSETS.length; k++) {
      d = day - REVIEW_OFFSETS[k];
      if (d < 1) continue;
      for (j = 0; j < PLAN_NEW[d - 1].length; j++) review.push(PLAN_NEW[d - 1][j]);
    }
    if (!PLAN_NEW[i].length) { // review day: all words of the last 5 days
      for (d = Math.max(1, day - 5); d < day; d++)
        for (j = 0; j < PLAN_NEW[d - 1].length; j++)
          if (review.indexOf(PLAN_NEW[d - 1][j]) < 0) review.push(PLAN_NEW[d - 1][j]);
    }
    review = review.slice(0, 8);
    var nw = PLAN_NEW[i];
    var island = nw.length ? BY_ID[nw[0]].island : 'review';
    PLAN.push({
      day: day,
      newWords: nw,
      review: review,
      games: PLAN_GAMES[i],
      island: island,
      goal: nw.length ? ('Выучить: ' + nw.map(function (x) { return BY_ID[x].en; }).join(', ') + ' и собрать 10 звёзд')
                      : 'День повторения: собрать 10 звёзд со знакомыми словами',
      reward: day === 30 ? 'golden_trophy' : null
    });
  }

  // Order for new words after the plan is finished (or when queue is short).
  var LEARN_ORDER = [];
  var planned = {};
  for (i = 0; i < PLAN_NEW.length; i++) for (j = 0; j < PLAN_NEW[i].length; j++) { LEARN_ORDER.push(PLAN_NEW[i][j]); planned[PLAN_NEW[i][j]] = 1; }
  for (var lv = 1; lv <= 5; lv++) {
    for (i = 0; i < ISLANDS.length; i++) {
      var ids = ISLAND_WORDS[ISLANDS[i].id];
      for (j = 0; j < ids.length; j++) if (!planned[ids[j]] && BY_ID[ids[j]].level === lv) { LEARN_ORDER.push(ids[j]); planned[ids[j]] = 1; }
    }
  }

  // ---- Stickers -------------------------------------------------------------
  // type: what is counted; n: threshold. why: shown/spoken to the child.
  var STICKERS = [
    { id: 'happy_tiger',   en: 'Happy Tiger',   type: 'sessions', n: 1,  why: 'за первое занятие' },
    { id: 'little_apple',  en: 'Little Apple',  type: 'words',    n: 1,  why: 'за первое выученное слово' },
    { id: 'happy_banana',  en: 'Happy Banana',  type: 'sessions', n: 3,  why: 'за три занятия' },
    { id: 'super_cat',     en: 'Super Cat',     type: 'words',    n: 5,  why: 'за пять новых слов' },
    { id: 'butterfly',     en: 'Butterfly',     type: 'games',    n: 1,  why: 'за первую игру' },
    { id: 'sunny',         en: 'Sunny Day',     type: 'streak',   n: 3,  why: 'за три дня подряд' },
    { id: 'rainbow',       en: 'Rainbow',       type: 'words',    n: 10, why: 'за десять слов' },
    { id: 'dinosaur',      en: 'Dinosaur',      type: 'sessions', n: 7,  why: 'за семь занятий' },
    { id: 'little_star',   en: 'Little Star',   type: 'stars',    n: 50, why: 'за пятьдесят звёзд' },
    { id: 'teddy_bear',    en: 'Teddy Bear',    type: 'games',    n: 5,  why: 'за пять игр' },
    { id: 'explorer',      en: 'Explorer',      type: 'islands',  n: 3,  why: 'за три открытых острова' },
    { id: 'gold_medal',    en: 'Gold Medal',    type: 'mastered', n: 1,  why: 'за первое освоенное слово' },
    { id: 'rocket',        en: 'Rocket',        type: 'words',    n: 20, why: 'за двадцать слов' },
    { id: 'treasure_chest',en: 'Treasure',      type: 'adventure',n: 1,  why: 'за первое приключение' },
    { id: 'memory_owl',    en: 'Memory Owl',    type: 'memory',   n: 3,  why: 'за три игры «Найди пару»' },
    { id: 'super_week',    en: 'Super Week',    type: 'streak',   n: 7,  why: 'за неделю без пропусков' },
    { id: 'ocean_friend',  en: 'Ocean Friend',  type: 'island:ocean', n: 1, why: 'за открытие Мира океана' },
    { id: 'big_moon',      en: 'Big Moon',      type: 'stars',    n: 150,why: 'за сто пятьдесят звёзд' },
    { id: 'super_brain',   en: 'Super Brain',   type: 'mastered', n: 10, why: 'за десять освоенных слов' },
    { id: 'magic_crown',   en: 'Magic Crown',   type: 'words',    n: 50, why: 'за пятьдесят слов' },
    { id: 'island_master', en: 'Island Master', type: 'completeIsland', n: 1, why: 'за целый пройденный остров' },
    { id: 'golden_trophy', en: 'Golden Trophy', type: 'sessions', n: 30, why: 'за тридцать занятий' },
    { id: 'unicorn',       en: 'Unicorn',       type: 'words',    n: 100,why: 'за сто слов' },
    { id: 'world_star',    en: 'World Star',    type: 'words',    n: 300,why: 'за все слова приключения' }
  ];

  var GAMES = [
    { id: 'listen',    en: 'Listen and Find',     ru: 'Послушай и найди',    icon: 'ear',       color: '#5FB7E8' },
    { id: 'disappear', en: 'What Disappeared?',   ru: 'Что пропало?',        icon: 'box',       color: '#B48CE0' },
    { id: 'memory',    en: 'Memory Match',        ru: 'Найди пару',          icon: 'owl',       color: '#F28FA6' },
    { id: 'animal',    en: 'Find the Animal',     ru: 'Найди зверька',       icon: 'lion',      color: '#F6A04D' },
    { id: 'tap',       en: 'Listen and Tap',      ru: 'Лопни шарик',         icon: 'balloon',   color: '#EE7F6B' },
    { id: 'puzzle',    en: 'Picture Puzzle',      ru: 'Собери картинку',     icon: 'puzzle',    color: '#7CC36E' },
    { id: 'sort',      en: 'Sort the Things',     ru: 'Разложи по домикам',  icon: 'toybox',    color: '#F3C64B' },
    { id: 'whatisit',  en: 'What Is It?',         ru: 'Что это?',            icon: 'bell',      color: '#8A9BE8' },
    { id: 'world',     en: 'Find It in the World',ru: 'Найди на острове',    icon: 'map',       color: '#6CC5D6' },
    { id: 'adventure', en: 'Little Adventure',    ru: 'Маленькое приключение',icon: 'treasure', color: '#D9A35B' }
  ];

  var PRAISE = ['Fantastic!', 'Great job!', 'Well done!', "You're amazing!", "That's right!", 'Brilliant!', 'Super!', 'Excellent!', 'Lovely!', 'Wonderful!'];
  var PRAISE_RU = ['Молодец', 'Умница', 'Отлично', 'Здорово', 'Супер', 'Ура', 'Прекрасно', 'Великолепно'];

  return {
    ISLANDS: ISLANDS, WORDS: WORDS, BY_ID: BY_ID, ISLAND_WORDS: ISLAND_WORDS,
    PLAN: PLAN, LEARN_ORDER: LEARN_ORDER, STICKERS: STICKERS, GAMES: GAMES,
    PRAISE: PRAISE, PRAISE_RU: PRAISE_RU
  };
})();
