/**
 * Curated visitor experiences across Jimma City and Jimma Zone.
 * EXPERIENCES powers the Homepage; ALL_EXPERIENCES powers /experiences.
 */
export const EXPERIENCES = [
  {
    id: 'coffee-tourism',
    title: 'Follow the coffee',
    description:
      'Follow the journey of southwestern Ethiopian coffee from shaded hillside gardens to traditional clay-pot roasting and freshly brewed buna.',
    image: '/images/coffee-pouring.jpg',
    alt: 'Coffee pouring from a jebena beside smoking charcoal',
    to: '/experiences',
    featured: true,
    relatedSlugs: ['jimma-coffee-landscapes', 'choche-coffee-heritage', 'coffee-pot-monument'],
  },
  {
    id: 'cultural-experiences',
    title: 'Spend time with Oromo culture',
    description:
      'Engage with living Oromo heritage through community hospitality, handwoven cotton textiles, storytelling, and seasonal celebrations.',
    image: '/images/woven-trim-dress.jpg',
    alt: 'A person in a white dress with green and gold woven trim, seen from behind, facing a waterfall',
    to: '/culture',
    featured: true,
    relatedSlugs: ['galma-shanan-gibe', 'jimma-central-market', 'jimma-museum'],
  },
  {
    id: 'historical-exploration',
    title: 'Walk through royal Jimma',
    description:
      'Walk the grounds of Abba Jifar Palace and examine preserved woodwork and regional heirlooms at the Jimma Museum.',
    image: '/images/abba-jifar-doorway.jpg',
    alt: 'Green hills seen through a dark timber doorway at Abba Jifar Palace',
    to: '/destinations/abba-jifar-palace',
    featured: false,
    relatedSlugs: ['abba-jifar-palace', 'jimma-museum'],
  },
  {
    id: 'nature-sightseeing',
    title: 'Get out into the hills',
    description:
      'Explore Jimma’s evergreen hills, botanical greenery, and the calm waters of Lake Boye along the Awetu river valley.',
    image: '/images/waterfall-trees.jpg',
    alt: 'A brown, rain-swollen waterfall seen through leafy branches',
    to: '/destinations/lake-boye',
    featured: false,
    relatedSlugs: ['lake-boye', 'belete-gera-forest', 'dungee-lake-dedo'],
  },
  {
    id: 'local-food-traditions',
    title: 'Eat from a shared plate',
    description:
      'Experience regional Oromo and Ethiopian culinary traditions centered on communal meals, fresh dairy, local grains, and spiced stews.',
    image: '/images/coffee-by-waterfall.jpg',
    alt: 'A carved bench, coffee pot and fresh fruit set out beside a waterfall',
    to: '/culture',
    featured: false,
    relatedSlugs: ['jimma-central-market', 'galma-shanan-gibe'],
  },
  {
    id: 'community-experiences',
    title: 'Meet makers and traders',
    description:
      'Meet local craftspeople and traders across Jimma’s open markets, discovering natural woodcraft, woven goods, and warm daily encounters.',
    image: '/images/craft-stall.jpg',
    alt: 'Woven discs, postcards and a carved giraffe on the shelves of a craft stall',
    to: '/destinations/jimma-central-market',
    featured: false,
    relatedSlugs: ['jimma-central-market', 'jimma-creative-hub'],
  },
]

