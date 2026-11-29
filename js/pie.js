/* amable · pie: letras que responden al cursor y ventana «Cuéntanos tu caso» */
(() => {
  const d = document, en = d.documentElement.lang.toLowerCase().startsWith('en');
  const calma = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const pie = d.querySelector('footer.pie26'), marca = pie && pie.querySelector('.pie-marca');
  if (marca) {
    pie.classList.add('pie-on');
    if ('IntersectionObserver' in window) {
      const vm = new IntersectionObserver((es) => { if (es[0].isIntersecting) { marca.classList.add('en'); vm.disconnect(); } }, { threshold: .2 });
      vm.observe(marca);
    } else marca.classList.add('en');
    if (fino && !calma) {
      const ls = [...marca.querySelectorAll('b,i')];
      marca.addEventListener('pointermove', (e) => ls.forEach((l) => {
        const r = l.getBoundingClientRect(), dist = Math.abs(e.clientX - (r.left + r.width / 2));
        const f = Math.min(1, Math.max(0, 1 - dist / (r.width * 1.6 + 60)));
        l.style.transform = 'translateY(' + (-f * f * 9).toFixed(2) + '%)';
      }), { passive: true });
      marca.addEventListener('pointerleave', () => ls.forEach((l) => { l.style.transform = ''; }));
    }
  }

  /* ventana de contacto: sustituye al viaje a la portada */
  const T = en ? {
    h: 'Tell us about your case', lead: 'Tell us what you want to improve and we’ll reply as soon as we can.',
    q: 'What are you looking for?', o: [['Web, marca o reservas', 'Website, brand or bookings'], ['Automatizar o software a medida', 'Automation or software'], ['Aún no lo sé', 'Not sure yet']],
    neg: 'Your business or company', mej: 'What do you want to improve?', via: 'How would you like us to reply?', mail: 'Email', tel: 'Phone',
    cl: 'Your email', tl: 'Your phone', ph: 'name@business.com', tph: '+44 7700 900000', priv: 'Privacy information', privu: '/en/privacy',
    send: 'Send', sending: 'Sending…', book: 'Or book 15 minutes', close: 'Close',
    eFill: 'Please fill in all three fields.', eMail: 'Please enter a valid email.', eTel: 'Please enter a valid phone number, with the country code.',
    fail: 'It couldn’t be sent. Try again or book 15 minutes.', ok: 'We’ve got your message', ok2: 'We’ll reply as soon as we can.'
  } : {
    h: 'Cuéntanos tu caso', lead: 'Dinos qué quieres mejorar y te contestamos lo antes posible.',
    q: 'Qué buscas', o: [['Web, marca o reservas', 'Web, marca o reservas'], ['Automatizar o software a medida', 'Automatizar o software'], ['Aún no lo sé', 'Aún no lo sé']],
    neg: 'Tu negocio o empresa', mej: 'Qué quieres mejorar', via: 'Cómo prefieres que te respondamos', mail: 'Email', tel: 'Teléfono',
    cl: 'Tu email', tl: 'Tu teléfono', ph: 'nombre@negocio.es', tph: '+34 600 000 000', priv: 'Información de privacidad', privu: '/privacidad',
    send: 'Enviar', sending: 'Enviando…', book: 'O reserva 15 minutos', close: 'Cerrar',
    eFill: 'Rellena los tres campos, por favor.', eMail: 'Escribe un email válido, por favor.', eTel: 'Escribe un teléfono válido, con prefijo si no es español.',
    fail: 'No se ha podido enviar. Inténtalo otra vez o reserva 15 minutos.', ok: 'Hemos recibido tu consulta', ok2: 'Te contestamos lo antes posible.'
  };
  const ENVIO = 'https://script.google.com/macros/s/AKfycbyzG0kePIy7Br2kr5oX7gncFMFjbJXAxXtv6JI6gpeqZ8cgGsO2_MjK0cDdbmXMshV0/exec';
  const CITA = 'https://calendar.app.google/tx5x6KwxiNUhJSyn9';
  let dlg = null;
  const crea = () => {
    dlg = d.createElement('dialog'); dlg.className = 'mc'; dlg.setAttribute('aria-labelledby', 'mc-h');
    dlg.innerHTML = '<div class="mc-in"><button type="button" class="mc-x" aria-label="' + T.close + '">×</button><h2 id="mc-h">' + T.h + '</h2><p class="mc-lead">' + T.lead + '</p>' +
      '<form novalidate><input class="hp" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<fieldset><legend>' + T.q + '</legend><div class="mc-v">' + T.o.map((o, i) => '<label><input type="radio" name="busca" value="' + o[0] + '"' + (i ? '' : ' checked') + '><span>' + o[1] + '</span></label>').join('') + '</div></fieldset>' +
      '<label class="mc-f"><span>' + T.neg + '</span><input name="negocio" required autocomplete="organization"></label>' +
      '<label class="mc-f"><span>' + T.mej + '</span><textarea name="mejora" rows="3" required></textarea></label>' +
      '<fieldset><legend>' + T.via + '</legend><div class="mc-v"><label><input type="radio" name="via" value="email" checked><span>' + T.mail + '</span></label><label><input type="radio" name="via" value="tel"><span>' + T.tel + '</span></label></div></fieldset>' +
      '<label class="mc-f"><span class="mc-cl">' + T.cl + '</span><input name="contacto" type="email" inputmode="email" autocomplete="email" placeholder="' + T.ph + '" required></label>' +
      '<p class="mc-priv"><a href="' + T.privu + '" target="_blank" rel="noopener">' + T.priv + '</a></p>' +
      '<div class="mc-b"><button class="mc-send" type="submit">' + T.send + '</button><a href="' + CITA + '" target="_blank" rel="noopener">' + T.book + '</a></div>' +
      '<p class="mc-err" hidden role="alert"></p></form></div>';
    d.body.append(dlg);
    const f = dlg.querySelector('form'), err = dlg.querySelector('.mc-err'), b = dlg.querySelector('.mc-send'), ci = f.elements.contacto;
    dlg.querySelector('.mc-x').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    f.querySelectorAll('input[name=via]').forEach((r) => r.addEventListener('change', () => {
      const t = r.value === 'tel'; dlg.querySelector('.mc-cl').textContent = t ? T.tl : T.cl;
      ci.type = t ? 'tel' : 'email'; ci.inputMode = t ? 'tel' : 'email'; ci.autocomplete = t ? 'tel' : 'email'; ci.placeholder = t ? T.tph : T.ph; ci.value = ''; err.hidden = true;
    }));
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); err.hidden = true;
      const v = (k) => f.elements[k].value.trim();
      if (!v('negocio') || !v('mejora') || !v('contacto')) { err.textContent = T.eFill; err.hidden = false; return; }
      const ct = v('contacto'), esTel = f.elements.via.value === 'tel';
      if (esTel ? !/^\+?\d{9,15}$/.test(ct.replace(/[\s().-]/g, '')) : !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(ct)) { err.textContent = esTel ? T.eTel : T.eMail; err.hidden = false; return; }
      b.disabled = true; b.textContent = T.sending;
      try {
        const r = await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ origen: 'Formulario amable', sector: 'Ventana · ' + location.pathname, negocio: v('negocio'), mensaje: '[' + f.elements.busca.value + '] ' + v('mejora'), contacto: ct, web: v('web') }) });
        const j = await r.json(); if (!j.ok) throw 0;
        f.innerHTML = '<p class="mc-ok">' + T.ok + '</p><p class="mc-lead" style="margin:0">' + T.ok2 + '</p>';
        try { if (localStorage.getItem('amable-analytics-consent') === 'granted') (window.dataLayer = window.dataLayer || []).push({ event: 'generate_lead', form_id: 'ventana', page_language: en ? 'en' : 'es' }); } catch (_) {}
      } catch (x) { b.disabled = false; b.textContent = T.send; err.textContent = T.fail; err.hidden = false; }
    });
  };
  const enPortada = /^\/(en\/?)?(index(\.html)?)?$/.test(location.pathname);
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="/#contacto"],a[href="/en/#contacto"],[data-contacto]');
    if (!a || enPortada || !('showModal' in HTMLDialogElement.prototype)) return;
    e.preventDefault();
    if (!dlg) crea();
    if (!dlg.open) dlg.showModal();
    const n = dlg.querySelector('input[name=negocio]'); if (n) n.focus();
  });
})();
