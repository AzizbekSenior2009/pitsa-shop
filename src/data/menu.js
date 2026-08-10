const menuItems = [
  {
    id: 'golden-fire',
    name: 'Golden Fire',
    category: 'Spicy',
    price: 18.5,
    rating: 4.9,
    time: '18 min',
    calories: 820,
    description: 'A blistered crust layered with smoked mozzarella, pepperoni, chili honey, and roasted jalapeños.',
    ingredients: ['San Marzano sauce', 'smoked mozzarella', 'pepperoni', 'jalapeños', 'honey glaze'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571407970349-bc81e7e96d4a?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'moon-cheese',
    name: 'Moon Cheese',
    category: 'Cheese',
    price: 16.75,
    rating: 4.8,
    time: '15 min',
    calories: 760,
    description: 'Silky white sauce, triple cheese blend, basil oil, and a crisp airy crust made for comfort.',
    ingredients: ['white sauce', 'mozzarella', 'gorgonzola', 'parmesan', 'basil oil'],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'bbq-dream',
    name: 'BBQ Dream',
    category: 'BBQ',
    price: 19.25,
    rating: 4.9,
    time: '20 min',
    calories: 900,
    description: 'Smoky barbecue base crowned with grilled chicken, red onion, cheddar, and caramelized edges.',
    ingredients: ['BBQ sauce', 'grilled chicken', 'red onion', 'cheddar', 'charred corn'],
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'forest-bloom',
    name: 'Forest Bloom',
    category: 'Vegetarian',
    price: 17.5,
    rating: 4.7,
    time: '16 min',
    calories: 780,
    description: 'Earthy mushrooms, roasted peppers, spinach, truffle cream, and fresh herbs in one elegant slice.',
    ingredients: ['truffle cream', 'mushroom', 'spinach', 'peppers', 'fresh herbs'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552539618-7eec9b4d1796?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'ocean-glow',
    name: 'Ocean Glow',
    category: 'Seafood',
    price: 21.5,
    rating: 4.9,
    time: '22 min',
    calories: 860,
    description: 'Tender shrimp, squid ribbons, garlic butter, lemon zest, and a dazzling finish of parsley.',
    ingredients: ['garlic butter', 'shrimp', 'squid', 'lemon zest', 'parsley'],
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'meat-royale',
    name: 'Meat Royale',
    category: 'Meat Lovers',
    price: 20.25,
    rating: 5,
    time: '19 min',
    calories: 940,
    description: 'An unapologetic feast of beef strips, chicken, salami, and a luxe cheese crust.',
    ingredients: ['beef strips', 'chicken', 'salami', 'mozzarella', 'oregano'],
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];

const menuTranslations = {
  'golden-fire': {
    uz: { name: 'Oltin Olov', category: 'Achchiq', description: 'Yumshoq xamir, tutunli mozzarella, pepperoni, chili asal va qovurilgan jalapeño bilan tayyorlangan pitsa.' },
    ru: { name: 'Золотой Огонь', category: 'Острые', description: 'Пицца с хрустящей корочкой, копчёной моцареллой, пепперони, чили-мёдом и обжаренными халапеньо.' },
  },
  'moon-cheese': {
    uz: { name: 'Oy Pishlogʻi', category: 'Pishloq', description: 'Yumshoq oq sous, uch xildagi pishloq, basil yağı va qulaylik uchun havo pishgan xamir.' },
    ru: { name: 'Лунный Сыр', category: 'Сырные', description: 'Пицца с нежным белым соусом, тройной сырной начинкой, маслом базилика и воздушной хрустящей корочкой.' },
  },
  'bbq-dream': {
    uz: { name: 'BBQ Orzusi', category: 'BBQ', description: 'Tamaki taʼmli barbekyu asosida grill tovuq, qizil piyoz, cheddar va karamellashgan chetidagi pitsa.' },
    ru: { name: 'BBQ Мечта', category: 'BBQ', description: 'Пицца на дымной барбекю-основе с курицей-гриль, красным луком, чеддером и карамелизированными краями.' },
  },
  'forest-bloom': {
    uz: { name: 'Oʻrmon Gullari', category: 'Sabzavotli', description: 'Tuproq taʼmli qoʻziqorin, qovurilgan bulgʻor qalampiri, ispanaq, truffle kremi va yangi oʻtlar.' },
    ru: { name: 'Лесной Цветок', category: 'Вегетарианские', description: 'Пицца с лесными грибами, запечённым перцем, шпинатом, трюфельным кремом и свежей зеленью.' },
  },
  'ocean-glow': {
    uz: { name: 'Okean Yarashi', category: 'Dengiz mahsulotlari', description: 'Yumshoq qisqichbaqa, kalmar, sarimsoq sariyogʻi, limon qobigʻi va parsley bilan pitsa.' },
    ru: { name: 'Океанский Свет', category: 'Морепродукты', description: 'Пицца с нежным креветками, кальмарами, чесночным маслом, лимонной цедрой и петрушкой.' },
  },
  'meat-royale': {
    uz: { name: 'Goʻsht Shahzodasi', category: 'Goʻshtli', description: 'Mol goʻshti, tovuq, salami va lyuks pishloq qobigʻi bilan taʼminlangan pitsa.' },
    ru: { name: 'Мясная Корона', category: 'Мясные', description: 'Пицца с говядиной, курицей, салями и роскошной сырной корочкой.' },
  },
};

export const categories = ['All', 'Classic', 'Pepperoni', 'Cheese', 'Chicken', 'BBQ', 'Meat Lovers', 'Seafood', 'Spicy', 'Vegetarian', 'Family Pizza', 'Mini Pizza'];

export const getLocalizedMenuValue = (item, field, language = 'en') => {
  const translation = menuTranslations[item.id]?.[language]?.[field];
  return translation || item[field] || '';
};

export default menuItems;
