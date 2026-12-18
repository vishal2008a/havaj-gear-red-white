/**
 * Havaj Gears — Dedicated Contact Page Controller & Validation Logic
 * Exports pure form validation & preset helpers for unit testing.
 */

export const CONTACT_INQUIRIES_KEY = 'havaj_contact_inquiries_v1';

export const CONTACT_TOPICS = [
  'Drop 001 — Havaj Backpack',
  'Upcoming Drops (002–007)',
  'Gym & Team Wholesale',
  'Press & Fighter Partnerships',
  'General Support',
];

export function normalizeTopic(topic) {
  const clean = String(topic || '').trim();
  return CONTACT_TOPICS.includes(clean) ? clean : CONTACT_TOPICS[0];
}

export function validateContactForm({
  name = '',
  email = '',
  topic = '',
  message = '',
} = {}) {
  const trimmedName = String(name).trim();
  const trimmedEmail = String(email).trim();
  const trimmedTopic = normalizeTopic(topic);
  const trimmedMessage = String(message).trim();

  if (trimmedName.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (trimmedMessage.length < 10) {
    return { valid: false, error: 'Please include a message of at least 10 characters.' };
  }

  return {
    valid: true,
    error: '',
    payload: {
      name: trimmedName,
      email: trimmedEmail,
      topic: trimmedTopic,
      message: trimmedMessage,
    },
  };
}

export function initContactPage() {
  const form = document.getElementById('contact-form');
  const topicSelect = document.getElementById('contact-topic');
  const errorEl = document.getElementById('contact-form-error');
  const formPanel = document.getElementById('contact-form-panel');
  const confirmationPanel = document.getElementById('contact-confirmation-panel');
  const refEl = document.getElementById('contact-ref-code');
  const summaryEl = document.getElementById('contact-confirm-summary');
  const resetBtn = document.getElementById('contact-reset-btn');
  const topicBtns = document.querySelectorAll('[data-topic-preset]');
  const copyEmailBtn = document.getElementById('copy-support-email-btn');
  const copyFeedback = document.getElementById('copy-email-feedback');
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  // Topic preset buttons
  topicBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-topic-preset');
      const normalized = normalizeTopic(preset);
      if (topicSelect) {
        topicSelect.value = normalized;
      }
      topicBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      document.getElementById('contact-name')?.focus();
    });
  });

  if (topicSelect) {
    topicSelect.addEventListener('change', () => {
      const current = topicSelect.value;
      topicBtns.forEach((btn) => {
        const active = btn.getAttribute('data-topic-preset') === current;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    });
  }

  // Copy support email button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'support@havajgears.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        }
        if (copyFeedback) copyFeedback.textContent = 'Copied support@havajgears.com';
      } catch {
        if (copyFeedback) copyFeedback.textContent = email;
      }
      window.setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = '';
      }, 2800);
    });
  }

  // FAQ accordion toggles
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // Contact form submission
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const validation = validateContactForm({
        name: String(formData.get('name') || ''),
        email: String(formData.get('email') || ''),
        topic: String(formData.get('topic') || ''),
        message: String(formData.get('message') || ''),
      });

      if (!validation.valid) {
        if (errorEl) {
          errorEl.textContent = validation.error;
          errorEl.hidden = false;
        }
        return;
      }

      if (errorEl) errorEl.hidden = true;
      const refCode = `HG-MSG-${String(Date.now()).slice(-4)}`;

      try {
        const existingRaw = window.localStorage.getItem(CONTACT_INQUIRIES_KEY);
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        const list = Array.isArray(existing) ? existing : [];
        list.unshift({
          ref: refCode,
          ...validation.payload,
          orderRef: String(formData.get('orderRef') || '').trim(),
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem(CONTACT_INQUIRIES_KEY, JSON.stringify(list.slice(0, 10)));
      } catch {
        // Ignore storage failures
      }

      if (refEl) refEl.textContent = refCode;
      if (summaryEl) {
        summaryEl.textContent = `Received your "${validation.payload.topic}" inquiry from ${validation.payload.email}. Our support team typically replies within 24 hours.`;
      }
      if (formPanel) formPanel.hidden = true;
      if (confirmationPanel) confirmationPanel.hidden = false;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form?.reset();
      if (errorEl) errorEl.hidden = true;
      if (confirmationPanel) confirmationPanel.hidden = true;
      if (formPanel) formPanel.hidden = false;
      document.getElementById('contact-name')?.focus();
    });
  }
}
