// Номер WhatsApp ресторана ХАН-ТЕҢИРИ (международный формат без +)
const RESTAURANT_WHATSAPP = '996706766767';

// Переводы интерфейса (RU / KG / EN)
const UI_I18N = {
  ru: {
    back: '← На главную',
    searchPlaceholder: 'Поиск блюда...',
    cartTitle: 'Ваш заказ',
    noteLabel: 'Комментарий / номер домика или стола',
    totalLabel: 'Итого:',
    sendWa: 'Отправить заказ в WhatsApp',
    cartWord: 'Корзина',
    currency: 'сом',
    emptySearch: 'Ничего не найдено по вашему запросу'
  },
  kg: {
    back: '← Башкы бетке',
    searchPlaceholder: 'Тамак издөө...',
    cartTitle: 'Сиздин буйрутма',
    noteLabel: 'Комментарий / үй же үстөл номери',
    totalLabel: 'Жалпы:',
    sendWa: 'WhatsApp аркылуу жөнөтүү',
    cartWord: 'Себет',
    currency: 'сом',
    emptySearch: 'Сурооңуз боюнча эч нерсе табылган жок'
  },
  en: {
    back: '← Home',
    searchPlaceholder: 'Search dishes...',
    cartTitle: 'Your Order',
    noteLabel: 'Comment / cabin or table number',
    totalLabel: 'Total:',
    sendWa: 'Send order via WhatsApp',
    cartWord: 'Cart',
    currency: 'KGS',
    emptySearch: 'No dishes found'
  }
};

