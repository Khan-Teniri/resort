// Переводы интерфейса (RU / KG / EN)
const UI_I18N = {
  ru: {
    brand: 'ЦО ХАН-ТЕҢИРИ',
    subtitle: 'Добро пожаловать в наш центр отдыха!',
    searchPlaceholder: 'Поиск блюд...',
    footer: '© ЦО Хан-Теңири. Время приготовления блюд: 30-40 минут.',
    currency: 'сом',
    emptySearch: 'Ничего не найдено по вашему запросу',
    cats: {
      all: 'Все',
      breakfast: 'Завтраки',
      salads: 'Салаты',
      starters: 'Закуски',
      soups: 'Супы',
      mains: 'Основные блюда',
      desserts: 'Десерты',
      drinks: 'Напитки',
      bakery: 'Выпечка'
    }
  },
  kg: {
    brand: 'ЭАБ ХАН-ТЕҢИРИ',
    subtitle: 'Эс алуу борборубузга кош келиңиздер!',
    searchPlaceholder: 'Тамактарды издөө...',
    footer: '© ЦО Хан-Теңири. Тамактарды даярдоо убактысы: 30-40 мүнөт.',
    currency: 'сом',
    emptySearch: 'Сурооңуз боюнча эч нерсе табылган жок',
    cats: {
      all: 'Бардыгы',
      breakfast: 'Таңкы тамактар',
      salads: 'Салаттар',
      starters: 'Даамдар',
      soups: 'Суюк тамактар',
      mains: 'Негизги тамактар',
      desserts: 'Таттуулар',
      drinks: 'Суусундуктар',
      bakery: 'Нан азыктары'
    }
  },
  en: {
    brand: 'RC KHAN-TENGRI',
    subtitle: 'Welcome to our recreation center!',
    searchPlaceholder: 'Search dishes...',
    footer: '© Khan-Tengri Center. Food preparation time: 30-40 minutes.',
    currency: 'som',
    emptySearch: 'No dishes found matching your search',
    cats: {
      all: 'All',
      breakfast: 'Breakfast',
      salads: 'Salads',
      starters: 'Starters',
      soups: 'Soups',
      mains: 'Main Dishes',
      desserts: 'Desserts',
      drinks: 'Drinks',
      bakery: 'Bakery'
    }
  }
};

