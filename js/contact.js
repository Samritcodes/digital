/* ==========================================================================
   SARGNEXUS Digital — Contact Form Validation + Endpoint POST / WhatsApp / Email
   partners@sargnexus.digital | wa.me/918763585769
   ========================================================================== */

// TODO(owner): Paste your Formspree or Web3Forms endpoint URL below (leave empty to show fallback links).
const FORM_ENDPOINT = '';

export function initContact() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  const chips = [...form.querySelectorAll('.schip')];
  const errBox = form.querySelector('[data-form-err]');
  const statusBox = form.querySelector('[data-form-status]');
  const btnSubmit = form.querySelector('[data-send-submit]');
  const linkEmail = form.querySelector('[data-send-email]');
  const btnWa = form.querySelector('[data-send-wa]');

  if (!FORM_ENDPOINT) {
    if (btnSubmit) btnSubmit.hidden = true;
    if (linkEmail) {
      linkEmail.className = 'cform__btn cform__btn--primary';
      linkEmail.textContent = 'Send via Email →';
    }
  }

  const showFallbackError = (prefix, body) => {
    const waHref = `https://wa.me/918763585769?text=${encodeURIComponent(body || 'Hi SARGNEXUS Digital, I would like to discuss a project.')}`;
    const mailHref = `mailto:partners@sargnexus.digital?subject=${encodeURIComponent('New Project Inquiry')}&body=${encodeURIComponent(body || '')}`;
    errBox.innerHTML = `${prefix} You can still reach us via <a href="${waHref}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${mailHref}">email (partners@sargnexus.digital)</a>.`;
  };

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
      chip.setAttribute('aria-pressed', String(chip.classList.contains('is-selected')));
    });
  });

  // Clear field errors live as soon as the user edits the field
  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('input', () => {
      const field = input.closest('.cform__field');
      if (field && field.classList.contains('is-error') && input.value.trim()) {
        field.classList.remove('is-error');
        if (!form.querySelector('.cform__field.is-error')) errBox.textContent = '';
      }
    });
  });

  function collect() {
    const name = form.elements.name.value.trim();
    const company = form.elements.company.value.trim();
    const contact = form.elements.contact.value.trim();
    const scope = form.elements.scope.value;
    const goals = form.elements.goals.value.trim();
    const services = chips
      .filter(c => c.classList.contains('is-selected'))
      .map(c => c.textContent.trim());

    form.querySelectorAll('.cform__field').forEach(f => f.classList.remove('is-error'));
    errBox.textContent = '';
    if (statusBox) statusBox.textContent = '';

    const missing = [];
    if (!name) {
      form.elements.name.closest('.cform__field').classList.add('is-error');
      missing.push('Name');
    }
    if (!contact) {
      form.elements.contact.closest('.cform__field').classList.add('is-error');
      missing.push('Email or WhatsApp');
    }
    if (missing.length) {
      errBox.textContent = `Please fill in: ${missing.join(', ')}.`;
      return null;
    }

    const lines = [
      `Hi SARGNEXUS Digital,`,
      ``,
      `Name: ${name}`,
      company ? `Company / Brand: ${company}` : null,
      `Contact: ${contact}`,
      `Scope: ${scope}`,
      services.length ? `Services: ${services.join(', ')}` : null,
      goals ? `Goals & Timeline: ${goals}` : null
    ].filter(line => line !== null);

    return {
      payload: { name, company, contact, scope, services, goals },
      subject: `New Inquiry — ${company || name} (${scope})`,
      body: lines.join('\n')
    };
  }

  linkEmail?.addEventListener('click', e => {
    const data = collect();
    if (!data) { e.preventDefault(); return; }
    linkEmail.href = `mailto:partners@sargnexus.digital?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
  });

  btnWa?.addEventListener('click', () => {
    const data = collect();
    if (!data) return;
    const url = `https://wa.me/918763585769?text=${encodeURIComponent(data.body)}`;
    window.open(url, '_blank', 'noopener');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    // Spam honeypot check — silently ignore bots
    if (form.elements._gotcha && form.elements._gotcha.value.trim()) {
      form.reset();
      if (statusBox) statusBox.textContent = 'Thanks! Your inquiry has been received.';
      return;
    }
    const data = collect();
    if (!data) return;

    if (!FORM_ENDPOINT) {
      showFallbackError('Direct form submission is not connected yet.', data.body);
      return;
    }

    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.textContent = 'Sending…';
    }
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data.payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      chips.forEach(c => { c.classList.remove('is-selected'); c.setAttribute('aria-pressed', 'false'); });
      if (statusBox) statusBox.textContent = 'Thanks! Your inquiry has been sent — we will get back to you shortly.';
    } catch {
      showFallbackError('Could not send your inquiry right now.', data.body);
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Send Inquiry →';
      }
    }
  });
}
