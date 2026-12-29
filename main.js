const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

if (menu && navigation) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    menu.querySelector('b').textContent = open ? 'Close menu' : 'Open menu';
  });

  navigation.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navigation.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.querySelector('b').textContent = 'Open menu';
    });
  });
}

document.querySelectorAll('[data-interest]').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('#interest').value = a.dataset.interest;
  });
});

const form = document.querySelector('#briefing-form');

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const button = form.querySelector('[type=submit]');
    const result = document.querySelector('#result');

    button.disabled = true;
    result.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) throw new Error();

      form.reset();
      result.textContent = 'Thank you. Your briefing request has been sent.';
    } catch {
      result.textContent = 'Your request could not be sent. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}

document.querySelectorAll('.said button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.said button').forEach(x => {
      x.setAttribute('aria-pressed', String(x === b));
    });

    const a = b.dataset.v.split('|');

    document.querySelectorAll('.resolved dd').forEach((d, i) => {
      d.textContent = a[i];
    });
  });
});

// On phones, show the result directly under the selected step.
const panel = document.querySelector('.resolved');

if (panel) {
  const narrow = window.matchMedia('(max-width: 760px)');
  const home = panel.parentNode;
  const next = panel.nextElementSibling;
  const place = () => {
    const selected = document.querySelector('.said button[aria-pressed="true"]');
    if (narrow.matches && selected) selected.after(panel);
    else home.insertBefore(panel, next);
  };

  // Move the panel before its text is updated by the click handler above.
  document.querySelectorAll('.said button').forEach(b => {
    b.addEventListener('click', () => {
      place();
      if (narrow.matches) b.scrollIntoView({ block: 'start' });
    });
  });
  narrow.addEventListener('change', place);
  place();
}