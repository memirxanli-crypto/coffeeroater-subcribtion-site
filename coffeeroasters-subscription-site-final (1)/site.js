const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header .nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
    menuButton.querySelector('img').src = isOpen ? 'assets/shared/mobile/icon-hamburger.svg' : 'assets/shared/mobile/icon-close.svg';
  });
}

const form = document.querySelector('#plan-form');
if (form) {
  const formValue = name => form.querySelector(`input[name="${name}"]:checked`)?.value;
  const prices = {
    '250g': {'Every week': 7.2, 'Every 2 weeks': 9.6, 'Every month': 12},
    '500g': {'Every week': 13, 'Every 2 weeks': 17.5, 'Every month': 22},
    '1000g': {'Every week': 22, 'Every 2 weeks': 32, 'Every month': 42}
  };
  const frequencies = {'Every week': 4, 'Every 2 weeks': 2, 'Every month': 1};
  const money = value => `$${value.toFixed(2)}`;
  const summary = document.querySelector('#summary-text');
  const grindGroup = document.querySelector('#grind');
  const option = (value, phrase = value) => `<b>${phrase}</b>`;
  function sentence() {
    const drink = formValue('drink');
    const bean = formValue('bean');
    const quantity = formValue('quantity');
    const grind = formValue('grind');
    const delivery = formValue('delivery');
    const usingCapsules = drink === 'Capsule';
    const drinkText = usingCapsules ? `using ${option('Capsules')}` : `as ${option(drink)}`;
    const grindText = usingCapsules ? '' : ` ground ala ${option(grind)}`;
    return `“I drink my coffee ${drinkText}, with a ${option(bean)} type of bean. ${option(quantity)}${grindText}, sent to me ${option(delivery)}.”`;
  }
  function update() {
    const drink = formValue('drink');
    const isCapsule = drink === 'Capsule';
    grindGroup.classList.toggle('disabled', isCapsule);
    grindGroup.querySelector('.group-heading').disabled = isCapsule;
    grindGroup.querySelectorAll('input').forEach(input => input.disabled = isCapsule);
    summary.innerHTML = sentence();
    const quantity = formValue('quantity');
    const delivery = formValue('delivery');
    const unitPrice = prices[quantity][delivery];
    document.querySelectorAll('.price-copy').forEach((el, index) => {
      const freq = ['Every week', 'Every 2 weeks', 'Every month'][index];
      const shipping = freq === 'Every week' ? 'first-class' : 'priority';
      el.textContent = `${money(prices[quantity][freq])} per shipment. Includes free ${shipping} shipping.`;
    });
    const dialog = document.querySelector('.order-dialog');
    if (dialog) {
      dialog.querySelector('.dialog-quote').innerHTML = sentence();
      dialog.querySelector('.monthly-price').textContent = `${money(unitPrice * frequencies[delivery])}/month`;
    }
  }
  form.addEventListener('change', update);
  update();
  document.querySelectorAll('.group-heading').forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.closest('.choice-group').classList.toggle('collapsed', expanded);
  }));
  const dialog = document.querySelector('.order-dialog');
  document.querySelector('.submit-plan')?.addEventListener('click', () => dialog?.showModal());
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
}
