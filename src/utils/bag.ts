import {
  BlendId,
  FREE_SHIPPING_THRESHOLD,
  JarSizeLabel,
  SHIPPING_FEE,
  getUnitPrice,
} from '../data/catalog';

export interface BagItem {
  blend: BlendId;
  size: JarSizeLabel;
  price: number;
  qty: number;
}

export interface BagSummary {
  totalQty: number;
  subtotal: number;
  shipping: number;
  total: number;
  remainingForFreeShipping: number;
}

export interface CheckoutFormInput {
  fullName: string;
  address: string;
  phone: string;
}

export interface CheckoutValidationErrors {
  fullName?: string;
  address?: string;
  phone?: string;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  address: string;
  items: BagItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export const BAG_STORAGE_KEY = 'alex-shito-bag-v1';

export function addItemToBag(
  bag: BagItem[],
  blend: BlendId,
  size: JarSizeLabel
): BagItem[] {
  const unitPrice = getUnitPrice(blend, size);
  const idx = bag.findIndex((item) => item.blend === blend && item.size === size);
  if (idx >= 0) {
    return bag.map((item, i) =>
      i === idx ? { ...item, qty: item.qty + 1, price: unitPrice } : item
    );
  }
  return [...bag, { blend, size, price: unitPrice, qty: 1 }];
}

export function updateItemQuantity(
  bag: BagItem[],
  index: number,
  delta: number
): BagItem[] {
  if (index < 0 || index >= bag.length) return bag;
  const target = bag[index];
  const nextQty = target.qty + delta;
  if (nextQty <= 0) {
    return bag.filter((_, i) => i !== index);
  }
  return bag.map((item, i) => (i === index ? { ...item, qty: nextQty } : item));
}

export function computeBagSummary(bag: BagItem[]): BagSummary {
  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  return {
    totalQty,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remainingForFreeShipping,
  };
}

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (input.address.trim().length < 6) {
    errors.address = 'Enter a delivery address.';
  }
  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Enter a valid phone number.';
  }
  return errors;
}

export function createOrderReceipt(
  bag: BagItem[],
  input: CheckoutFormInput,
  seedNumber = 1042
): OrderReceipt {
  const summary = computeBagSummary(bag);
  return {
    orderNumber: `AS-${seedNumber}`,
    customerName: input.fullName.trim(),
    address: input.address.trim(),
    items: bag.map((item) => ({ ...item })),
    subtotal: summary.subtotal,
    shipping: summary.shipping,
    total: summary.total,
  };
}

export function loadBagFromStorage(): BagItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BagItem =>
        item &&
        typeof item === 'object' &&
        (item.blend === 'original' || item.blend === 'extra-hot' || item.blend === 'vegan') &&
        (item.size === '150 g' || item.size === '225 g' || item.size === '450 g') &&
        typeof item.qty === 'number' &&
        item.qty > 0
    ).map((item) => ({
      blend: item.blend,
      size: item.size,
      qty: Math.floor(item.qty),
      price: getUnitPrice(item.blend, item.size),
    }));
  } catch {
    return [];
  }
}

export function saveBagToStorage(bag: BagItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
