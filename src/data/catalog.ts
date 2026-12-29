export type BlendId = 'original' | 'extra-hot' | 'vegan';
export type JarSizeLabel = '150 g' | '225 g' | '450 g';

export interface BlendMeta {
  id: BlendId;
  name: string;
  shortDesc: string;
  heatLabel: string;
  shu: string;
  base: string;
  shelfLife: string;
  origin: string;
  dot: string;
  priceDelta: number;
  imageFilterLight: string;
  imageFilterDark: string;
  accentTint: string;
}

export interface SizeOption {
  size: JarSizeLabel;
  ozLabel: string;
  basePrice: number;
  scale: number;
  label: string;
}

export const FREE_SHIPPING_THRESHOLD = 300;
export const SHIPPING_FEE = 25;

export const BLEND_META: Record<BlendId, BlendMeta> = {
  original: {
    id: 'original',
    name: 'Original',
    shortDesc: 'Smoked shrimp, dried fish, ginger and clove',
    heatLabel: 'Medium-Hot',
    shu: 'Medium',
    base: 'Smoked shrimp and fish',
    shelfLife: '18 months',
    origin: 'Accra, Ghana',
    dot: '#201915',
    priceDelta: 0,
    imageFilterLight: 'none',
    imageFilterDark: 'brightness(0.96) contrast(1.03)',
    accentTint: 'rgba(32, 25, 21, 0.0)',
  },
  'extra-hot': {
    id: 'extra-hot',
    name: 'Extra Hot',
    shortDesc: 'Double scotch bonnet pepper and roasted spices',
    heatLabel: 'Extra Hot',
    shu: 'Hot',
    base: 'Smoked shrimp and extra pepper',
    shelfLife: '18 months',
    origin: 'Accra, Ghana',
    dot: '#8f2419',
    priceDelta: 15,
    imageFilterLight: 'saturate(1.22) contrast(1.06) sepia(0.08) hue-rotate(-10deg)',
    imageFilterDark: 'saturate(1.24) brightness(0.95) contrast(1.08) sepia(0.1) hue-rotate(-10deg)',
    accentTint: 'rgba(143, 36, 25, 0.08)',
  },
  vegan: {
    id: 'vegan',
    name: 'Vegan',
    shortDesc: 'Roasted mushroom, ginger and garlic',
    heatLabel: 'Medium',
    shu: 'Medium',
    base: 'Roasted mushroom and spices',
    shelfLife: '18 months',
    origin: 'Accra, Ghana',
    dot: '#3f573a',
    priceDelta: 10,
    imageFilterLight: 'saturate(0.88) hue-rotate(14deg) brightness(1.02)',
    imageFilterDark: 'saturate(0.9) hue-rotate(14deg) brightness(0.96)',
    accentTint: 'rgba(63, 87, 58, 0.07)',
  },
};

export const BLEND_ORDER: BlendId[] = ['original', 'extra-hot', 'vegan'];

export const SIZE_OPTIONS: SizeOption[] = [
  { size: '150 g', ozLabel: '5.3 oz', basePrice: 80, scale: 0.92, label: 'Small' },
  { size: '225 g', ozLabel: '8 oz', basePrice: 120, scale: 1.0, label: 'Classic' },
  { size: '450 g', ozLabel: '16 oz', basePrice: 220, scale: 1.07, label: 'Large' },
];

export function getUnitPrice(blend: BlendId, size: JarSizeLabel): number {
  const sizeOption = SIZE_OPTIONS.find((opt) => opt.size === size) ?? SIZE_OPTIONS[1];
  const blendMeta = BLEND_META[blend];
  return sizeOption.basePrice + blendMeta.priceDelta;
}

export function getSizeScale(size: JarSizeLabel): number {
  return SIZE_OPTIONS.find((opt) => opt.size === size)?.scale ?? 1.0;
}

export function formatCurrency(amount: number): string {
  return `₵${amount.toFixed(0)}`;
}
