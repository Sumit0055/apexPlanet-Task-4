    // ---------- UTIL: helpers ----------
    const $ = sel => document.querySelector(sel);
    const $$ = sel => Array.from(document.querySelectorAll(sel));

    // Year
    $('#year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const burger = $('#hamburger');
    const menu = $('#menu');
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    // Close menu on link click (mobile)
    $$('.navlink').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

    // Active link on scroll
    const sections = ['home','about','education','contact'].map(id => document.getElementById(id));
    const navLinks = $$('.navlink');
    const setActive = id => {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    };
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ setActive(entry.target.id); }
      });
    },{root:null, threshold:0.6});
    sections.forEach(sec=>observer.observe(sec));

    // Theme toggle (persist)
    const themeBtn = $('#themeBtn');
    const applyTheme = (mode) => {
      if(mode === 'light'){ document.body.classList.add('light'); }
      else { document.body.classList.remove('light'); }
      localStorage.setItem('theme', mode);
    };
    applyTheme(localStorage.getItem('theme') || 'dark');
    themeBtn.addEventListener('click', ()=>{
      const isLight = document.body.classList.toggle('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // CV Modal controls
    const cvModal = $('#cvModal');
    const openCV = () => { cvModal.classList.add('open'); cvModal.setAttribute('aria-hidden', 'false'); };
    const closeCV = () => { cvModal.classList.remove('open'); cvModal.setAttribute('aria-hidden', 'true'); };
    ['#cvBtn','#cvBtn2','#cvBtn3'].forEach(id=> $(id).addEventListener('click', openCV));
    $('#cvClose').addEventListener('click', closeCV);
    cvModal.addEventListener('click', (e)=>{ if(e.target === cvModal) closeCV(); });
    window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeCV(); });

    // Basic form validation
    const form = $('#contactForm');
    const showError = (field, show=true) => {
      const wrap = field.closest('.field');
      const err = wrap.querySelector('.err');
      if(show){ wrap.classList.add('error'); err.classList.add('show'); }
      else { wrap.classList.remove('error'); err.classList.remove('show'); }
    };

    const validators = {
      name: v => v.trim().length >= 3,
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
      phone: v => v === '' || /^[0-9\s+-]{7,15}$/.test(v),
      subject: v => v.trim().length >= 3,
      message: v => v.trim().length >= 10,
    };

    const fields = ['name','email','phone','subject','message'].map(id=> document.getElementById(id));
    fields.forEach(inp => {
      inp.addEventListener('input', ()=> {
        const ok = validators[inp.id](inp.value);
        showError(inp, !ok);
      });
      inp.addEventListener('blur', ()=> {
        const ok = validators[inp.id](inp.value);
        showError(inp, !ok);
      });
    });

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      let valid = true;
      fields.forEach(inp => {
        const ok = validators[inp.id](inp.value);
        showError(inp, !ok);
        valid = valid && ok;
      });
      const okMsg = document.getElementById('formOk');
      if(valid){
        okMsg.style.display = 'inline-block';
        // Send data to your backend API here (fetch/axios)
        // fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(form)))})
      } else {
        okMsg.style.display = 'none';
        const firstError = form.querySelector('.field.error input, .field.error textarea');
        firstError && firstError.focus();
      }
    });
  