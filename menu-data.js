// Номер WhatsApp ресторана ХАН-ТЕҢИРИ (международный формат без +)
const RESTAURANT_WHATSAPP = '996706766767';

// Переводы интерфейса (RU / KG / EN)
const UI_I18N = {
  ru: {
    back: '← На главную',
    searchPlaceholder: 'Поиск блюда...',
    cartTitle: 'Ваш заказ',
    noteLabel: 'Комментарий / номер домика или стола',
    notePlaceholder: 'Например: Барнхаус №3 или стол на террасе',
    totalLabel: 'Итого:',
    sendWa: 'Отправить заказ в WhatsApp',
    cartWord: 'Корзина',
    currency: 'сом',
    emptySearch: 'Ничего не найдено по вашему запросу',
    emptyCart: 'Корзина пока пуста'
  },
  kg: {
    back: '← Башкы бетке',
    searchPlaceholder: 'Тамак издөө...',
    cartTitle: 'Сиздин буйрутма',
    noteLabel: 'Комментарий / үй же үстөл номери',
    notePlaceholder: 'Мисалы: Барнхаус №3 же террасадагы үстөл',
    totalLabel: 'Жалпы:',
    sendWa: 'WhatsApp аркылуу жөнөтүү',
    cartWord: 'Себет',
    currency: 'сом',
    emptySearch: 'Сурооңуз боюнча эч нерсе табылган жок',
    emptyCart: 'Себет азырынча бош'
  },
  en: {
    back: '← Home',
    searchPlaceholder: 'Search dishes...',
    cartTitle: 'Your Order',
    noteLabel: 'Comment / cabin or table number',
    notePlaceholder: 'E.g., Barnhouse #3 or terrace table',
    totalLabel: 'Total:',
    sendWa: 'Send order via WhatsApp',
    cartWord: 'Cart',
    currency: 'KGS',
    emptySearch: 'No dishes found',
    emptyCart: 'Your cart is empty'
  }
};