// Категории и блюда (фотографии положите в папку images/menu/)
const MENU_CATEGORIES = [
  {
    id: 'cat-breakfast',
    title: { ru: 'Завтраки', kg: 'Эртең мененки тамак', en: 'Breakfast' },
    items: [
      { id: 'bf-1', name: 'Шакшука по-горски', desc: 'Яйца в пряном томатном соусе с печёным перцем и зеленью', weight: '320 г', price: 390, img: 'images/menu/bf-1.webp' },
      { id: 'bf-2', name: 'Каша овсяная с ягодами', desc: 'На фермерском молоке со сливочным маслом и лесными ягодами', weight: '280 г', price: 290, img: 'images/menu/bf-2.webp' },
      { id: 'bf-3', name: 'Сырники со сметаной и мёдом', desc: 'Нежные творожные сырники с горным мёдом', weight: '250 г', price: 360, img: 'images/menu/bf-3.webp' }
    ]
  },
  {
    id: 'cat-bakery',
    title: { ru: 'Выпечка', kg: 'Нан азыктары', en: 'Bakery' },
    items: [
      { id: 'bk-1', name: 'Боорсоки со сметаной', desc: 'Традиционные пышные боорсоки с домашним каймаком', weight: '300 г', price: 280, img: 'images/menu/bk-1.webp' },
      { id: 'bk-2', name: 'Лепёшка из тандыра', desc: 'Свежая горячая лепёшка с кунжутом', weight: '220 г', price: 90, img: 'images/menu/bk-2.webp' },
      { id: 'bk-3', name: 'Хачапури по-аджарски', desc: 'Лодочка из сдобного теста с сулугуни и желтком', weight: '380 г', price: 490, img: 'images/menu/bk-3.webp' }
    ]
  },
  {
    id: 'cat-sides',
    title: { ru: 'Гарниры', kg: 'Гарнирлер', en: 'Side Dishes' },
    items: [
      { id: 'sd-1', name: 'Картофель по-деревенски', desc: 'Запечённые дольки картофеля с чесноком и розмарином', weight: '200 г', price: 220, img: 'images/menu/sd-1.webp' },
      { id: 'sd-2', name: 'Овощи на гриле', desc: 'Цукини, баклажан, болгарский перец и шампиньоны на углях', weight: '220 г', price: 310, img: 'images/menu/sd-2.webp' },
      { id: 'sd-3', name: 'Рис рассыпчатый', desc: 'Отварной рис басмати со сливочным маслом', weight: '180 г', price: 180, img: 'images/menu/sd-3.webp' }
    ]
  },
  {
    id: 'cat-salads',
    title: { ru: 'Салаты', kg: 'Салаттар', en: 'Salads' },
    items: [
      { id: 'sl-1', name: 'Хан-Теңири фирменный', desc: 'Тёплая говяжья вырезка, микс-салат, черри и ореховый соус', weight: '260 г', price: 540, img: 'images/menu/sl-1.webp' },
      { id: 'sl-2', name: 'Греческий салат', desc: 'Свежие овощи, маслины, сыр фета и оливковое масло', weight: '250 г', price: 410, img: 'images/menu/sl-2.webp' },
      { id: 'sl-3', name: 'Цезарь с курицей', desc: 'Хрустящий романо, куриное филе гриль, пармезан и соус Цезарь', weight: '260 г', price: 460, img: 'images/menu/sl-3.webp' }
    ]
  },
  {
    id: 'cat-snacks',
    title: { ru: 'Закуски', kg: 'Закускалар', en: 'Starters' },
    items: [
      { id: 'sn-1', name: 'Мясное ассорти', desc: 'Казы, чучук, говяжий язык и запечённая буженина с хреном', weight: '350 г', price: 890, img: 'images/menu/sn-1.webp' },
      { id: 'sn-2', name: 'Сырная тарелка', desc: 'Пармезан, дорблю, сулугуни, мёд, грецкий орех и виноград', weight: '280 г', price: 760, img: 'images/menu/sn-2.webp' }
    ]
  },
  {
    id: 'cat-soups',
    title: { ru: 'Супы', kg: 'Шорполор', en: 'Soups' },
    items: [
      { id: 'sp-1', name: 'Шорпо из горного барашка', desc: 'Наваристый бульон на косточке с крупными овощами и зеленью', weight: '400 г', price: 480, img: 'images/menu/sp-1.webp' },
      { id: 'sp-2', name: 'Чечевичный крем-суп', desc: 'Нежный суп из красной чечевицы с гренками и лимоном', weight: '320 г', price: 340, img: 'images/menu/sp-2.webp' }
    ]
  },
  {
    id: 'cat-mains',
    title: { ru: 'Основные блюда', kg: 'Негизги тамактар', en: 'Main Courses' },
    items: [
      { id: 'mn-1', name: 'Форель на углях', desc: 'Свежая речная форель с лимоном, травами и гранатовым соусом', weight: '350 г', price: 790, img: 'images/menu/mn-1.webp' },
      { id: 'mn-2', name: 'Куурдак по-кыргызски', desc: 'Обжаренная баранина с картофелем, луком и специями', weight: '380 г', price: 680, img: 'images/menu/mn-2.webp' },
      { id: 'mn-3', name: 'Стейк Рибай', desc: 'Мраморная говядина прожарки medium с перечным соусом', weight: '320 г', price: 1350, img: 'images/menu/mn-3.webp' }
    ]
  },
  {
    id: 'cat-desserts',
    title: { ru: 'Десерты', kg: 'Десерттер', en: 'Desserts' },
    items: [
      { id: 'ds-1', name: 'Медовик домашний', desc: 'Тонкие медовые коржи со сметанно-сливочным кремом', weight: '160 г', price: 320, img: 'images/menu/ds-1.webp' },
      { id: 'ds-2', name: 'Чизкейк Сан-Себастьян', desc: 'Обожжённый сливочный чизкейк с ягодным топпингом', weight: '170 г', price: 380, img: 'images/menu/ds-2.webp' }
    ]
  },
  {
    id: 'cat-drinks',
    title: { ru: 'Напитки', kg: 'Суусундуктар', en: 'Drinks' },
    items: [
      { id: 'dr-1', name: 'Чай облепиховый с мёдом', desc: 'Ароматный горячий чай со свежей облепихой, апельсином и мятой', weight: '800 мл', price: 350, img: 'images/menu/dr-1.webp' },
      { id: 'dr-2', name: 'Горный травяной сбор', desc: 'Чабрец, душица, мята и шиповник из ущелья Ала-Арча', weight: '800 мл', price: 300, img: 'images/menu/dr-2.webp' },
      { id: 'dr-3', name: 'Домашний лимонад Ягодный', desc: 'Освежающий лимонад из малины, смородины и мяты', weight: '1000 мл', price: 390, img: 'images/menu/dr-3.webp' }
    ]
  }
];