export const ALL_EXPERIENCES = [
  {
    id: 'coffee-farm-experiences',
    title: 'Walk a coffee farm',
    category: 'Coffee',
    image: '/images/jimma-coffee-farm.jpg',
    alt: 'Ripe red coffee cherries on shaded trees in Jimma highlands',
    description:
      'Visit smallholder shade-grown coffee plots across Manna, Gomma, and Choche to learn how native canopy supports Coffea arabica.',
    relatedSlugs: ['jimma-coffee-landscapes', 'choche-coffee-heritage'],
  },
  {
    id: 'traditional-coffee-ceremonies',
    title: 'Join a coffee ceremony',
    category: 'Coffee and culture',
    image: '/images/jebena-and-cups.jpg',
    alt: 'A black jebena among white coffee cups on carved round tables',
    description:
      'Experience the unhurried ritual of washing, roasting green beans over charcoal, grinding, and sharing three rounds of freshly brewed buna.',
    relatedSlugs: ['galma-shanan-gibe', 'coffee-pot-monument'],
  },
  {
    id: 'historical-exploration-full',
    title: 'Visit the palace and museum',
    category: 'Heritage',
    image: '/images/abba-jifar-doorway.jpg',
    alt: 'Green hills seen through a dark timber doorway at Abba Jifar Palace',
    description:
      'Discover the legacy of the five Gibe monarchies (Shanan Gibe) from Abba Jifar Palace on Jiren Hill to the galleries of Jimma Museum.',
    relatedSlugs: ['abba-jifar-palace', 'jimma-museum'],
  },
  {
    id: 'waterfall-exploration',
    title: 'Find the waterfalls',
    category: 'Nature',
    image: '/images/waterfall-wide.jpg',
    alt: 'Brown water pouring over a wide rock face beneath green plants',
    description:
      'Venture beyond the city toward cascades in Seka Chekorsa, Kolombo and Doggajja in Gomma, Dedo’s highland falls, and Sokoru’s Gibe Waterfall.',
    relatedSlugs: ['seka-waterfalls', 'gomma-waterfalls-caves', 'dungee-lake-dedo', 'sokoru-gibe-kecho'],
  },
  {
    id: 'forest-experiences',
    title: 'Hike the Belete-Gera forest',
    category: 'Nature',
    image: '/images/waterfall-trees.jpg',
    alt: 'A brown, rain-swollen waterfall seen through leafy branches',
    description:
      'Explore parts of the Belete-Gera Forest Priority Area—home to towering indigenous trees, wild coffee understory, woodland birds, and forest honey.',
    relatedSlugs: ['belete-gera-forest', 'gera-natural-wonders'],
  },
  {
    id: 'oromo-cultural-experiences',
    title: 'Hear Oromo music and stories',
    category: 'Culture',
    image: '/images/woven-trim-dress.jpg',
    alt: 'A person in a white dress with green and gold woven trim, seen from behind, facing a waterfall',
    description:
      'Celebrate Oromo traditions, music, handwoven cotton textiles, and community festivals anchored around venues like Galma Shanan Gibe.',
    relatedSlugs: ['galma-shanan-gibe', 'jimma-creative-hub'],
  },
  {
    id: 'local-food-experiences',
    title: 'Share a local meal',
    category: 'Culture',
    image: '/images/coffee-by-waterfall.jpg',
    alt: 'A carved bench, coffee pot and fresh fruit set out beside a waterfall',
    description:
      'Sample wholesome regional dishes built on teff, enset, local spices, highland honey, and dairy alongside warm Jimma hospitality.',
    relatedSlugs: ['jimma-central-market', 'coffee-cup-plaza'],
  },
  {
    id: 'photography-sightseeing',
    title: 'Photograph the city',
    category: 'City and landscape',
    image: '/images/awetu-walkway-night.jpg',
    alt: 'A green elevated walkway painted with coffee cups, above an avenue at night',
    description:
      'Pair morning views from Jiren Hill and misty Lake Boye wetlands with afternoon walks along Jimma’s modern Awetu riverside and corridor plazas.',
    relatedSlugs: ['awetu-riverside-park', 'jimma-city-corridor', 'lake-boye'],
  },
  {
    id: 'community-tourism-full',
    title: 'Meet weavers and woodcarvers',
    category: 'Community',
    image: '/images/craft-stall.jpg',
    alt: 'Woven discs, postcards and a carved giraffe on the shelves of a craft stall',
    description:
      'Connect with basket weavers, woodcarvers, market vendors, and young creators working inside the restored Jimma Creative Hub.',
    relatedSlugs: ['jimma-creative-hub', 'jimma-central-market'],
  },
  {
    id: 'nature-outdoor-activities',
    title: 'Watch birds at Lake Boye',
    category: 'Nature',
    image: '/images/lake-boye.jpg',
    alt: 'Calm reeds and waterbirds at Lake Boye',
    description:
      'Enjoy birdwatching at Lake Boye, highland trekking toward Dedo’s Qooraa Mountain and Dungee Lake, and peaceful countryside walks.',
    relatedSlugs: ['lake-boye', 'dungee-lake-dedo'],
  },
]
