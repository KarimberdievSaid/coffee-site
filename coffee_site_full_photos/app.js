(function(){
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-mobile-menu]');
  if(burger && menu){
    burger.addEventListener('click', () => {
      const open = menu.getAttribute('data-open') === 'true';
      menu.setAttribute('data-open', String(!open));
      burger.setAttribute('aria-expanded', String(!open));
      menu.style.display = open ? 'none' : 'block';
    });
    // default closed
    menu.style.display = 'none';
    menu.setAttribute('data-open','false');
    burger.setAttribute('aria-expanded','false');
  }

  // Menu filters (menu.html only)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-cat]');
  if(filterButtons.length && items.length){
    const setActive = (cat) => {
      filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      items.forEach(it => {
        const show = (cat === 'all') || it.dataset.cat.split(',').includes(cat);
        it.style.display = show ? '' : 'none';
      });
    };
    filterButtons.forEach(b => b.addEventListener('click', () => setActive(b.dataset.filter)));
    setActive('all');
  }

  // Fake form submit
  const form = document.querySelector('form[data-contact-form]');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if(btn){
        const old = btn.textContent;
        btn.textContent = 'Отправлено ✔';
        btn.disabled = true;
        setTimeout(()=>{ btn.textContent = old; btn.disabled = false; form.reset(); }, 2200);
      }
    });
  }
})();