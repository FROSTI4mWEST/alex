import test from 'node:test';
import assert from 'node:assert/strict';
import { getUnitPrice, FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import {
  addItemToBag,
  computeBagSummary,
  createOrderReceipt,
  updateItemQuantity,
  validateCheckoutForm,
} from './bag';

test('getUnitPrice applies blend delta to jar size base price', () => {
  assert.equal(getUnitPrice('original', '150 g'), 80);
  assert.equal(getUnitPrice('original', '225 g'), 120);
  assert.equal(getUnitPrice('extra-hot', '225 g'), 135);
  assert.equal(getUnitPrice('vegan', '450 g'), 230);
});

test('addItemToBag adds distinct entries and increments matching items', () => {
  let bag = addItemToBag([], 'original', '225 g');
  assert.equal(bag.length, 1);
  assert.equal(bag[0].qty, 1);
  assert.equal(bag[0].price, 120);

  bag = addItemToBag(bag, 'original', '225 g');
  assert.equal(bag.length, 1);
  assert.equal(bag[0].qty, 2);

  bag = addItemToBag(bag, 'extra-hot', '450 g');
  assert.equal(bag.length, 2);
  assert.equal(bag[1].price, 235);
});

test('updateItemQuantity updates qty and removes item at zero', () => {
  let bag = addItemToBag([], 'vegan', '225 g');
  bag = updateItemQuantity(bag, 0, 2);
  assert.equal(bag[0].qty, 3);

  bag = updateItemQuantity(bag, 0, -3);
  assert.equal(bag.length, 0);
});

test('computeBagSummary applies free shipping threshold accurately', () => {
  const smallBag = addItemToBag([], 'original', '225 g');
  const smallSummary = computeBagSummary(smallBag);
  assert.equal(smallSummary.subtotal, 120);
  assert.equal(smallSummary.shipping, 25);
  assert.equal(smallSummary.total, 145);
  assert.equal(smallSummary.remainingForFreeShipping, FREE_SHIPPING_THRESHOLD - 120);

  let largeBag = addItemToBag([], 'extra-hot', '450 g');
  largeBag = addItemToBag(largeBag, 'extra-hot', '450 g');
  const largeSummary = computeBagSummary(largeBag);
  assert.equal(largeSummary.subtotal, 470);
  assert.equal(largeSummary.shipping, 0);
  assert.equal(largeSummary.total, 470);
  assert.equal(largeSummary.remainingForFreeShipping, 0);
});

test('validateCheckoutForm rejects empty fields and accepts valid details', () => {
  const invalid = validateCheckoutForm({ fullName: 'A', address: '123', phone: '42' });
  assert.ok(invalid.fullName);
  assert.ok(invalid.address);
  assert.ok(invalid.phone);

  const valid = validateCheckoutForm({
    fullName: 'Ama Mensah',
    address: '14 Oxford Street, Osu, Accra',
    phone: '+233 24 555 0198',
  });
  assert.deepEqual(valid, {});
});

test('createOrderReceipt snapshots line items and computed totals', () => {
  const bag = addItemToBag([], 'original', '225 g');
  const receipt = createOrderReceipt(
    bag,
    {
      fullName: 'Kwame Boateng',
      address: '28 Cantonments Rd, Accra',
      phone: '0241234567',
    },
    1088
  );
  assert.equal(receipt.orderNumber, 'AS-1088');
  assert.equal(receipt.customerName, 'Kwame Boateng');
  assert.equal(receipt.subtotal, 120);
  assert.equal(receipt.shipping, 25);
  assert.equal(receipt.total, 145);
  assert.equal(receipt.items.length, 1);
});
