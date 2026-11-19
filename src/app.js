(function () {
  "use strict";
  var doc = document.documentElement;
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fino = window.matchMedia("(pointer: fine)").matches;
  var vh = window.innerHeight;

  // entrada do título (palavras subindo com atraso)
  document.querySelectorAll("[data-rise]").forEach(function (el, i) { el.style.setProperty("--k", i); });
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add("pronto"); }); });

  // contorno do logo se desenhando
  var mk = document.querySelector(".hero-mk");
  if (mk) {
    if (reduz) mk.style.setProperty("--draw", 1);
    else {
      var t0 = performance.now();
      (function draw(t) {
        var k = Math.min((t - t0) / 1800, 1);
        mk.style.setProperty("--draw", (1 - Math.pow(1 - k, 3)).toFixed(4));
        if (k < 1) requestAnimationFrame(draw);
      })(t0);
    }
  }

  // elementos que surgem ao entrar na tela
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.setAttribute("data-vis", ""); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  document.querySelectorAll("[data-in]").forEach(function (el) { io ? io.observe(el) : el.setAttribute("data-vis", ""); });

  // frase com palavras que acendem
  var frase = document.querySelector("[data-palavras]");
  var palavras = [];
  if (frase) {
    var txt = frase.textContent.trim().split(/\s+/);
    var destaque = { "casa": 1, "forte": 1, "tem.": 1, "na": 0 };
    frase.innerHTML = "";
    txt.forEach(function (w, i) {
      var s = document.createElement("span");
      s.textContent = w + " ";
      if (i >= txt.length - 4 && w.toLowerCase() in destaque) s.className = "dest";
      frase.appendChild(s);
      palavras.push(s);
    });
  }

  // trilho horizontal
  var trilho = document.querySelector("[data-rail]");
  var pista = document.querySelector("[data-pista]");
  function medeTrilho() {
    if (!trilho || !pista) return;
    var px = Math.max(pista.scrollWidth - window.innerWidth + 20, 0);
    trilho.style.setProperty("--railpx", px + "px");
    trilho.style.setProperty("--rail", px + "px");
  }
  medeTrilho();

  var secoes = Array.prototype.slice.call(document.querySelectorAll("[data-scroll]"));
  var mapas = Array.prototype.slice.call(document.querySelectorAll(".mapa"));
  var nav = document.querySelector("[data-nav]");
  var mq = document.querySelector(".mq-trilho");
  var mqBox = document.querySelector("[data-marquee]");
  var mqX = 0, mqW = 0, ultY = window.scrollY, vel = 0, navY = window.scrollY;
  if (mq) mqW = mq.scrollWidth / 2;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function quadro() {
    var y = window.scrollY;
    var dy = y - ultY; ultY = y;
    vel += (dy - vel) * 0.12;

    secoes.forEach(function (s) {
      var r = s.getBoundingClientRect();
      var p;
      if (s.classList.contains("mapa")) p = clamp((vh - r.top) / (vh * 0.9));
      else p = clamp(-r.top / Math.max(r.height - vh, 1));
      if (s._p !== p) {
        s._p = p;
        s.style.setProperty("--p", p.toFixed(4));
        if (s.classList.contains("mapa")) s.style.setProperty("--draw", clamp((p - 0.25) * 1.6).toFixed(3));
        if (s.classList.contains("frase")) {
          var n = Math.round(p * 1.25 * palavras.length);
          palavras.forEach(function (w, i) { if (i < n) w.setAttribute("data-on", ""); else w.removeAttribute("data-on"); });
        }
      }
    });

    if (mq && !reduz) {
      mqX -= 0.6 + Math.min(Math.abs(vel) * 0.35, 14);
      if (mqX <= -mqW) mqX += mqW;
      mq.style.transform = "translate3d(" + mqX.toFixed(1) + "px,0,0)";
      mqBox.style.setProperty("--skew", Math.max(-3, Math.min(3, vel * 0.08)).toFixed(2));
    }

    if (nav) {
      if (y > navY + 8 && y > 300) { nav.setAttribute("data-oculta", ""); navY = y; }
      else if (y < navY - 8 || y < 120) { nav.removeAttribute("data-oculta"); navY = y; }
    }
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  window.addEventListener("resize", function () { vh = window.innerHeight; medeTrilho(); if (mq) mqW = mq.scrollWidth / 2; });

  // parallax com o mouse no hero
  var heroS = document.querySelector(".hero-sticky");
  if (heroS && fino && !reduz) {
    heroS.addEventListener("pointermove", function (e) {
      var r = heroS.getBoundingClientRect();
      heroS.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      heroS.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }

  // inclinação 3D dos cards
  if (fino && !reduz) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--tx", (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + "deg");
        el.style.setProperty("--ty", (((e.clientY - r.top) / r.height - 0.5) * -8).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () { el.style.setProperty("--tx", "0deg"); el.style.setProperty("--ty", "0deg"); });
    });
  }

  // menu do WhatsApp (escolher a loja)
  var zm = document.getElementById("zapmenu");
  var zmAbre = null;
  function zmSet(abrir, origem) {
    if (!zm) return;
    zm.hidden = !abrir;
    document.querySelectorAll("[data-zap-abrir]").forEach(function (b) { b.setAttribute("aria-expanded", abrir ? "true" : "false"); });
    if (abrir) { zmAbre = origem || null; var f = zm.querySelector("a"); if (f) f.focus(); }
    else if (zmAbre) { zmAbre.focus(); zmAbre = null; }
  }
  document.querySelectorAll("[data-zap-abrir]").forEach(function (b) { b.addEventListener("click", function () { zmSet(zm.hidden, b); }); });
  if (zm) {
    zm.addEventListener("click", function (e) { if (e.target === zm || e.target.closest("[data-zap-fechar]")) zmSet(false); });
    zm.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setTimeout(function () { zmSet(false); }, 300); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !zm.hidden) zmSet(false); });
  }

  // aberto agora? (horário de Brasília)
  function agoraBR() {
    try {
      var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { d: dias[o.weekday], m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { return null; }
  }
  var min = function (s) { var x = s.split(":"); return +x[0] * 60 + +x[1]; };
  var hTxt = function (s) { return s.replace(":00", "h").replace(/^0/, ""); };
  function status() {
    var n = agoraBR(); if (!n) return;
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var hs = JSON.parse(el.getAttribute("data-status"));
      var doDia = function (d) { for (var i = 0; i < hs.length; i++) { if ((hs[i][0] === "1-5" && d >= 1 && d <= 5) || (hs[i][0] === "6" && d === 6)) return hs[i]; } return null; };
      var hoje = doDia(n.d), txt, aberto = false;
      if (hoje && n.m >= min(hoje[1]) && n.m < min(hoje[2])) { aberto = true; txt = "Aberto agora · fecha às " + hTxt(hoje[2]); }
      else if (hoje && n.m < min(hoje[1])) txt = "Fechado · abre hoje às " + hTxt(hoje[1]);
      else {
        for (var k = 1; k <= 7; k++) { var dd = (n.d + k) % 7, x = doDia(dd); if (x) { txt = "Fechado · abre " + (k === 1 ? "amanhã" : ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][dd]) + " às " + hTxt(x[1]); break; } }
      }
      el.textContent = txt || "";
      if (aberto) el.setAttribute("data-aberto", ""); else el.removeAttribute("data-aberto");
    });
  }
  status(); setInterval(status, 60000);

  // busca "o que você precisa?"
  var form = document.querySelector("[data-busca]");
  var dadosEl = document.getElementById("busca-dados");
  if (form && dadosEl) {
    var D = JSON.parse(dadosEl.textContent);
    var inp = form.querySelector("input");
    var res = form.querySelector("[data-res]");
    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); };
    D.linhas.forEach(function (x) { x._k = x.k.map(norm); });
    D.lojas.forEach(function (x) { x._k = x.k.map(norm); });
    var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var pont = function (x, q, termos) {
      var sc = 0;
      x._k.forEach(function (k) {
        if (k === q) sc += 10;
        else if (k.indexOf(q) === 0) sc += 6;
        else if (k.indexOf(q) > -1) sc += 4;
        termos.forEach(function (t) { if (t.length > 2 && k.indexOf(t) > -1) sc += 1; });
      });
      return sc;
    };
    var mostra = function () {
      var q = norm(inp.value);
      if (q.length < 2) { res.hidden = true; return; }
      var termos = q.split(" ");
      var ls = D.linhas.map(function (x) { return { x: x, s: pont(x, q, termos) }; }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; }); ls = ls.filter(function (o) { return o.s >= ls[0].s * 0.4; }).slice(0, 4);
      var lj = D.lojas.map(function (x) { return { x: x, s: pont(x, q, termos) }; }).filter(function (o) { return o.s > 0; }).slice(0, 2);
      var h = "";
      ls.forEach(function (o) {
        h += '<a href="' + o.x.u + '"><b>' + esc(o.x.n) + "</b><small>" + "<span>Nas duas lojas</span>" + (o.x.e ? "<span>Especialidade: Loja " + o.x.e + "</span>" : "") + "</small></a>";
      });
      lj.forEach(function (o) { h += '<a href="' + o.x.u + '"><b>' + esc(o.x.n) + "</b><small><span>Endereço e horário</span></small></a>"; });
      var msg = "Olá! Vim pelo site. Vocês têm " + inp.value.trim() + "?";
      if (!h) h = '<p class="vazio">Não achamos “' + esc(inp.value.trim()) + '” na lista do site, mas a loja tem muito mais. Pergunte:</p>';
      D.zaps.forEach(function (z) { h += '<a class="zap-res" href="' + z.u + encodeURIComponent(msg) + '" target="_blank" rel="noopener"><b>Perguntar no WhatsApp da Loja ' + z.id + '</b><small><span>' + z.t + '</span></small></a>'; });
      res.innerHTML = h;
      res.hidden = false;
    };
    inp.addEventListener("input", mostra);
    inp.addEventListener("focus", mostra);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var a = res.querySelector("a");
      if (a) { if (a.target === "_blank") window.open(a.href, "_blank", "noopener"); else location.href = a.href; }
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) res.hidden = true; });
    inp.addEventListener("keydown", function (e) { if (e.key === "Escape") { res.hidden = true; inp.blur(); } });
  }
})();
