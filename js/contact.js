/* ==========================================================================
   SARGNEXUS Digital — Contact Form Validation + Email / WhatsApp Builders
   partners@sargnexus.digital | wa.me/918917237415
   ========================================================================== */

export function initContact() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  const chips = [...form.querySelectorAll('.schip')];
  const errBox = form.querySelector('[data-form-err]');
  const btnEmail = form.querySelector('[data-send-email]');
  const btnWa = form.querySelector('[data-send-wa]');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
      chip.setAttribute('aria-pressed', String(chip.classList.contains('is-selected')));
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
      subject: `New Inquiry — ${company || name} (${scope})`,
      body: lines.join('\n')
    };
  }

  btnEmail?.addEventListener('click', () => {
    const data = collect();
    if (!data) return;
    const url = `mailto:partners@sargnexus.digital?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
    window.location.href = url;
  });

  btnWa?.addEventListener('click', () => {
    const data = collect();
    if (!data) return;
    const url = `https://wa.me/918917237415?text=${encodeURIComponent(data.body)}`;
    window.open(url, '_blank', 'noopener');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    btnEmail?.click();
  });
}
