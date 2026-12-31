import heroEditorial from '../assets/images/hero_blushe_editorial_1798705471518.jpg';
import skincareSerum from '../assets/images/product_skincare_serum_1798705472022.jpg';
import skincareCream from '../assets/images/product_skincare_cream_1798705471846.jpg';
import makeupBlush from '../assets/images/product_makeup_blush_1798705473080.jpg';
import haircareElixir from '../assets/images/product_haircare_elixir_1798705473166.jpg';
import bodycareBalm from '../assets/images/product_bodycare_balm_1798705473484.jpg';

export type CategorySlug = 'All' | 'Skincare' | 'Makeup' | 'Haircare' | 'Bodycare';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategorySlug, 'All'>;
  price: number;
  previousPrice?: number;
  label?: 'Bestseller' | 'New Arrival' | 'Limited Edit';
  size: string;
  shortNote: string;
  description: string;
  keyIngredients: string[];
  howToUse: string;
  rating: number;
  reviewCount: number;
  image: string;
  imageAlt: string;
  /** Fine-tuned framing so reused studio compositions spotlight the hero vessel */
  imageClassName?: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
}

export interface CategoryInfo {
  id: Exclude<CategorySlug, 'All'>;
  title: string;
  subtitle: string;
  itemCount: number;
  image: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  product: string;
  rating: number;
  comment: string;
  date: string;
}

export const HERO_IMAGE = {
  src: heroEditorial,
  alt: 'BLUSHE luxury beauty essentials arranged on pale travertine stone with soft blush linen in morning sunlight',
};

export const PROMO_IMAGE = {
  src: bodycareBalm,
  alt: 'Minimalist frosted glass body oil and ceramic cream vessel bathed in warm morning light',
};

