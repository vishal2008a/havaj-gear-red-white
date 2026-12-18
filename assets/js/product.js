/**
 * Havaj Gears — Featured Product Gallery, Shopping Bag State & Order Inquiry
 * Exports pure cart/validation logic for unit testing alongside DOM wiring.
 */

export const CART_STORAGE_KEY = 'havaj_gears_cart_v1';

export const BACKPACK_PRODUCT = {
  id: 'havaj-backpack-drop-001',
  drop: 'DROP 001',
  name: 'Havaj Backpack',
  pricePlaceholder: '$ —.— (Editable Placeholder)',
  image: '/assets/images/backpack/backpack-main.webp',
};

export function clampQuantity(value, min = 1, max = 10) {
  const num = Number(value);
  if (!Number.isFinite(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function addItemToCart(items, product, quantity = 1) {
  const qty = clampQuantity(quantity);
  const existing = items.find((item) => item.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.id === product.id
        ? { ...item, quantity: clampQuantity(item.quantity + qty) }
        : item
    );
  }
  return [
    ...items,
    {
      id: product.id,
      drop: product.drop,
      name: product.name,
      pricePlaceholder: product.pricePlaceholder,
      image: product.image,
      quantity: qty,
    },
  ];
}

export function updateCartItemQuantity(items, id, delta) {
  return items
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function calculateCartCount(items) {
  return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
}

export function validateOrderInquiry({ name = '', email = '', address = '' } = {}) {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedAddress = address.trim();

  if (trimmedName.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (trimmedAddress.length < 5) {
    return { valid: false, error: 'Please enter a delivery city or shipping address.' };
  }
  return { valid: true, error: '' };
}

const POLICY_COPY = {
  contact: {
    title: 'Contact Havaj Gears',
    paragraphs: [
      'For Drop 001 orders, wholesale inquiries, or press requests, reach our team at support@havajgears.com (placeholder contact address).',
      'Direct messages are also monitored via @havajgears on Instagram.',
    ],
  },
  shipping: {
    title: 'Shipping & Returns',
    paragraphs: [
      'Drop 001 orders dispatch once final release pricing and regional fulfillment windows are published.',
      'Unused items in original packaging are eligible for return or exchange within the published return window (editable policy placeholder).',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Havaj Gears collects only the contact details you voluntarily submit to reserve equipment or request drop notifications.',
      'Cart selections are stored locally in your browser via localStorage and are never sold to third parties.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'All Havaj Gears product names, imagery, and Drop 001 specifications are subject to official release confirmation.',
      'Editable specification and pricing placeholders are displayed prior to final retail checkout activation.',
    ],
  },
};

export const DROP_CATALOG = [
  {
    id: '001',
    drop: 'DROP 001',
    name: 'HAVAJ BACKPACK',
    kicker: 'DROP 001 — FIRST RELEASE',
    status: 'available',
    priceText: '$ —.—',
    priceNote: 'Price placeholder · Editable before launch',
    availabilityText: 'AVAILABLE NOW',
    description:
      'Designed to carry your essentials from everyday routines to intense training sessions. The first release from Havaj Gears.',
    image: '/assets/images/backpack/backpack-main.webp',
    srcset:
      '/assets/images/backpack/backpack-main-600.webp 600w, /assets/images/backpack/backpack-main.webp 1200w',
    sizes: '(min-width: 1024px) 52vw, 100vw',
    alt: 'Havaj Backpack three-quarter studio view in matte black',
    caption: '',
    specs: [
      { label: 'Colourway', value: '[Editable Colourway Placeholder]' },
      { label: 'Materials', value: '[Editable Materials Placeholder]' },
      { label: 'Capacity', value: '[Editable Capacity Placeholder]' },
      { label: 'Dimensions', value: '[Editable Dimensions Placeholder]' },
      { label: 'Warranty', value: '[Editable Warranty Placeholder]' },
    ],
  },
  {
    id: '002',
    drop: 'DROP 002',
    name: 'MMA GLOVES',
    kicker: 'DROP 002 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 002 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears MMA gloves is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/mma-gloves.webp',
    alt: 'Concealed preview of upcoming Drop 002 MMA Gloves',
    caption: 'DROP 002 · MMA GLOVES · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'MMA Gloves' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
  {
    id: '003',
    drop: 'DROP 003',
    name: 'SHIN GUARDS',
    kicker: 'DROP 003 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 003 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears shin guards is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/shin-guards.webp',
    alt: 'Concealed preview of upcoming Drop 003 Shin Guards',
    caption: 'DROP 003 · SHIN GUARDS · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'Shin Guards' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
  {
    id: '004',
    drop: 'DROP 004',
    name: 'RASH GUARDS',
    kicker: 'DROP 004 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 004 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears rash guards is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/rash-guards.webp',
    alt: 'Concealed preview of upcoming Drop 004 Rash Guards',
    caption: 'DROP 004 · RASH GUARDS · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'Rash Guards' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
  {
    id: '005',
    drop: 'DROP 005',
    name: 'FIGHT SHORTS',
    kicker: 'DROP 005 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 005 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears fight shorts is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/fight-shorts.webp',
    alt: 'Concealed preview of upcoming Drop 005 Fight Shorts',
    caption: 'DROP 005 · FIGHT SHORTS · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'Fight Shorts' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
  {
    id: '006',
    drop: 'DROP 006',
    name: 'HAND WRAPS',
    kicker: 'DROP 006 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 006 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears hand wraps is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/hand-wraps.webp',
    alt: 'Concealed preview of upcoming Drop 006 Hand Wraps',
    caption: 'DROP 006 · HAND WRAPS · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'Hand Wraps' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
  {
    id: '007',
    drop: 'DROP 007',
    name: 'TRAINING GEAR',
    kicker: 'DROP 007 — UPCOMING RELEASE',
    status: 'coming-soon',
    priceText: 'COMING SOON',
    priceNote: 'Drop 007 is currently in development',
    availabilityText: 'COMING SOON',
    description:
      'The next generation of Havaj Gears training gear is in development. Visuals and specifications remain concealed until official launch.',
    image: '/assets/images/upcoming/training-gear.webp',
    alt: 'Concealed preview of upcoming Drop 007 Training Gear',
    caption: 'DROP 007 · TRAINING GEAR · COMING SOON',
    specs: [
      { label: 'Status', value: 'Coming Soon · In Development' },
      { label: 'Category', value: 'Training Gear' },
      { label: 'Specifications', value: '[Revealed Upon Official Launch]' },
      { label: 'Release Window', value: '[To Be Announced]' },
    ],
  },
];

export function getDropById(dropId) {
  return DROP_CATALOG.find((entry) => entry.id === String(dropId)) || DROP_CATALOG[0];
}

export function initProduct() {
  // Gallery thumbnail switcher & active Drop showcase switcher
  const productStage = document.getElementById('product-stage');
  const stageOverlay = document.getElementById('product-stage-overlay');
  const stageCaption = document.getElementById('product-stage-caption');
  const mainImg = document.getElementById('product-main-image');
  const thumbsWrap = document.querySelector('.product-thumbs');
  const thumbBtns = document.querySelectorAll('.thumb-btn');

  const pdpKicker = document.getElementById('pdp-kicker-text');
  const pdpTitle = document.getElementById('featured-product-title');
  const pdpPrice = document.getElementById('pdp-price');
  const pdpPriceNote = document.getElementById('pdp-price-note');
  const pdpAvailability = document.getElementById('pdp-availability');
  const pdpAvailabilityText = document.getElementById('pdp-availability-text');
  const pdpDescription = document.getElementById('pdp-description');
  const pdpSpecs = document.getElementById('pdp-specs');
  const purchaseControls = document.getElementById('pdp-purchase-controls');
  const upcomingControls = document.getElementById('pdp-upcoming-controls');
  const upcomingNote = document.getElementById('pdp-upcoming-note');
  const returnDrop001Btn = document.getElementById('return-drop-001-btn');
  const notifyDropBtn = document.getElementById('notify-drop-btn');
  const dropCards = document.querySelectorAll('.product-card');

  let activeDrop = getDropById('001');

  const renderActiveDrop = (dropId, { scrollToShop = false } = {}) => {
    const drop = getDropById(dropId);
    activeDrop = drop;
    const isComingSoon = drop.status === 'coming-soon';

    if (productStage) {
      productStage.setAttribute('data-active-status', drop.status);
    }

    if (mainImg) {
      if (drop.srcset) {
        mainImg.setAttribute('srcset', drop.srcset);
        if (drop.sizes) mainImg.setAttribute('sizes', drop.sizes);
      } else {
        mainImg.removeAttribute('srcset');
        mainImg.removeAttribute('sizes');
      }
      mainImg.src = drop.image;
      mainImg.alt = drop.alt;
    }

    if (stageOverlay) {
      stageOverlay.hidden = !isComingSoon;
    }
    if (stageCaption && drop.caption) {
      stageCaption.textContent = drop.caption;
    }

    if (thumbsWrap) {
      thumbsWrap.hidden = isComingSoon;
    }

    if (!isComingSoon && thumbBtns.length > 0) {
      thumbBtns.forEach((btn, idx) => {
        const isFirst = idx === 0;
        btn.classList.toggle('is-active', isFirst);
        btn.setAttribute('aria-pressed', String(isFirst));
      });
    }

    if (pdpKicker) pdpKicker.textContent = drop.kicker;
    if (pdpTitle) pdpTitle.textContent = drop.name;
    if (pdpPrice) pdpPrice.textContent = drop.priceText;
    if (pdpPriceNote) pdpPriceNote.textContent = drop.priceNote;
    if (pdpAvailabilityText) pdpAvailabilityText.textContent = drop.availabilityText;
    if (pdpAvailability) {
      const iconSvg = pdpAvailability.querySelector('svg');
      if (iconSvg) {
        iconSvg.innerHTML = isComingSoon
          ? '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>'
          : '<polyline points="20 6 9 17 4 12"></polyline>';
      }
    }

    if (pdpDescription) pdpDescription.textContent = drop.description;

    if (pdpSpecs) {
      pdpSpecs.innerHTML = drop.specs
        .map(
          (spec) => `
          <div class="spec-row">
            <dt class="spec-label">${spec.label}</dt>
            <dd class="spec-value spec-placeholder">${spec.value}</dd>
          </div>`
        )
        .join('');
    }

    if (purchaseControls) purchaseControls.hidden = isComingSoon;
    if (upcomingControls) upcomingControls.hidden = !isComingSoon;
    if (upcomingNote) upcomingNote.textContent = '';

    dropCards.forEach((card) => {
      const cardDrop = card.getAttribute('data-drop');
      card.classList.toggle('is-selected', cardDrop === drop.id);
    });

    if (scrollToShop) {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  document.querySelectorAll('[data-select-drop]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dropId = btn.getAttribute('data-select-drop');
      if (dropId) {
        renderActiveDrop(dropId, { scrollToShop: true });
      }
    });
  });

  if (returnDrop001Btn) {
    returnDrop001Btn.addEventListener('click', () => {
      renderActiveDrop('001');
    });
  }

  // Clicking "SHOP THE BACKPACK" or nav "Shop" restores Drop 001 when previewing an upcoming drop
  document.querySelectorAll('a[href="#shop"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (activeDrop.id !== '001') {
        renderActiveDrop('001');
      }
    });
  });

  if (notifyDropBtn) {
    notifyDropBtn.addEventListener('click', () => {
      if (upcomingNote) {
        upcomingNote.textContent = `Drop alert noted for ${activeDrop.drop} — ${activeDrop.name}. Official launch timing will be announced soon.`;
      }
    });
  }

  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeDrop.id !== '001') return;
      const nextSrc = btn.getAttribute('data-image');
      const nextAlt = btn.getAttribute('data-alt');
      if (!mainImg || !nextSrc) return;

      mainImg.removeAttribute('srcset');
      mainImg.removeAttribute('sizes');
      mainImg.src = nextSrc;
      if (nextAlt) mainImg.alt = nextAlt;

      thumbBtns.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('is-active', isCurrent);
        other.setAttribute('aria-pressed', String(isCurrent));
      });
    });
  });

  // Quantity stepper on PDP
  let selectedQty = 1;
  const qtyDisplay = document.getElementById('pdp-qty-value');
  const qtyDec = document.getElementById('pdp-qty-dec');
  const qtyInc = document.getElementById('pdp-qty-inc');

  const syncPdpQty = () => {
    if (qtyDisplay) qtyDisplay.textContent = String(selectedQty);
  };

  if (qtyDec) {
    qtyDec.addEventListener('click', () => {
      selectedQty = clampQuantity(selectedQty - 1);
      syncPdpQty();
    });
  }

  if (qtyInc) {
    qtyInc.addEventListener('click', () => {
      selectedQty = clampQuantity(selectedQty + 1);
      syncPdpQty();
    });
  }

  // Cart state
  let cart = [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) cart = parsed;
    }
  } catch {
    cart = [];
  }

  const persistCart = () => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage failures
    }
  };

  const cartDrawer = document.getElementById('cart-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const cartOpenDesktop = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartBadge = document.getElementById('cart-count-badge');
  const cartBody = document.getElementById('cart-drawer-body');
  const cartFooter = document.getElementById('cart-drawer-footer');
  const cartTotalUnits = document.getElementById('cart-total-units');
  const cartFeedback = document.getElementById('pdp-cart-feedback');

  const renderCart = () => {
    const totalCount = calculateCartCount(cart);

    if (cartBadge) {
      cartBadge.textContent = String(totalCount);
      cartBadge.hidden = totalCount === 0;
    }
    if (cartTotalUnits) {
      cartTotalUnits.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    }

    if (!cartBody || !cartFooter) return;

    if (cart.length === 0) {
      cartFooter.hidden = true;
      cartBody.innerHTML = `
        <div class="cart-empty">
          <p>Your fight bag is currently empty.</p>
          <button type="button" class="btn btn-secondary" id="cart-empty-shop-btn">Explore Drop 001</button>
        </div>
      `;
      const emptyBtn = document.getElementById('cart-empty-shop-btn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', () => {
          closeDrawer();
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    cartFooter.hidden = false;
    cartBody.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item" data-item-id="${item.id}">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" width="84" height="64" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">${item.drop} · ${item.pricePlaceholder}</div>
          <div class="cart-item-controls">
            <div class="quantity-stepper">
              <button type="button" class="stepper-btn cart-dec" data-id="${item.id}" aria-label="Decrease ${item.name} quantity">-</button>
              <span class="stepper-value tabular-nums">${item.quantity}</span>
              <button type="button" class="stepper-btn cart-inc" data-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
            </div>
            <button type="button" class="cart-remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    cartBody.querySelectorAll('.cart-dec').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart = updateCartItemQuantity(cart, btn.getAttribute('data-id'), -1);
        persistCart();
        renderCart();
      });
    });

    cartBody.querySelectorAll('.cart-inc').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart = updateCartItemQuantity(cart, btn.getAttribute('data-id'), 1);
        persistCart();
        renderCart();
      });
    });

    cartBody.querySelectorAll('.cart-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart = removeCartItem(cart, btn.getAttribute('data-id'));
        persistCart();
        renderCart();
      });
    });
  };

  const openDrawer = () => {
    if (!cartDrawer || !drawerBackdrop) return;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('is-open');
    document.body.classList.add('is-locked');
    cartCloseBtn?.focus();
  };

  const closeDrawer = () => {
    if (!cartDrawer || !drawerBackdrop) return;
    if (!cartDrawer.classList.contains('is-open')) return;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  cartOpenDesktop?.addEventListener('click', openDrawer);
  cartCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', () => {
    closeDrawer();
    closeModal();
  });

  // Add to Cart
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      cart = addItemToCart(cart, BACKPACK_PRODUCT, selectedQty);
      persistCart();
      renderCart();
      if (cartFeedback) {
        cartFeedback.textContent = `Added ${selectedQty} × Havaj Backpack to your bag.`;
      }
      openDrawer();
    });
  }

  // Order Reservation / Buy Now Modal & Policy Modal
  const siteModal = document.getElementById('site-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const openModal = (title, contentHtml) => {
    if (!siteModal || !modalTitle || !modalBody || !drawerBackdrop) return;
    closeDrawer();
    modalTitle.textContent = title;
    modalBody.innerHTML = contentHtml;
    siteModal.classList.add('is-open');
    siteModal.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('is-open');
    document.body.classList.add('is-locked');
    modalCloseBtn?.focus();
  };

  const closeModal = () => {
    if (!siteModal || !drawerBackdrop) return;
    if (!siteModal.classList.contains('is-open')) return;
    siteModal.classList.remove('is-open');
    siteModal.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  modalCloseBtn?.addEventListener('click', closeModal);

  const openOrderReservationModal = (unitCount) => {
    const qty = clampQuantity(unitCount);
    openModal(
      'Reserve Drop 001 — Havaj Backpack',
      `
      <div class="modal-body-text">
        <p><strong>Item:</strong> Havaj Backpack (DROP 001) · Qty: <span class="tabular-nums">${qty}</span></p>
        <p><strong>Price:</strong> $ —.— (Editable retail price placeholder)</p>
      </div>
      <form class="inquiry-form" id="order-inquiry-form" novalidate>
        <div class="form-field">
          <label class="form-label" for="order-name">Full Name</label>
          <input class="form-input" id="order-name" name="name" type="text" required placeholder="Alex Rivera" />
        </div>
        <div class="form-field">
          <label class="form-label" for="order-email">Email Address</label>
          <input class="form-input" id="order-email" name="email" type="email" required placeholder="alex@example.com" />
        </div>
        <div class="form-field">
          <label class="form-label" for="order-address">Shipping City / Address</label>
          <input class="form-input" id="order-address" name="address" type="text" required placeholder="Los Angeles, CA" />
        </div>
        <div class="form-error" id="order-form-error" role="alert" hidden></div>
        <button type="submit" class="btn btn-primary btn-full">Confirm Order Request</button>
      </form>
      `
    );

    const form = document.getElementById('order-inquiry-form');
    const errorEl = document.getElementById('order-form-error');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const validation = validateOrderInquiry({
          name: String(formData.get('name') || ''),
          email: String(formData.get('email') || ''),
          address: String(formData.get('address') || ''),
        });
        if (!validation.valid) {
          if (errorEl) {
            errorEl.textContent = validation.error;
            errorEl.hidden = false;
          }
          return;
        }
        if (errorEl) errorEl.hidden = true;
        const orderRef = `HG-${String(Date.now()).slice(-4)}`;
        if (modalBody) {
          modalBody.innerHTML = `
            <div class="order-confirmed" data-testid="order-confirmation">
              <div class="order-confirmed-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Request ${orderRef} Recorded</span>
              </div>
              <p class="modal-body-text">Thank you. Your Drop 001 request for ${qty} × Havaj Backpack has been logged locally. Full payment checkout activates upon final retail price release.</p>
              <button type="button" class="btn btn-secondary" id="order-done-btn">Done</button>
            </div>
          `;
          document.getElementById('order-done-btn')?.addEventListener('click', closeModal);
        }
      });
    }
  };

  document.getElementById('buy-now-btn')?.addEventListener('click', () => {
    openOrderReservationModal(selectedQty);
  });

  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    const total = calculateCartCount(cart) || 1;
    openOrderReservationModal(total);
  });

  // Footer info modal triggers
  document.querySelectorAll('[data-policy]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-policy');
      const data = key ? POLICY_COPY[key] : null;
      if (!data) return;
      openModal(
        data.title,
        `<div class="modal-body-text">${data.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>`
      );
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
  });

  renderCart();
}
