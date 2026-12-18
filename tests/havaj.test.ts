import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldSkipIntro } from '../assets/js/intro.js';
import {
  BACKPACK_PRODUCT,
  DROP_CATALOG,
  addItemToCart,
  calculateCartCount,
  clampQuantity,
  getDropById,
  removeCartItem,
  updateCartItemQuantity,
  validateOrderInquiry,
} from '../assets/js/product.js';

import {
  DEFAULT_THEME,
  getNextTheme,
  getThemeMeta,
  normalizeTheme,
} from '../assets/js/theme.js';

import {
  CONTACT_TOPICS,
  normalizeTopic,
  validateContactForm,
} from '../assets/js/contact.js';

test('shouldSkipIntro respects autostart=1, sessionStorage, and reduced motion', () => {
  assert.equal(shouldSkipIntro({ search: '?autostart=1' }), true);
  assert.equal(shouldSkipIntro({ seenInSession: true }), true);
  assert.equal(shouldSkipIntro({ prefersReducedMotion: true }), true);
  assert.equal(shouldSkipIntro({ search: '', seenInSession: false, prefersReducedMotion: false }), false);
});

test('clampQuantity enforces bounds 1..10 safely', () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-4), 1);
  assert.equal(clampQuantity(15), 10);
  assert.equal(clampQuantity(3.6), 4);
  assert.equal(clampQuantity(NaN), 1);
});

test('cart state operations add, increment, decrement, remove, and count items', () => {
  let cart: ReturnType<typeof addItemToCart> = [];

  cart = addItemToCart(cart, BACKPACK_PRODUCT, 2);
  assert.equal(cart.length, 1);
  assert.equal(calculateCartCount(cart), 2);

  cart = addItemToCart(cart, BACKPACK_PRODUCT, 3);
  assert.equal(calculateCartCount(cart), 5);

  cart = updateCartItemQuantity(cart, BACKPACK_PRODUCT.id, -2);
  assert.equal(calculateCartCount(cart), 3);

  cart = updateCartItemQuantity(cart, BACKPACK_PRODUCT.id, -3);
  assert.equal(cart.length, 0);
  assert.equal(calculateCartCount(cart), 0);

  cart = addItemToCart(cart, BACKPACK_PRODUCT, 1);
  cart = removeCartItem(cart, BACKPACK_PRODUCT.id);
  assert.equal(cart.length, 0);
});

test('validateOrderInquiry rejects incomplete inputs and accepts valid details', () => {
  assert.equal(validateOrderInquiry({ name: 'A', email: 'a@b.com', address: '123 Main St' }).valid, false);
  assert.equal(validateOrderInquiry({ name: 'Alex', email: 'invalid-email', address: '123 Main St' }).valid, false);
  assert.equal(validateOrderInquiry({ name: 'Alex', email: 'alex@example.com', address: 'NY' }).valid, false);
  assert.equal(validateOrderInquiry({ name: 'Alex Rivera', email: 'alex@example.com', address: 'Los Angeles, CA' }).valid, true);
});

test('DROP_CATALOG and getDropById resolve Drop 001 available and Drops 002..007 coming-soon', () => {
  assert.equal(DROP_CATALOG.length, 7);
  assert.equal(getDropById('001').status, 'available');
  assert.equal(getDropById('001').name, 'HAVAJ BACKPACK');

  for (const id of ['002', '003', '004', '005', '006', '007']) {
    const drop = getDropById(id);
    assert.equal(drop.status, 'coming-soon');
    assert.match(drop.caption, /COMING SOON/);
  }

  assert.equal(getDropById('999').id, '001');
});

test('theme defaults to Bone White + Crimson Red + Charcoal Edition and toggles to Black + Crimson Red', () => {
  assert.equal(DEFAULT_THEME, 'bone');
  assert.equal(normalizeTheme(null), 'bone');
  assert.equal(normalizeTheme('unknown'), 'bone');
  assert.equal(normalizeTheme('black'), 'black');

  assert.equal(getNextTheme('bone'), 'black');
  assert.equal(getNextTheme('black'), 'bone');

  const boneMeta = getThemeMeta('bone');
  assert.equal(boneMeta.theme, 'bone');
  assert.equal(boneMeta.themeColor, '#F2F0EB');
  assert.equal(boneMeta.toggleShortText, 'Black');

  const blackMeta = getThemeMeta('black');
  assert.equal(blackMeta.theme, 'black');
  assert.equal(blackMeta.themeColor, '#090909');
  assert.equal(blackMeta.toggleShortText, 'Bone');
});

test('contact form topic normalization and validation reject invalid inputs and trim valid inquiries', () => {
  assert.equal(CONTACT_TOPICS.length, 5);
  assert.equal(normalizeTopic('Gym & Team Wholesale'), 'Gym & Team Wholesale');
  assert.equal(normalizeTopic('Random Topic'), CONTACT_TOPICS[0]);

  assert.equal(
    validateContactForm({
      name: 'A',
      email: 'alex@example.com',
      topic: 'General Support',
      message: 'Need sizing info for gym travel.',
    }).valid,
    false
  );

  assert.equal(
    validateContactForm({
      name: 'Alex Rivera',
      email: 'not-an-email',
      topic: 'General Support',
      message: 'Need sizing info for gym travel.',
    }).valid,
    false
  );

  assert.equal(
    validateContactForm({
      name: 'Alex Rivera',
      email: 'alex@example.com',
      topic: 'General Support',
      message: 'Too short',
    }).valid,
    false
  );

  const ok = validateContactForm({
    name: '  Alex Rivera ',
    email: ' alex@example.com ',
    topic: 'Gym & Team Wholesale',
    message: '  Interested in 20 backpacks for our gym team.  ',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.payload?.name, 'Alex Rivera');
  assert.equal(ok.payload?.topic, 'Gym & Team Wholesale');
});


