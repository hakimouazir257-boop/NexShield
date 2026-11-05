(function () {
  // Mobile menu
  var links = document.querySelector('.links'), burger = document.querySelector('.burger');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); });

  // Active section indicator
  var anchors = [].slice.call(document.querySelectorAll('.links a'));
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) anchors.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  anchors.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });

  // Terminal (interactive UI only: it does not scan or access any system)
  var out = document.getElementById('out'), input = document.getElementById('cmd'), term = document.getElementById('term');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, history = [], hi = 0, busy = false;
  var go = function (id) { document.getElementById(id).scrollIntoView(); };
  var cmds = {
    help: 'Available commands:\n  help          List commands\n  about         About NexShield\n  capabilities  Security capability categories\n  services      Service areas\n  projects      Open the projects section\n  contact       Open the contact section\n  clear         Clear the terminal',
    about: 'NexShield is an emerging cybersecurity initiative focused on website security, web application assessment, vulnerability analysis, and secure development.',
    capabilities: '[01] WEBSITE SECURITY\n[02] WEB APPLICATION SECURITY\n[03] SECURITY ASSESSMENT & ANALYSIS',
    services: '- Website Security Assessment\n- Web Application Security Testing\n- Vulnerability Assessment\n- Security Reporting\n- Secure Development',
    projects: function () { go('projects'); return 'Opening projects...'; },
    contact: function () { go('contact'); return 'Opening contact section...'; }
  };
  function print(text, cls) {
    var line = document.createElement('div'); if (cls) line.className = cls; out.appendChild(line);
    if (reduce) { line.textContent = text; out.scrollTop = out.scrollHeight; return Promise.resolve(); }
    return new Promise(function (done) {
      var i = 0; (function tick() {
        line.textContent = text.slice(0, i += 3); out.scrollTop = out.scrollHeight;
        i < text.length ? setTimeout(tick, 8) : done();
      })();
    });
  }
  function run(raw) {
    var c = raw.trim().toLowerCase(); if (!c) return;
    history.push(c); hi = history.length;
    if (c === 'clear') { out.textContent = ''; return; }
    print('nexshield:~$ ' + raw, 'c');
    var r = cmds[c]; if (typeof r === 'function') r = r();
    busy = true;
    (r ? print(r) : print("Command not found: '" + c + "'. Type 'help' to list commands.")).then(function () { busy = false; });
  }
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !busy) { run(input.value); input.value = ''; }
    else if (e.key === 'ArrowUp' && history.length) { hi = Math.max(0, hi - 1); input.value = history[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown' && history.length) { hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; e.preventDefault(); }
  });
  term.addEventListener('click', function () { input.focus(); });
  print("Welcome to NexShield.\nType 'help' to explore available commands.");

  // Contact form: client-side validation only, no backend connected
  var form = document.getElementById('form'), status = document.getElementById('fstatus');
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var ok = true;
    [].forEach.call(form.elements, function (f) {
      if (!f.name) return;
      var msg = '', v = f.value.trim();
      if (!v) msg = 'This field is required.';
      else if (f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address.';
      else if (f.name === 'message' && v.length < 10) msg = 'Write at least 10 characters.';
      form.querySelector('[data-for="' + f.name + '"]').textContent = msg;
      if (msg) ok = false;
    });
    // TODO: connect a backend (e.g. POST /contact) here. Nothing is sent until then.
    status.textContent = ok ? 'Form is valid, but no backend is connected yet, so your message was NOT sent.' : 'Fix the highlighted fields.';
  });
})();