// Категории и блюда (фотографии положите в папку image/menu/)
const MENU_CATEGORIES = [
  {
    id: 'cat-breakfast',
    title: { ru: 'Завтраки', kg: 'Эртең мененки тамак', en: 'Breakfast' },
    items: [
      {
        id: 'bf-1',
        name: { ru: 'Шакшука по-горски', kg: 'Тоо шакшукасы', en: 'Mountain Shakshuka' },
        desc: {
          ru: 'Яйца в пряном томатном соусе с печёным перцем и зеленью',
          kg: 'Бышырылган калемпир жана көк чөп кошулган жыпар жыттуу помидор соусундагы жумуртка',
          en: 'Eggs poached in spiced tomato sauce with roasted peppers and fresh herbs'
        },
        weight: { ru: '320 г', kg: '320 г', en: '320 g' },
        price: 390,
        img: 'image/menu/bf-1.webp'
      },
      {
        id: 'bf-2',
        name: { ru: 'Каша овсяная с ягодами', kg: 'Мөмөлүү сулу боткосу', en: 'Oatmeal with Berries' },
        desc: {
          ru: 'На фермерском молоке со сливочным маслом и лесными ягодами',
          kg: 'Фермердик сүткө каймак май жана токой мөмөлөрү кошулуп бышырылган ботко',
          en: 'Cooked in farm milk with butter and wild forest berries'
        },
        weight: { ru: '280 г', kg: '280 г', en: '280 g' },
        price: 290,
        img: 'image/menu/bf-2.webp'
      },
      {
        id: 'bf-3',
        name: { ru: 'Сырники со сметаной и мёдом', kg: 'Каймак жана бал кошулган сырниктер', en: 'Cottage Cheese Pancakes' },
        desc: {
          ru: 'Нежные творожные сырники с горным мёдом',
          kg: 'Тоо балы менен берилүүчү назик быштак сырниктери',
          en: 'Tender syrniki served with sour cream and mountain honey'
        },
        weight: { ru: '250 г', kg: '250 г', en: '250 g' },
        price: 360,
        img: 'image/menu/bf-3.webp'
      }
    ]
  },
  {
    id: 'cat-bakery',
    title: { ru: 'Выпечка', kg: 'Нан азыктары', en: 'Bakery' },
    items: [
      {
        id: 'bk-1',
        name: { ru: 'Боорсоки со сметаной', kg: 'Каймак кошулган боорсок', en: 'Boorsok with Sour Cream' },
        desc: {
          ru: 'Традиционные пышные боорсоки с домашним каймаком',
          kg: 'Үй каймагы менен берилүүчү салттуу көпкөн боорсоктор',
          en: 'Traditional fluffy fried dough served with homemade kaymak'
        },
        weight: { ru: '300 г', kg: '300 г', en: '300 g' },
        price: 280,
        img: 'image/menu/bk-1.webp'
      },
      {
        id: 'bk-2',
        name: { ru: 'Лепёшка из тандыра', kg: 'Тандыр нан', en: 'Tandoor Flatbread' },
        desc: {
          ru: 'Свежая горячая лепёшка с кунжутом',
          kg: 'Күнжүт себилген жаңы ысык тандыр нан',
          en: 'Freshly baked hot flatbread topped with sesame seeds'
        },
        weight: { ru: '220 г', kg: '220 г', en: '220 g' },
        price: 90,
        img: 'image/menu/bk-2.webp'
      },
      {
        id: 'bk-3',
        name: { ru: 'Хачапури по-аджарски', kg: 'Аджар хачапуриси', en: 'Adjarian Khachapuri' },
        desc: {
          ru: 'Лодочка из сдобного теста с сулугуни и желтком',
          kg: 'Сулугуни сыры жана жумуртканын сарысы кошулган кайыкча нан',
          en: 'Boat-shaped baked bread filled with suluguni cheese and egg yolk'
        },
        weight: { ru: '380 г', kg: '380 г', en: '380 g' },
        price: 490,
        img: 'image/menu/bk-3.webp'
      }
    ]
  },
  {
    id: 'cat-sides',
    title: { ru: 'Гарниры', kg: 'Гарнирлер', en: 'Side Dishes' },
    items: [
      {
        id: 'sd-1',
        name: { ru: 'Картофель по-деревенски', kg: 'Айылча бышырылган картошка', en: 'Country-Style Potatoes' },
        desc: {
          ru: 'Запечённые дольки картофеля с чесноком и розмарином',
          kg: 'Сарымсак жана розмарин менен меште бышырылган картошка тилимдери',
          en: 'Oven-roasted potato wedges with garlic and rosemary'
        },
        weight: { ru: '200 г', kg: '200 г', en: '200 g' },
        price: 220,
        img: 'image/menu/sd-1.webp'
      },
      {
        id: 'sd-2',
        name: { ru: 'Овощи на гриле', kg: 'Грилде бышырылган жашылчалар', en: 'Grilled Vegetables' },
        desc: {
          ru: 'Цукини, баклажан, болгарский перец и шампиньоны на углях',
          kg: 'Чокко какталган цукини, баклажан, болгар калемпири жана козу карын',
          en: 'Charcoal-grilled zucchini, eggplant, bell pepper, and mushrooms'
        },
        weight: { ru: '220 г', kg: '220 г', en: '220 g' },
        price: 310,
        img: 'image/menu/sd-2.webp'
      },
      {
        id: 'sd-3',
        name: { ru: 'Рис рассыпчатый', kg: 'Демделген күрүч', en: 'Steamed Basmati Rice' },
        desc: {
          ru: 'Отварной рис басмати со сливочным маслом',
          kg: 'Каймак май кошулуп бышырылган басмати күрүчү',
          en: 'Fluffy basmati rice finished with a touch of butter'
        },
        weight: { ru: '180 г', kg: '180 г', en: '180 g' },
        price: 180,
        img: 'image/menu/sd-3.webp'
      }
    ]
  },
  {
    id: 'cat-salads',
    title: { ru: 'Салаты', kg: 'Салаттар', en: 'Salads' },
    items: [
      {
        id: 'sl-1',
        name: { ru: 'Хан-Теңири фирменный', kg: '«Хан-Теңири» фирмалык салаты', en: 'Khan-Tengri Signature Salad' },
        desc: {
          ru: 'Тёплая говяжья вырезка, микс-салат, черри и ореховый соус',
          kg: 'Жылуу уй этинин сулп эти, микс-салат, черри помидору жана жаңгак соусу',
          en: 'Warm beef tenderloin, mixed greens, cherry tomatoes, and walnut dressing'
        },
        weight: { ru: '260 г', kg: '260 г', en: '260 g' },
        price: 540,
        img: 'image/menu/sl-1.webp'
      },
      {
        id: 'sl-2',
        name: { ru: 'Греческий салат', kg: 'Грек салаты', en: 'Greek Salad' },
        desc: {
          ru: 'Свежие овощи, маслины, сыр фета и оливковое масло',
          kg: 'Жаңы жашылчалар, зайтун, фета сыры жана зайтун майы',
          en: 'Fresh vegetables, Kalamata olives, feta cheese, and olive oil'
        },
        weight: { ru: '250 г', kg: '250 г', en: '250 g' },
        price: 410,
        img: 'image/menu/sl-2.webp'
      },
      {
        id: 'sl-3',
        name: { ru: 'Цезарь с курицей', kg: 'Тоок эти кошулган Цезарь', en: 'Chicken Caesar Salad' },
        desc: {
          ru: 'Хрустящий романо, куриное филе гриль, пармезан и соус Цезарь',
          kg: 'Кытырак романо салаты, гриль тоок эти, пармезан жана Цезарь соусу',
          en: 'Crisp romaine lettuce, grilled chicken breast, parmesan, and Caesar dressing'
        },
        weight: { ru: '260 г', kg: '260 г', en: '260 g' },
        price: 460,
        img: 'image/menu/sl-3.webp'
      }
    ]
  },
  {
    id: 'cat-snacks',
    title: { ru: 'Закуски', kg: 'Закускалар', en: 'Starters' },
    items: [
      {
        id: 'sn-1',
        name: { ru: 'Мясное ассорти', kg: 'Эт ассортиси', en: 'Assorted Meats Platter' },
        desc: {
          ru: 'Казы, чучук, говяжий язык и запечённая буженина с хреном',
          kg: 'Казы, чучук, уй тили жана хрен соусу менен бышырылган буженина',
          en: 'Kazy, chuchuk, beef tongue, and roast pork with horseradish'
        },
        weight: { ru: '350 г', kg: '350 г', en: '350 g' },
        price: 890,
        img: 'image/menu/sn-1.webp'
      },
      {
        id: 'sn-2',
        name: { ru: 'Сырная тарелка', kg: 'Сыр табагы', en: 'Cheese Board' },
        desc: {
          ru: 'Пармезан, дорблю, сулугуни, мёд, грецкий орех и виноград',
          kg: 'Пармезан, дорблю, сулугуни, тоо балы, жаңгак жана жүзүм',
          en: 'Parmesan, blue cheese, suluguni, mountain honey, walnuts, and grapes'
        },
        weight: { ru: '280 г', kg: '280 г', en: '280 g' },
        price: 760,
        img: 'image/menu/sn-2.webp'
      }
    ]
  },
  {
    id: 'cat-soups',
    title: { ru: 'Супы', kg: 'Шорполор', en: 'Soups' },
    items: [
      {
        id: 'sp-1',
        name: { ru: 'Шорпо из горного барашка', kg: 'Тоо козусунун шорпосу', en: 'Mountain Lamb Shorpo' },
        desc: {
          ru: 'Наваристый бульон на косточке с крупными овощами и зеленью',
          kg: 'Сөөктүү кой этинен жашылчалар жана көк чөп кошулуп кайнатылган коюу шорпо',
          en: 'Rich bone-in lamb broth simmered with hearty vegetables and herbs'
        },
        weight: { ru: '400 г', kg: '400 г', en: '400 g' },
        price: 480,
        img: 'image/menu/sp-1.webp'
      },
      {
        id: 'sp-2',
        name: { ru: 'Чечевичный крем-суп', kg: 'Жасмык крем-шорпосу', en: 'Red Lentil Cream Soup' },
        desc: {
          ru: 'Нежный суп из красной чечевицы с гренками и лимоном',
          kg: 'Кытырак нан жана лимон менен берилүүчү кызыл жасмык шорпосу',
          en: 'Velvety red lentil soup served with croutons and fresh lemon'
        },
        weight: { ru: '320 г', kg: '320 г', en: '320 g' },
        price: 340,
        img: 'image/menu/sp-2.webp'
      }
    ]
  },
  {
    id: 'cat-mains',
    title: { ru: 'Основные блюда', kg: 'Негизги тамактар', en: 'Main Courses' },
    items: [
      {
        id: 'mn-1',
        name: { ru: 'Форель на углях', kg: 'Чокко бышырылган форель', en: 'Charcoal-Grilled Trout' },
        desc: {
          ru: 'Свежая речная форель с лимоном, травами и гранатовым соусом',
          kg: 'Лимон, жыпар жыттуу чөптөр жана анар соусу менен даярдалган жаңы дарыя форели',
          en: 'Fresh river trout grilled with lemon, herbs, and pomegranate glaze'
        },
        weight: { ru: '350 г', kg: '350 г', en: '350 g' },
        price: 790,
        img: 'image/menu/mn-1.webp'
      },
      {
        id: 'mn-2',
        name: { ru: 'Куурдак по-кыргызски', kg: 'Кыргызча куурдак', en: 'Kyrgyz-Style Kuurdak' },
        desc: {
          ru: 'Обжаренная баранина с картофелем, луком и специями',
          kg: 'Картошка, пияз жана татымалдар кошулуп куурулган кой эти',
          en: 'Pan-seared tender lamb sautéed with potatoes, onions, and spices'
        },
        weight: { ru: '380 г', kg: '380 г', en: '380 g' },
        price: 680,
        img: 'image/menu/mn-2.webp'
      },
      {
        id: 'mn-3',
        name: { ru: 'Стейк Рибай', kg: 'Рибай стейки', en: 'Ribeye Steak' },
        desc: {
          ru: 'Мраморная говядина прожарки medium с перечным соусом',
          kg: 'Калемпир соусу менен medium даражада бышырылган мрамор уй эти',
          en: 'Medium-grilled marbled beef ribeye served with peppercorn sauce'
        },
        weight: { ru: '320 г', kg: '320 г', en: '320 g' },
        price: 1350,
        img: 'image/menu/mn-3.webp'
      }
    ]
  },
  {
    id: 'cat-desserts',
    title: { ru: 'Десерты', kg: 'Десерттер', en: 'Desserts' },
    items: [
      {
        id: 'ds-1',
        name: { ru: 'Медовик домашний', kg: 'Үй медовиги', en: 'Homemade Honey Cake' },
        desc: {
          ru: 'Тонкие медовые коржи со сметанно-сливочным кремом',
          kg: 'Каймак-каймак май креми сүйкөлгөн жука балдуу кабаттар',
          en: 'Delicate honey-infused layers with whipped sour cream frosting'
        },
        weight: { ru: '160 г', kg: '160 г', en: '160 g' },
        price: 320,
        img: 'image/menu/ds-1.webp'
      },
      {
        id: 'ds-2',
        name: { ru: 'Чизкейк Сан-Себастьян', kg: 'Сан-Себастьян чизкейки', en: 'San Sebastian Cheesecake' },
        desc: {
          ru: 'Обожжённый сливочный чизкейк с ягодным топпингом',
          kg: 'Мөмө соусу менен берилүүчү кызартып бышырылган каймактуу чизкейк',
          en: 'Basque burnt creamy cheesecake topped with berry compote'
        },
        weight: { ru: '170 г', kg: '170 г', en: '170 g' },
        price: 380,
        img: 'image/menu/ds-2.webp'
      }
    ]
  },
  {
    id: 'cat-drinks',
    title: { ru: 'Напитки', kg: 'Суусундуктар', en: 'Drinks' },
    items: [
      {
        id: 'dr-1',
        name: { ru: 'Чай облепиховый с мёдом', kg: 'Бал кошулган чычырканак чайы', en: 'Sea Buckthorn & Honey Tea' },
        desc: {
          ru: 'Ароматный горячий чай со свежей облепихой, апельсином и мятой',
          kg: 'Жаңы чычырканак, апельсин жана жалбыз кошулган жыпар жыттуу ысык чай',
          en: 'Aromatic hot tea brewed with fresh sea buckthorn, orange, and mint'
        },
        weight: { ru: '800 мл', kg: '800 мл', en: '800 ml' },
        price: 350,
        img: 'image/menu/dr-1.webp'
      },
      {
        id: 'dr-2',
        name: { ru: 'Горный травяной сбор', kg: 'Тоо чөптөрүнөн чай', en: 'Mountain Herbal Tea' },
        desc: {
          ru: 'Чабрец, душица, мята и шиповник из ущелья Ала-Арча',
          kg: 'Ала-Арча капчыгайынан терилген кийик оту, көк чай чөп, жалбыз жана ит мурун',
          en: 'Wild thyme, oregano, mint, and rosehip gathered in Ala-Archa Gorge'
        },
        weight: { ru: '800 мл', kg: '800 мл', en: '800 ml' },
        price: 300,
        img: 'image/menu/dr-2.webp'
      },
      {
        id: 'dr-3',
        name: { ru: 'Домашний лимонад Ягодный', kg: 'Үй мөмө лимонады', en: 'Homemade Berry Lemonade' },
        desc: {
          ru: 'Освежающий лимонад из малины, смородины и мяты',
          kg: 'Малина, карагат жана жалбыздан жасалган сергитүүчү лимонад',
          en: 'Refreshing house lemonade infused with raspberry, blackcurrant, and mint'
        },
        weight: { ru: '1000 мл', kg: '1000 мл', en: '1000 ml' },
        price: 390,
        img: 'image/menu/dr-3.webp'
      }
    ]
  }
];