export const ABOUT_IMAGE = {
  src: skincareCream,
  alt: 'Silky pearl-white moisturizer inside a matte ivory ceramic jar with spatula',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Skincare',
    title: 'Skincare',
    subtitle: 'Barrier-first serums & velvety creams',
    itemCount: 4,
    image: skincareSerum,
    imageAlt: 'Frosted blush glass dropper serum bottle resting on warm travertine stone',
  },
  {
    id: 'Makeup',
    title: 'Makeup',
    subtitle: 'Weightless blush & soft satin colour',
    itemCount: 3,
    image: makeupBlush,
    imageAlt: 'Minimalist dusty-rose powder blush compact beside brushed champagne lipstick tube',
  },
  {
    id: 'Haircare',
    title: 'Haircare',
    subtitle: 'Botanical elixirs for luminous shine',
    itemCount: 2,
    image: haircareElixir,
    imageAlt: 'Amber-rose botanical hair oil glass bottle beside a pale pink camellia petal',
  },
  {
    id: 'Bodycare',
    title: 'Bodycare',
    subtitle: 'Silk dry oils & whipped rose butters',
    itemCount: 3,
    image: bodycareBalm,
    imageAlt: 'Frosted blush body oil mist bottle beside a rounded matte beige body butter jar',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'rosewater-dew-serum',
    name: 'Rosewater Dew Radiance Serum',
    category: 'Skincare',
    price: 1899,
    previousPrice: 2250,
    label: 'Bestseller',
    size: '30 ml',
    shortNote: 'Damask Rose · Niacinamide 5%',
    description:
      'A featherlight daily glow serum crafted with cold-pressed damask rose hydrosol, 5% niacinamide, and multi-weight hyaluronic acid to soften texture and leave skin quietly luminous.',
    keyIngredients: ['Damask Rose Hydrosol', '5% Niacinamide', 'Triple Hyaluronic Acid', 'Panthenol'],
    howToUse: 'Warm 2–3 drops between palms and press gently onto clean, slightly damp skin morning and evening.',
    rating: 4.9,
    reviewCount: 342,
    image: skincareSerum,
    imageAlt: 'Rosewater Dew Radiance Serum in a frosted blush glass dropper bottle',
    imageClassName: 'object-center',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'silk-cloud-barrier-cream',
    name: 'Silk Cloud Barrier Cream',
    category: 'Skincare',
    price: 1649,
    previousPrice: 1950,
    label: 'Bestseller',
    size: '50 g',
    shortNote: 'Ceramide NP · Squalane',
    description:
      'A cushiony, whipped moisturizer that melts seamlessly into skin without heaviness. Formulated with five bio-identical ceramides and olive squalane for calm, supple hydration all day.',
    keyIngredients: ['Ceramide Complex', 'Olive Squalane', 'Shea Butter Esters', 'Madecassoside'],
    howToUse: 'Smooth a pearl-sized amount over face and neck as the final step of your skincare ritual.',
    rating: 4.9,
    reviewCount: 289,
    image: skincareCream,
    imageAlt: 'Silk Cloud Barrier Cream in a sculptural matte ivory ceramic jar',
    imageClassName: 'object-center',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'petal-veil-pressed-blush',
    name: 'Petal Veil Pressed Blush',
    category: 'Makeup',
    price: 1299,
    label: 'Bestseller',
    size: '6 g',
    shortNote: 'Shade: Dusty Rose · Satin Matte',
    description:
      'Finely milled botanical pigments suspend effortlessly over bare skin or base makeup, delivering a natural, buildable flush that looks like a soft morning glow.',
    keyIngredients: ['Camellia Seed Oil', 'Kaolin Silk Clay', 'Vitamin E', 'Mineral Rose Pigments'],
    howToUse: 'Sweep lightly onto the apples of cheeks using a fluffy brush and blend upward toward temples.',
    rating: 4.8,
    reviewCount: 214,
    image: makeupBlush,
    imageAlt: 'Petal Veil Pressed Blush compact open to reveal dusty rose powder',
    imageClassName: 'object-[38%_48%] scale-[1.22]',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'velvet-satin-lip-creme',
    name: 'Velvet Satin Lip Creme',
    category: 'Makeup',
    price: 999,
    previousPrice: 1199,
    label: 'Bestseller',
    size: '3.8 g',
    shortNote: 'Shade: Warm Peony · Nourishing',
    description:
      'An ultra-comforting satin lipstick encased in brushed champagne-rose metal. Infused with rosehip oil and cocoa butter to keep lips cushioned with rich, understated colour.',
    keyIngredients: ['Cold-Pressed Rosehip Oil', 'Cocoa Seed Butter', 'Jojoba Esters', 'Vitamin E'],
    howToUse: 'Glide directly from the bullet for satin polish, or blot softly with fingertips for a diffused tint.',
    rating: 4.8,
    reviewCount: 196,
    image: makeupBlush,
    imageAlt: 'Velvet Satin Lip Creme in a sleek brushed champagne-rose tube',
    imageClassName: 'object-[82%_62%] scale-[1.35]',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'camellia-botanical-hair-elixir',
    name: 'Camellia Botanical Hair Elixir',
    category: 'Haircare',
    price: 1499,
    previousPrice: 1799,
    label: 'Bestseller',
    size: '50 ml',
    shortNote: 'Cold-Pressed Camellia · Argan',
    description:
      'A weightless finishing oil that tames frizz, shields against daily humidity, and imparts mirror-soft lustre without leaving residue on fine or textured strands.',
    keyIngredients: ['White Camellia Oil', 'Organic Argan Oil', 'Sweet Almond Oil', 'Hibiscus Extract'],
    howToUse: 'Work 1–2 drops through damp mid-lengths and ends before styling, or smooth over dry hair for gloss.',
    rating: 4.9,
    reviewCount: 173,
    image: haircareElixir,
    imageAlt: 'Camellia Botanical Hair Elixir amber-rose glass bottle beside a pink petal',
    imageClassName: 'object-center',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'cashmere-mist-body-oil',
    name: 'Cashmere Mist Body Oil',
    category: 'Bodycare',
    price: 1399,
    label: 'Bestseller',
    size: '100 ml',
    shortNote: 'Soft Neroli · Dry Finish',
    description:
      'A delicate fast-absorbing dry oil mist scented with warm neroli blossom, white musk, and subtle rose. Locks in shower moisture for velvety, sunlit skin.',
    keyIngredients: ['Apricot Kernel Oil', 'Marula Oil', 'Neroli Blossom Essence', 'Tocopherol'],
    howToUse: 'Mist generously onto warm, towel-dried skin after bathing and massage gently upward.',
    rating: 4.8,
    reviewCount: 158,
    image: bodycareBalm,
    imageAlt: 'Cashmere Mist Body Oil in a frosted blush glass spray bottle',
    imageClassName: 'object-[32%_46%] scale-[1.22]',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'whipped-rose-body-butter',
    name: 'Whipped Rose Body Butter',
    category: 'Bodycare',
    price: 1149,
    previousPrice: 1399,
    label: 'Bestseller',
    size: '200 g',
    shortNote: 'Kokum Butter · Wild Rose',
    description:
      'Cloud-soft body comfort whipped with unrefined Indian kokum butter and rosehip nectar. Deeply replenishes elbows, shoulders, and legs with a silky satin feel.',
    keyIngredients: ['Kokum Butter', 'Rosehip Seed Oil', 'Mango Seed Butter', 'Oat Kernel Flour'],
    howToUse: 'Scoop generously and smooth over dry skin daily, focusing on hands, knees, and shoulders.',
    rating: 4.9,
    reviewCount: 221,
    image: bodycareBalm,
    imageAlt: 'Whipped Rose Body Butter in a rounded matte beige ceramic jar',
    imageClassName: 'object-[70%_62%] scale-[1.28]',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'the-complete-glow-edit',
    name: 'The Complete Glow Edit',
    category: 'Skincare',
    price: 3499,
    previousPrice: 4200,
    label: 'Limited Edit',
    size: '3-Piece Ritual Set',
    shortNote: 'Serum · Cream · Lip Creme',
    description:
      'Our three signature icons presented as one calm daily ritual: Rosewater Dew Serum, Silk Cloud Barrier Cream, and Velvet Satin Lip Creme — thoughtfully curated for gifting or travel.',
    keyIngredients: ['Damask Rose Hydrosol', 'Ceramide Complex', 'Rosehip Oil', 'Squalane'],
    howToUse: 'Begin with Serum on damp skin, seal with Barrier Cream, and finish with a soft sweep of Lip Creme.',
    rating: 5.0,
    reviewCount: 118,
    image: heroEditorial,
    imageAlt: 'The Complete Glow Edit three-piece luxury beauty set on travertine stone',
    imageClassName: 'object-center',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'peptide-overnight-mask',
    name: 'Peptide Glow Overnight Mask',
    category: 'Skincare',
    price: 1749,
    label: 'New Arrival',
    size: '50 g',
    shortNote: 'Tri-Peptides · Cloud Texture',
    description:
      'An enveloping night treatment that supports skin bounce while you rest. Wakes tired complexions with rested clarity and pillow-soft suppleness by morning.',
    keyIngredients: ['Copper Tri-Peptides', 'Bakuchiol 0.5%', 'Snow Mushroom', 'Ceramide EOP'],
    howToUse: 'Apply an even layer over serum 2–3 nights per week and leave on overnight without rinsing.',
    rating: 4.9,
    reviewCount: 46,
    image: skincareCream,
    imageAlt: 'Peptide Glow Overnight Mask showing rich pearl-white texture in ceramic jar',
    imageClassName: 'object-[50%_38%] scale-[1.14]',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'soft-dawn-scalp-oil',
    name: 'Soft Dawn Scalp Revival Oil',
    category: 'Haircare',
    price: 1249,
    label: 'New Arrival',
    size: '50 ml',
    shortNote: 'Rosemary · Amla · Rose',
    description:
      'A soothing pre-wash botanical tonic crafted for Indian climates. Nourishes dry scalps, comforts tension, and balances roots for lighter, fuller-feeling hair.',
    keyIngredients: ['Amla Extract', 'Rosemary Leaf Oil', 'Jojoba Oil', 'Vitamin E'],
    howToUse: 'Part dry hair and apply a few drops directly to scalp. Massage gently for 5 minutes before cleansing.',
    rating: 4.8,
    reviewCount: 38,
    image: haircareElixir,
    imageAlt: 'Soft Dawn Scalp Revival Oil golden-rose dropper bottle in luminous backlight',
    imageClassName: 'object-[50%_58%] scale-[1.15]',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'blush-nude-ritual-duo',
    name: 'Blush Nude Ritual Duo',
    category: 'Makeup',
    price: 1599,
    label: 'New Arrival',
    size: 'Cream + Lip Set',
    shortNote: 'Everyday Effortless Colour',
    description:
      'A pocket-friendly pair bringing together our plush Satin Lip Creme and travel Silk Cloud Balm for dewy cheekbones and hydrated lips in under a minute.',
    keyIngredients: ['Rosehip Oil', 'Squalane', 'Shea Butter', 'Mineral Rose Pigments'],
    howToUse: 'Tap a whisper of balm onto high points of cheeks, then finish with Satin Lip Creme.',
    rating: 4.9,
    reviewCount: 29,
    image: heroEditorial,
    imageAlt: 'Blush Nude Ritual Duo pairing ivory cream jar and rose-gold lipstick tube',
    imageClassName: 'object-[72%_56%] scale-[1.24]',
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: 'luminous-hydrating-mist',
    name: 'Luminous Silk Hydrating Mist',
    category: 'Bodycare',
    price: 899,
    label: 'New Arrival',
    size: '60 ml',
    shortNote: 'Rose Hydrosol · Aloe',
    description:
      'An ultra-fine micro-mist that refreshes parched skin throughout warm afternoons. Leaves behind a clean veil of botanical hydration and soft floral calm.',
    keyIngredients: ['Pure Rose Hydrosol', 'Glycerin', 'Aloe Vera Juice', 'Cucumber Extract'],
    howToUse: 'Hold 20 cm away and mist softly over face, neck, and décolletage whenever skin craves calm.',
    rating: 4.8,
    reviewCount: 52,
    image: skincareSerum,
    imageAlt: 'Luminous Silk Hydrating Mist frosted glass vessel on pale limestone',
    imageClassName: 'object-[48%_36%] scale-[1.14]',
    isBestSeller: false,
    isNewArrival: true,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Ananya Mehta',
    location: 'Mumbai',
    product: 'Rosewater Dew Radiance Serum',
    rating: 5,
    comment:
      'The texture sinks in within seconds and gives that calm, healthy sheen without feeling sticky even in Mumbai humidity. It has quietly replaced three steps on my shelf.',
    date: 'March 2026',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    location: 'Bengaluru',
    product: 'Petal Veil Pressed Blush',
    rating: 5,
    comment:
      'Finally a dusty rose blush that looks seamless on medium Indian skin tones. It blurs softly over bare moisturised skin and never turns chalky by evening.',
    date: 'February 2026',
  },
  {
    id: 'rev-3',
    name: 'Kavya Nair',
    location: 'New Delhi',
    product: 'Silk Cloud Barrier Cream',
    rating: 5,
    comment:
      'My skin feels genuinely cushioned every morning. From the matte ceramic jar to the gentle, fragrance-light formula, everything feels deeply thoughtful.',
    date: 'January 2026',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
