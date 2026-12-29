import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRouteFromHash, routeToHash, validateContactForm } from './router';

test('parseRouteFromHash maps valid hashes and defaults unknown paths to home', () => {
  assert.equal(parseRouteFromHash(''), '/');
  assert.equal(parseRouteFromHash('#/'), '/');
  assert.equal(parseRouteFromHash('#/shop'), '/shop');
  assert.equal(parseRouteFromHash('#/shop/'), '/shop');
  assert.equal(parseRouteFromHash('#/story'), '/story');
  assert.equal(parseRouteFromHash('#/contact?ref=menu'), '/contact');
  assert.equal(parseRouteFromHash('#/unknown'), '/');
});

test('routeToHash formats routes consistently', () => {
  assert.equal(routeToHash('/'), '#/');
  assert.equal(routeToHash('/shop'), '#/shop');
  assert.equal(routeToHash('/story'), '#/story');
  assert.equal(routeToHash('/contact'), '#/contact');
});

test('validateContactForm enforces name, contact, and message length', () => {
  const invalid = validateContactForm({ name: 'A', contact: '12', message: 'Hi' });
  assert.ok(invalid.name);
  assert.ok(invalid.contact);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Kojo Mensah',
    contact: 'kojo@example.com',
    message: 'I would like to order 20 jars for our restaurant.',
  });
  assert.deepEqual(valid, {});
});
