// Product catalog. Add, remove or edit items here and every page updates.
export const CATEGORIES = ['ICED BREW', 'SIGNATURE DONUT', 'ESPRESSO', 'HOT COFFEE', 'PASTRY DIPS']

export const CATEGORY_EMOJI = {
  'ICED BREW': '🧊',
  'SIGNATURE DONUT': '🍩',
  ESPRESSO: '🥤',
  'HOT COFFEE': '☕',
  'PASTRY DIPS': '🥐',
}

export const products = [
  {
    id: 'prod-1',
    name: 'Cherry Cola Cold Brew Float',
    category: 'ICED BREW',
    price: 210,
    calories: '220 kcal',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    summary: '20-hour Ethiopian cold brew layered with vintage sour cherry soda syrup & rich cream.',
    tags: ['Slow Steeped', 'Sour Cherry', 'Soda Fizz'],
    description:
      'Our signature retro soda fountain creation! We slow-steep single-origin Ethiopian beans for 20 hours to extract rich cacao notes, swirl in our house-simmered Bing cherry reduction, and crown with bubbly cream fizz. Unbelievably refreshing.',
    highlights: [
      '20-hour zero-heat cold extraction',
      'House-simmered natural Bing cherries',
      'Optional dairy-free oat foam top',
    ],
    featured: true,
  },
  {
    id: 'prod-2',
    name: 'Buttery Glazed Pastry',
    category: 'SIGNATURE DONUT',
    price: 105,
    calories: '280 kcal',
    image: 'public/images/pastry.jpg',
    summary: 'A flaky, buttery pastry filled with chocolate and finished with a sweet glaze.',
    tags: ['Flaky', 'Buttery', 'Chocolate'],
    description:
      'Our flaky pastry, baked golden brown and filled with rich chocolate. We finish it with a light sweet glaze, so every bite is crispy outside and soft inside. It goes well with a hot cup of coffee and is best eaten while still warm.',
    highlights: [
      'Flaky, buttery layers',
      'Rich chocolate filling',
      'Baked fresh every morning',
    ],
    featured: true,
  },
  {
    id: 'prod-3',
    name: 'Caramel Espresso Shake',
    category: 'ESPRESSO',
    price: 225,
    calories: '340 kcal',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    summary: 'Double ristretto poured over spun Madagascar vanilla custard and ribboned salted caramel.',
    tags: ['Double Shot', 'Spun Custard', 'Salted Ribbon'],
    description:
      'A decadent milkshake meets third-wave coffee. We pull a piping-hot double ristretto shot straight into thick spun vanilla custard cream, swirling golden ribboned sea-salt caramel around chilled fountain glass walls.',
    highlights: [
      'Double shot high-altitude espresso',
      'Slow-cooked sea salt butter caramel',
      'Topped with fresh malt whipped cream',
    ],
    featured: true,
  },
  {
    id: 'prod-4',
    name: 'Old-Fashioned Hot Filter Brew',
    category: 'HOT COFFEE',
    price: 160,
    calories: '5 kcal',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    summary: 'Batch-brewed Benguet Typica washed beans with deep notes of dark honeycomb & toasted pecan.',
    tags: ['Highland Typica', 'Pecan Notes', 'Free Refills'],
    description:
      'The classic diner pour, perfected. Sourced from high-altitude ancestral farms in Atok, Benguet. Clean, sweetly rounded, and brewed with precision water chemistry for a crystal-clear morning wake-up cup.',
    highlights: [
      'Direct trade single-farm harvest',
      'Washed process highland Typica',
      'Tasting notes of hazelnut & sugarcane',
    ],
    featured: false,
  },
  {
    id: 'prod-5',
    name: 'Spiced Cinnamon Sugar Cruller',
    category: 'PASTRY DIPS',
    price: 95,
    calories: '240 kcal',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    summary: 'Light French choux pastry twist fried crisp and tumbled in Ceylon cinnamon cane sugar.',
    tags: ['French Choux', 'Ceylon Cinnamon', 'Molten Dip Cup'],
    description:
      'Crisp and airy on the exterior, wonderfully custardy on the inside. Tossed immediately upon frying in Ceylon cinnamon and organic muscovado sugar. Includes a side pot of warm espresso dark chocolate dipping sauce.',
    highlights: [
      'Hand-piped French choux pastry',
      'Includes warm espresso dip sauce',
      'Zero artificial preservatives',
    ],
    featured: false,
  },
  {
    id: 'prod-6',
    name: 'Strawberry Sprinkle Glazed Ring',
    category: 'SIGNATURE DONUT',
    price: 115,
    calories: '270 kcal',
    image: 'public/images/donut1.avif',
    summary: 'A soft donut dipped in sweet strawberry glaze and topped with colorful sprinkles.',
    tags: ['Strawberry', 'Sprinkles', 'Sweet Glaze'],
    description:
      'Our soft, fluffy donut dipped in bright strawberry glaze and covered in crunchy sprinkles. It is sweet, fruity and just a little bit messy, which is exactly how a donut should be. Great with a cold iced coffee, and a favorite with kids and kids at heart.',
    highlights: [
      'Soft, pillowy donut',
      'Soft, pillowy donut',
      'Sprinkled and dipped fresh every morning',
    ],
    featured: false,
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)
export const formatPrice = (n) => `₱${n}`
