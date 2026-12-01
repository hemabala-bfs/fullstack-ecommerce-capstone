export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Fashion',
  'Accessories',
  'Home & Living',
  'Beauty',
];

export const sampleProducts = [
  {
    name: 'AeroPulse Noise-Canceling Headphones',
    description:
      'Studio-grade wireless over-ear headphones featuring hybrid active noise cancellation, 45-hour battery life, and memory-foam ear cushions for all-day focus.',
    price: 249.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    stock: 24,
    featured: true,
  },
  {
    name: 'ChronoMinimalist Smartwatch Pro',
    description:
      'AMOLED sapphire-glass smartwatch with continuous heart-rate tracking, GPS navigation, 10-day battery endurance, and 5ATM water resistance.',
    price: 299.0,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    stock: 18,
    featured: true,
  },
  {
    name: 'Lumina 65% Mechanical Keyboard',
    description:
      'CNC-anodized aluminum wireless mechanical keyboard with hot-swappable tactile switches, PBT keycaps, and customizable per-key backlight.',
    price: 159.5,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    stock: 14,
    featured: false,
  },
  {
    name: 'SoundSphere Portable Bluetooth Speaker',
    description:
      '360-degree spatial acoustic portable speaker wrapped in woven acoustic fabric with IP67 dust and waterproof protection.',
    price: 119.0,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    stock: 30,
    featured: false,
  },
  {
    name: 'Nordic Structured Wool Overcoat',
    description:
      'Tailored double-breasted overcoat crafted from a warm Italian recycled wool blend with a satin twill lining and structured notch lapels.',
    price: 215.0,
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    stock: 11,
    featured: true,
  },
  {
    name: 'CloudStride Urban Knit Sneakers',
    description:
      'Breathable engineered-knit everyday sneakers built on dual-density responsive cushioning for effortless city commuting.',
    price: 134.99,
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    stock: 27,
    featured: false,
  },
  {
    name: 'Meridian Selvedge Denim Jacket',
    description:
      'Classic 13oz organic cotton denim jacket washed for a lived-in feel with matte gunmetal hardware and reinforced felled seams.',
    price: 148.0,
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80',
    rating: 4.4,
    stock: 0,
    featured: false,
  },
  {
    name: 'Vanguard Full-Grain Leather Tote',
    description:
      'Minimalist structured tote handcrafted from vegetable-tanned full-grain leather with a padded 15-inch laptop sleeve and magnetic closure.',
    price: 189.0,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    stock: 16,
    featured: true,
  },
  {
    name: 'Solstice Polarized Acetate Sunglasses',
    description:
      'Hand-finished bio-acetate frames paired with UV400 polarized CR-39 lenses for glare-free clarity and enduring comfort.',
    price: 98.0,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    stock: 35,
    featured: false,
  },
  {
    name: 'Apex Titanium Field Watch',
    description:
      'Brushed grade-2 titanium timepiece with automatic Japanese movement, luminous dial markers, and quick-release ballistic nylon strap.',
    price: 265.0,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    stock: 9,
    featured: false,
  },
  {
    name: 'Aura Matte Ceramic Pour-Over Set',
    description:
      'Artisanal stoneware coffee dripper and insulated carafe designed for thermal stability and clean, balanced extraction every morning.',
    price: 78.0,
    category: 'Home & Living',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    stock: 22,
    featured: true,
  },
  {
    name: 'Halo Architectural LED Desk Lamp',
    description:
      'Steplessly dimmable warm-to-cool LED desk lamp in powder-coated steel with wireless Qi charging base and glare-free diffuser.',
    price: 112.0,
    category: 'Home & Living',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    stock: 19,
    featured: false,
  },
  {
    name: 'Kyoto Woven Linen Throw Blanket',
    description:
      'Stonewashed Belgian flax linen throw featuring subtle herringbone texture and breathable warmth for sofas and bedrooms.',
    price: 89.0,
    category: 'Home & Living',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    stock: 25,
    featured: false,
  },
  {
    name: 'Botanica Peptide Hydration Serum',
    description:
      'Lightweight dermatologist-tested facial serum blending hyaluronic acid, niacinamide, and botanical squalane for deep barrier renewal.',
    price: 54.0,
    category: 'Beauty',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    stock: 40,
    featured: true,
  },
  {
    name: 'Velvet Amber & Cedar Eau de Parfum',
    description:
      'Small-batch unisex fragrance layering bergamot zest, smoked cedarwood, and warm amber musk in a refillable apothecary bottle.',
    price: 92.0,
    category: 'Beauty',
    image:
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    stock: 17,
    featured: false,
  },
];
