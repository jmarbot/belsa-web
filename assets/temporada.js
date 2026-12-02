/* BELSA · Decoración de temporada y bono de Navidad
   Cambia solo según la fecha de Madrid; no hace falta volver a subir nada.
     · hasta el 24/12/2026 ............ Navidad
     · 25/12/2026 – 31/12/2026 ........ Fin de año
     · 01/01/2027 – 07/01/2027 ........ Reyes
     · desde el 08/01/2027 ............ web normal (este archivo no hace nada)
   El pop-up del bono sale en la portada una vez por visita mientras dura la campaña.
   Para probar: añade ?temporada=navidad | findeano | reyes | normal a la dirección
   (y &bono=1 para forzar el pop-up). */
(function () {
  'use strict';

  var CAMPANA = [
    { id: 'navidad',  desde: '2026-11-15', hasta: '2026-12-24' },
    { id: 'findeano', desde: '2026-12-25', hasta: '2026-12-31' },
    { id: 'reyes',    desde: '2027-01-01', hasta: '2027-01-07' }
  ];

  var TEXTOS = {
    navidad:  { barra: 'Felices fiestas', saludo: 'Feliz Navidad' },
    findeano: { barra: 'Feliz 2027',      saludo: 'Feliz año nuevo' },
    reyes:    { barra: 'Felices Reyes',   saludo: 'Felices Reyes' }
  };

  var WA = 'https://wa.me/34660433234?text=' + encodeURIComponent(
    'Hola, me interesa el bono de Navidad: hidratación de labios + limpieza facial por 350 €.');

  function hoyMadrid() {
    try {
      // en-CA da el formato AAAA-MM-DD
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
      }).format(new Date());
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }

  var params = new URLSearchParams(location.search);
  var forzada = params.get('temporada');
  var temporada = null;
  if (forzada) {
    temporada = TEXTOS[forzada] ? forzada : null;
  } else {
    var hoy = hoyMadrid();
    for (var i = 0; i < CAMPANA.length; i++) {
      if (hoy >= CAMPANA[i].desde && hoy <= CAMPANA[i].hasta) { temporada = CAMPANA[i].id; break; }
    }
  }
  if (!temporada) return;

  var reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Estilos ---------- */
  var css = '' +
    /* barra superior */
    '.tmp-bar{position:relative;z-index:51;background:#161616;color:#EEE2D3;font-family:var(--sans,"Montserrat",Arial,sans-serif);font-size:11px;letter-spacing:.16em;text-transform:uppercase;text-align:center;padding:9px 16px;line-height:1.5;display:flex;justify-content:center;align-items:center;gap:10px 14px;flex-wrap:wrap}' +
    '.tmp-bar .tmp-star{color:#C4A46C;font-size:10px;letter-spacing:0}' +
    '.tmp-bar b{font-weight:600;color:#fff}' +
    '.tmp-bar button{all:unset;cursor:pointer;color:#C4A46C;border-bottom:1px solid rgba(196,164,108,.6);padding-bottom:1px;font-weight:600}' +
    '.tmp-bar button:hover{color:#fff;border-color:#fff}' +
    '.tmp-bar button:focus-visible{outline:2px solid #C4A46C;outline-offset:3px}' +
    '@media(max-width:600px){.tmp-bar{font-size:10px;letter-spacing:.12em}.tmp-bar .tmp-hide{display:none}}' +
    /* partículas */
    '.tmp-sky{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden}' +
    '.tmp-sky i{position:absolute;top:-24px;display:block;opacity:0;will-change:transform,opacity;animation:tmpFall linear infinite}' +
    '.tmp-navidad .tmp-sky i{border-radius:50%;background:radial-gradient(circle,#fff 0,#fff 35%,rgba(255,255,255,0) 72%);box-shadow:0 0 6px rgba(196,164,108,.35)}' +
    '.tmp-findeano .tmp-sky i{border-radius:1px;background:linear-gradient(135deg,#E6CF9C,#C4A46C 60%,#8A6C38)}' +
    '.tmp-reyes .tmp-sky i{background:#C4A46C;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}' +
    '@keyframes tmpFall{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}10%{opacity:var(--o,.7)}85%{opacity:var(--o,.7)}100%{transform:translate3d(var(--dx,20px),105vh,0) rotate(var(--r,180deg));opacity:0}}' +
    /* Navidad: gorro en el logo y trineo */
    '.tmp-navidad .hdr .logo{position:relative}' +
    '.tmp-hat{position:absolute;left:-9px;top:-11px;width:30px;height:26px;transform:rotate(-20deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.12))}' +
    '.tmp-sleigh{position:fixed;left:0;top:calc(var(--hdr,72px) + 70px);width:230px;height:64px;pointer-events:none;z-index:46;color:#8A6C38;transform:translateX(-260px);animation:tmpSleigh 48s linear 3s infinite}' +
    '.tmp-sleigh svg{width:100%;height:100%;overflow:visible}' +
    '.tmp-sleigh .tmp-legs{animation:tmpGallop .5s ease-in-out infinite alternate;transform-origin:center}' +
    '@keyframes tmpSleigh{0%{transform:translate(-260px,0)}6%{transform:translate(calc(25vw - 115px),-14px)}12%{transform:translate(calc(50vw - 115px),6px)}18%{transform:translate(calc(75vw - 115px),-18px)}24%{transform:translate(calc(100vw + 20px),-30px)}100%{transform:translate(calc(100vw + 20px),-30px)}}' +
    '@keyframes tmpGallop{from{transform:skewX(-6deg)}to{transform:skewX(8deg)}}' +
    '@media(max-width:700px){.tmp-sleigh{width:150px;height:42px;top:calc(var(--hdr,72px) + 40px);animation-duration:40s}.tmp-hat{left:-8px;top:-10px;width:26px;height:22px}}' +
    /* pop-up */
    '.tmp-modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(22,22,22,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .35s ease}' +
    '.tmp-modal.on{opacity:1}' +
    '.tmp-card{position:relative;width:min(440px,100%);max-height:calc(100vh - 40px);overflow:auto;background:#F7F1E8;color:#30302E;border-radius:6px;padding:46px 34px 30px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.28);transform:translateY(14px) scale(.98);transition:transform .45s cubic-bezier(.16,1,.3,1);font-family:var(--sans,"Montserrat",Arial,sans-serif)}' +
    '.tmp-modal.on .tmp-card{transform:none}' +
    '.tmp-card::before{content:"";position:absolute;inset:10px;border:1px solid rgba(196,164,108,.55);border-radius:3px;pointer-events:none}' +
    '.tmp-x{all:unset;position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;cursor:pointer;font-size:26px;line-height:1;color:#30302E;z-index:1}' +
    '.tmp-x:hover{background:rgba(48,48,46,.07)}' +
    '.tmp-x:focus-visible{outline:2px solid #8A6C38;outline-offset:2px}' +
    '.tmp-orn{display:block;margin:0 auto 14px;width:34px;height:34px;color:#C4A46C}' +
    '.tmp-k{display:block;font-size:11px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#8A6C38;margin-bottom:14px}' +
    '.tmp-t{font-family:var(--serif,"Cormorant Garamond",Garamond,serif);font-weight:400;font-size:clamp(28px,7vw,36px);line-height:1.1;color:#161616;margin:0 0 6px;letter-spacing:-.01em}' +
    '.tmp-t em{font-style:italic;color:#8A6C38}' +
    '.tmp-plus{display:block;font-family:var(--serif,"Cormorant Garamond",serif);font-style:italic;font-size:30px;color:#C4A46C;line-height:1;margin:2px 0 4px}' +
    '.tmp-p{font-family:var(--serif,"Cormorant Garamond",serif);font-size:56px;line-height:1;color:#161616;margin:18px 0 6px}' +
    '.tmp-p small{font-size:.5em;margin-left:4px}' +
    '.tmp-s{font-size:13.5px;line-height:1.6;color:#6A635A;margin:0 auto 24px;max-width:30ch}' +
    '.tmp-wa{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;padding:17px 22px;border-radius:999px;background:#161616;color:#F7F1E8;border:1px solid #161616;transition:background .3s,transform .3s}' +
    '.tmp-wa:hover{background:#30302E;transform:translateY(-1px)}' +
    '.tmp-wa svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6}' +
    '.tmp-later{all:unset;cursor:pointer;display:inline-block;margin-top:16px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#6A635A;border-bottom:1px solid rgba(106,99,90,.4);padding-bottom:2px}' +
    '.tmp-later:hover{color:#161616}' +
    '.tmp-later:focus-visible,.tmp-wa:focus-visible{outline:2px solid #8A6C38;outline-offset:3px}' +
    '@media(max-width:480px){.tmp-card{padding:42px 22px 26px}.tmp-wa{letter-spacing:.12em;padding:16px 14px;white-space:nowrap}}' +
    'html.tmp-lock,html.tmp-lock body{overflow:hidden}' +
    '@media(prefers-reduced-motion:reduce){.tmp-modal,.tmp-card{transition:none}}';

  var style = document.createElement('style');
  style.id = 'tmp-css';
  style.textContent = css;
  document.head.appendChild(style);

  var ORN = {
    navidad: '<svg class="tmp-orn" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M20 3v34M5.3 11.5l29.4 17M5.3 28.5l29.4-17"/><path d="M16 6l4 4 4-4M16 34l4-4 4 4M5.6 16.4l5.4-1.5-1.5-5.4M34.4 23.6l-5.4 1.5 1.5 5.4M9.5 30.5l1.5-5.4-5.4-1.5M30.5 9.5l-1.5 5.4 5.4 1.5"/></g></svg>',
    findeano: '<svg class="tmp-orn" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6h8l-1 10a3 3 0 0 1-6 0zM16 19v13M12 32h8M24 10h8l-1 10a3 3 0 0 1-6 0zM28 23v9M24 32h8"/><path d="M20 3l1 2M24 2v2M28 3l-1 2"/></g></svg>',
    reyes: '<svg class="tmp-orn" viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 2l2.6 13.4L36 18l-13.4 2.6L20 34l-2.6-13.4L4 18l13.4-2.6z"/><circle cx="31" cy="6" r="1.4" fill="currentColor"/><circle cx="8" cy="33" r="1.2" fill="currentColor"/></svg>'
  };
  var WA_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 19.8l1.1-3.9A8.2 8.2 0 1 1 8.4 19z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.4.4-2.2.1a8.4 8.4 0 0 1-4.6-4.6c-.3-.8-.2-1.6.2-2.5z"/></svg>';

  var HAT = '<svg class="tmp-hat" viewBox="0 0 40 34"><path d="M5 25C7 13 15 4 26 4c5 0 8 4 8 9l-1 6c-1-3-3-5-5-5-6 1-10 6-12 11z" fill="#A3212A"/><path d="M26 4c4 0 7 3 8 7-2-2-5-3-8-2z" fill="#7E1820"/><rect x="1" y="23" width="25" height="8" rx="4" fill="#F7F1E8" stroke="#E2D6C6" stroke-width=".8"/><circle cx="33.5" cy="20" r="4.2" fill="#F7F1E8" stroke="#E2D6C6" stroke-width=".8"/></svg>';
  var DEER = '<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M0 22c3-5 10-7 18-6 5 0 8-2 10-6" /><path d="M28 10l4-1 2 2-3 2" /><path d="M30 8l-2-6M29 5l-3-1M32 8l2-6M33 5l3-2" />' +
    '<path d="M0 22c0 4 6 6 16 5 4 0 7-3 9-8" /><path d="M-1 21l-3-1" />' +
    '<g class="tmp-legs"><path d="M3 26l-4 8M7 27l1 9M17 27l4 8M21 25l6 7" /></g></g>';
  var SLEIGH = '<svg viewBox="0 0 230 64">' +
    '<g opacity=".55" fill="#C4A46C"><circle cx="-6" cy="44" r="1.6"/><circle cx="-18" cy="40" r="1.1"/><circle cx="-30" cy="46" r="1.3"/><circle cx="-44" cy="41" r=".9"/><circle cx="-58" cy="45" r=".8"/></g>' +
    '<path d="M60 36C100 30 130 26 160 22M60 36C110 34 150 30 196 22" fill="none" stroke="#C4A46C" stroke-width=".9"/>' +
    '<g transform="translate(150 12)">' + DEER + '</g>' +
    '<g transform="translate(192 8)">' + DEER + '</g>' +
    '<path d="M6 52h58c7 0 10-4 11-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M14 52l2-6M52 52l-2-6" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M12 46c-6-10-2-20 8-20h36c6 0 8 4 8 10v10z" fill="#A3212A"/>' +
    '<path d="M12 46c-6-10-2-20 8-20h36c6 0 8 4 8 10v10z" fill="none" stroke="#C4A46C" stroke-width="1.2"/>' +
    '<path d="M18 26c0-8 4-12 10-12s9 4 9 12z" fill="#7E1820"/>' +
    '<path d="M36 26c1-9 6-14 11-14s8 5 8 14z" fill="#A3212A"/><circle cx="47" cy="9" r="4.6" fill="#F3D9C4"/>' +
    '<path d="M42 7c1-6 7-8 11-4l3 6-3-1c-3-2-7-2-11-1z" fill="#A3212A"/><circle cx="57" cy="10" r="2" fill="#F7F1E8"/>' +
    '<path d="M43 11c0 6 3 8 4 8s4-2 4-8" fill="#F7F1E8"/></svg>';

  function init() {
    var root = document.documentElement;
    root.classList.add('tmp-' + temporada);
    var t = TEXTOS[temporada];

    /* Barra superior (todas las páginas) */
    var bar = document.createElement('div');
    bar.className = 'tmp-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Promoción de temporada');
    bar.innerHTML = '<span class="tmp-star" aria-hidden="true">✦</span>' +
      '<span><span class="tmp-hide">' + t.barra + ' · </span><b>Bono Navidad</b> labios + limpieza facial · 350 €</span>' +
      '<button type="button">Ver bono</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    bar.querySelector('button').addEventListener('click', abrir);

    /* Partículas discretas */
    if (!reducido) {
      var sky = document.createElement('div');
      sky.className = 'tmp-sky';
      sky.setAttribute('aria-hidden', 'true');
      var n = window.innerWidth < 700 ? 10 : 20;
      for (var i = 0; i < n; i++) {
        var p = document.createElement('i');
        var s = temporada === 'reyes' ? 7 + Math.random() * 7 : (temporada === 'findeano' ? 3 + Math.random() * 3 : 3 + Math.random() * 4);
        p.style.left = (Math.random() * 100) + '%';
        p.style.width = s + 'px';
        p.style.height = (temporada === 'findeano' ? s * 2.2 : s) + 'px';
        p.style.animationDuration = (14 + Math.random() * 14) + 's';
        p.style.animationDelay = (-Math.random() * 28) + 's';
        p.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
        p.style.setProperty('--r', (Math.random() * 360) + 'deg');
        p.style.setProperty('--o', (0.35 + Math.random() * 0.4).toFixed(2));
        sky.appendChild(p);
      }
      document.body.appendChild(sky);
    }

    /* Navidad: gorro de Papá Noel en el logo y trineo que cruza de vez en cuando */
    if (temporada === 'navidad') {
      var logo = document.querySelector('.hdr .logo');
      if (logo) {
        var hat = document.createElement('span');
        hat.setAttribute('aria-hidden', 'true');
        hat.innerHTML = HAT;
        logo.appendChild(hat.firstChild);
      }
      if (!reducido) {
        var sl = document.createElement('div');
        sl.className = 'tmp-sleigh';
        sl.setAttribute('aria-hidden', 'true');
        sl.innerHTML = SLEIGH;
        document.body.appendChild(sl);
      }
    }

    /* Pop-up: automático solo en la portada y una vez por visita */
    var esPortada = /(^|\/)(index\.html)?$/.test(location.pathname);
    var visto = false;
    try { visto = sessionStorage.getItem('belsaBonoNavidad') === '1'; } catch (e) {}
    if ((esPortada && !visto) || params.get('bono') === '1') {
      setTimeout(abrir, 600);
    }
  }

  var modal = null, ultimoFoco = null;

  function abrir() {
    if (modal) return;
    ultimoFoco = document.activeElement;
    try { sessionStorage.setItem('belsaBonoNavidad', '1'); } catch (e) {}
    var t = TEXTOS[temporada];
    modal = document.createElement('div');
    modal.className = 'tmp-modal';
    modal.setAttribute('data-lenis-prevent', '');
    modal.innerHTML =
      '<div class="tmp-card" role="dialog" aria-modal="true" aria-labelledby="tmpTit">' +
        '<button type="button" class="tmp-x" aria-label="Cerrar">×</button>' +
        ORN[temporada] +
        '<span class="tmp-k">' + t.saludo + ' · Bono BELSA</span>' +
        '<h2 class="tmp-t" id="tmpTit">Hidratación <em>de labios</em><span class="tmp-plus">+</span>limpieza facial</h2>' +
        '<p class="tmp-p">350<small>€</small></p>' +
        '<p class="tmp-s">Nuestro regalo de Navidad para ti. Reserva tu cita en BELSA, Sant Cugat del Vallès.</p>' +
        '<a class="tmp-wa" href="' + WA + '" target="_blank" rel="noopener">' + WA_ICO + ' Reservar por WhatsApp</a>' +
        '<button type="button" class="tmp-later">Seguir navegando</button>' +
      '</div>';
    document.body.appendChild(modal);
    document.documentElement.classList.add('tmp-lock');
    if (window.belsaLenis) window.belsaLenis.stop();
    requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add('on'); }); });

    modal.querySelector('.tmp-x').addEventListener('click', cerrar);
    modal.querySelector('.tmp-later').addEventListener('click', cerrar);
    modal.querySelector('.tmp-wa').addEventListener('click', function () { setTimeout(cerrar, 300); });
    modal.addEventListener('click', function (e) { if (e.target === modal) cerrar(); });
    document.addEventListener('keydown', teclas);
    modal.querySelector('.tmp-x').focus();
  }

  function teclas(e) {
    if (!modal) return;
    if (e.key === 'Escape') { cerrar(); return; }
    if (e.key === 'Tab') {
      var f = modal.querySelectorAll('button, a[href]');
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }

  function cerrar() {
    if (!modal) return;
    var m = modal;
    modal = null;
    document.removeEventListener('keydown', teclas);
    document.documentElement.classList.remove('tmp-lock');
    if (window.belsaLenis) window.belsaLenis.start();
    m.classList.remove('on');
    setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); }, 350);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