// Список блюд (можно заменять ссылки img на свои локальные пути, например 'image/menu/dish-1.webp')
const MENU_ITEMS = [
  // Завтраки
  {
    cat: 'breakfast',
    img: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&auto=format&fit=crop',
    price: 420,
    ru: { name: 'Овсяная каша', desc: 'Овсяная каша на молоке с ягодами' },
    kg: { name: 'Сулу боткосу', desc: 'Сүт менен даярдалган сулу боткосу, мөмө-жемиштер менен' },
    en: { name: 'Oatmeal', desc: 'Oatmeal cooked with milk and served with fresh berries' }
  },
  {
    cat: 'breakfast',
    img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&auto=format&fit=crop',
    price: 1090,
    ru: { name: 'Фирменный Завтрак Хан-Теңири', desc: 'Манго, авокадо, микс салат, куриный шницель, жайя из конины, яйцо глазунья' },
    kg: { name: 'Хан-Теңири фирмалык таңкы тамагы', desc: 'Манго, авокадо, салат микси, тооктун көкүрөк эти, жылкынын жаясы жана глазунья' },
    en: { name: 'Khan-Tengri Signature Breakfast', desc: 'Fresh mango, avocado, mixed salad, chicken breast, horsemeat jaya, eggs' }
  },
  {
    cat: 'breakfast',
    img: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&auto=format&fit=crop',
    price: 520,
    ru: { name: 'Сырники с ягодами', desc: 'Нежный творог, яйцо, сливки, мука и свежие ягоды' },
    kg: { name: 'Мөмө-жемиштер менен быштак куймагы', desc: 'Назик быштак, жумуртка, каймак, ун жана жаңы мөмө-жемиштер' },
    en: { name: 'Cottage Cheese Pancakes', desc: 'Tender cottage cheese, eggs, cream, flour, and fresh berries' }
  },
  {
    cat: 'breakfast',
    img: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?w=600&auto=format&fit=crop',
    price: 950,
    ru: { name: 'Шакшука', desc: 'Яйца, тушённые в ароматном соусе из томата, сыр фета, лук и специи' },
    kg: { name: 'Шакшука', desc: 'Томат соуста бышырылган жумурткасы, фета сыры, пияз жана татымалдар' },
    en: { name: 'Shakshuka', desc: 'Eggs simmered in aromatic tomato sauce with feta cheese, onion, and spices' }
  },

  // Салаты
  {
    cat: 'salads',
    img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&auto=format&fit=crop',
    price: 800,
    ru: { name: 'Салат Цезарь', desc: 'Куриное бедро, салат айсберг, томаты черри, хрустящий хлеб, соус Цезарь и пармезан' },
    kg: { name: 'Цезарь салаты', desc: 'Тооктун сан эти, айсберг салаты, черри помидорлору, кытырак нан, Цезарь соусу' },
    en: { name: 'Caesar Salad', desc: 'Chicken thigh, iceberg lettuce, cherry tomatoes, crispy bread, Caesar dressing, Parmesan' }
  },
  {
    cat: 'salads',
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop',
    price: 700,
    ru: { name: 'Хрустящие баклажаны со страчателлой', desc: 'Обжаренные баклажаны, творожный сыр, кинза, кунжут и соус Криспи' },
    kg: { name: 'Страчателла менен кытырак баклажан', desc: 'Куурулган баклажан, творожный сыр, кинза, кунжут жана Криспи соусу' },
    en: { name: 'Crispy Eggplant with Stracciatella', desc: 'Eggplant fried until crispy, cottage cheese, cilantro, sesame, crispy sauce' }
  },
  {
    cat: 'salads',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop',
    price: 750,
    ru: { name: 'Греческий салат', desc: 'Свежие огурцы, помидоры, красный перец, микс зелени, оливки, каперсы, орегано' },
    kg: { name: 'Грек салаты', desc: 'Жаңы бадыраң, помидор, болгар калемпири, жашылчалардын микси, зайтун, грек соусу' },
    en: { name: 'Greek Salad', desc: 'Fresh cucumbers, tomatoes, bell pepper, mixed greens, olives, capers, Greek dressing' }
  },

  // Закуски
  {
    cat: 'starters',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop',
    price: 2400,
    ru: { name: 'Мясное Ассорти', desc: 'Копчёная курица, жая из конины, брискет, казы, карта и копчёный чучук' },
    kg: { name: 'Эт ассорти', desc: 'Ышталган тоок эти, жылкынын жаясы, казы, карта жана чучук' },
    en: { name: 'Meat Assortment', desc: 'Smoked chicken, horsemeat jaya, beef brisket, kazy, karta, smoked chuchuk' }
  },
  {
    cat: 'starters',
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop',
    price: 2100,
    ru: { name: 'Сырная тарелка', desc: 'Пармезан, чеддер, камамбер, дорблю, ягоды, орехи, горный мед' },
    kg: { name: 'Сыр табагы', desc: 'Пармезан, чеддер, камамбер, дорблю. Жемиштер, жаңгактар жана тоо балы' },
    en: { name: 'Cheese Platter', desc: 'Parmesan, cheddar, Camembert, Dorblu, served with berries, nuts, mountain honey' }
  },

  // Супы
  {
    cat: 'soups',
    img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop',
    price: 700,
    ru: { name: 'Горный Шорпо', desc: 'Насыщенный говяжий бульон, говяжье ребро, картофель, морковь, нут' },
    kg: { name: 'Шорпо', desc: 'Уй шорпосу, уйдун кабыргасы, картөшкө, сабиз жана нокот' },
    en: { name: 'Mountain Shorpo', desc: 'Rich beef broth with beef ribs, potatoes, carrots, and chickpeas' }
  },
  {
    cat: 'soups',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop',
    price: 900,
    ru: { name: 'Том Ям', desc: 'Креветки, сибас, форель, кокосовое молоко, рис, кинза, лемонграсс' },
    kg: { name: 'Том Ям', desc: 'Креветка, сибас, форель, кокос сүтү, күрүч, кунжут, кинза, лимонграсс' },
    en: { name: 'Tom Yum', desc: 'Shrimp, sea bass, trout, coconut milk, rice, sesame, cilantro, lemongrass' }
  },

  // Основные блюда
  {
    cat: 'mains',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop',
    price: 1200,
    ru: { name: 'Куурдак из баранины', desc: 'Каре ягненка, запеченный картофель, репчатый лук, микс зелени, сливочное масло' },
    kg: { name: 'Куурдак', desc: 'Койдун кабыргасы, куурулган картөшкө, маринаддалган пияз, сары май' },
    en: { name: 'Lamb Kuurdak', desc: 'Lamb rack, roasted potatoes, onion, mixed greens, butter' }
  },
  {
    cat: 'mains',
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&auto=format&fit=crop',
    price: 2300,
    ru: { name: 'Стейк Рибай с овощами', desc: 'Сочный стейк Рибай, овощи на гриле, фирменный соус' },
    kg: { name: 'Жашылчалар менен Рибай стейк', desc: 'Рибай стейк, грильде бышырылган жашылчалар' },
    en: { name: 'Ribeye Steak with Vegetables', desc: 'Juicy Ribeye steak served with grilled vegetables' }
  },
  {
    cat: 'mains',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop',
    price: 900,
    ru: { name: 'Бургер с говядиной', desc: 'Котлета из говядины, манговый айоли, барбекю соус, сыр, картофель фри' },
    kg: { name: 'Бургер', desc: 'Уй этинен жасалган котлета, манго айоли, барбекю соусу, фри картөшкөсү' },
    en: { name: 'Beef Burger with Fries', desc: 'Beef patty, mango aioli, barbecue sauce, mozzarella, cheddar, fries' }
  },

  // Десерты
  {
    cat: 'desserts',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop',
    price: 600,
    ru: { name: 'Тирамису', desc: 'Классический итальянский десерт с маскарпоне и печеньем савоярди' },
    kg: { name: 'Тирамису боулу', desc: 'Маскарпоне жана савоярди печеньеси менен классикалык италиялык десерт' },
    en: { name: 'Tiramisu', desc: 'Classic Italian dessert made with mascarpone, cream, and ladyfinger biscuits' }
  },

  // Напитки
  {
    cat: 'drinks',
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop',
    price: 300,
    ru: { name: 'Листовой чай (1000 мл)', desc: 'Ассам, Эрл Грей или Те Гуань Инь на ваш выбор' },
    kg: { name: 'Листовой чай (1000 мл)', desc: 'Ассам, Эрл Грей же Те Гуань Инь тандоо боюнча' },
    en: { name: 'Loose Leaf Tea (1000 ml)', desc: 'Assam, Earl Grey, or Tieguanyin' }
  },

  // Выпечка
  {
    cat: 'bakery',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop',
    price: 120,
    ru: { name: 'Лепёшка из тандыра', desc: 'Горячая свежеиспечённая лепёшка с кунжутом' },
    kg: { name: 'Тандыр нан', desc: 'Күнжүт себилген жаңы бышкан ысык тандыр нан' },
    en: { name: 'Tandoor Flatbread', desc: 'Freshly baked hot flatbread topped with sesame seeds' }
  },
  {
    cat: 'bakery',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop',
    price: 320,
    ru: { name: 'Боорсоки со сметаной', desc: 'Пышные горячие боорсоки с домашним каймаком' },
    kg: { name: 'Каймак кошулган боорсок', desc: 'Үй каймагы менен берилүүчү ысык көпкөн боорсоктор' },
    en: { name: 'Boorsok with Sour Cream', desc: 'Fluffy hot fried dough served with homemade kaymak' }
  }
];
