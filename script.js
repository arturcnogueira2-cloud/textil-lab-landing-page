(() => {
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const leadForm = document.getElementById('leadForm');
  const formStatus = document.getElementById('formStatus');

  // Mobile menu
  menuBtn?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '×' : '☰';
  });

  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }));

  // Reveal animation
  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Form -> WhatsApp
  const clean = (v='') => v.trim();
  const value = (fd, name) => clean(String(fd.get(name) || ''));

  leadForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    if (!leadForm.reportValidity()) return;

    const fd = new FormData(leadForm);
    const text = [
      'Olá, Têxtil Lab! Quero solicitar um orçamento.',
      '',
      `Nome: ${value(fd,'nome')}`,
      `Marca / loja: ${value(fd,'marca')}`,
      `WhatsApp: ${value(fd,'whatsapp')}`,
      `Cidade / UF: ${value(fd,'cidade') || 'Não informado'}`,
      `Produto: ${value(fd,'produto')}`,
      `Quantidade: ${value(fd,'quantidade')}`,
      `Necessidade: ${value(fd,'necessidade')}`,
      `Detalhes: ${value(fd,'mensagem') || 'Não informado'}`,
      '',
      'Origem: Landing Page Têxtil Lab'
    ].join('\n');

    const number = String(window.TEXTIL_LAB_CONFIG?.WHATSAPP_NUMBER || '').replace(/\D/g,'');

    if (number) {
      const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
      formStatus.classList.add('success');
      formStatus.textContent = 'Briefing montado. Abrindo o WhatsApp…';
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    // Demo fallback if no business number configured
    try {
      await navigator.clipboard.writeText(text);
      formStatus.classList.add('success');
      formStatus.textContent = 'Modo demonstração: briefing copiado. Configure o número comercial em config.js para abrir o WhatsApp automaticamente.';
    } catch {
      formStatus.classList.add('error');
      formStatus.textContent = 'Configure o número comercial em config.js antes da publicação para habilitar o envio pelo WhatsApp.';
    }
  });
})();