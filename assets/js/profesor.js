/* Modo profesor: Panel del grupo y editor de Contenido.
   Prototipo sin servidor: el contenido publicado y los borradores viven en este navegador (localStorage)
   y la actividad del grupo es de prueba. En la versión real, la actividad sale de la API de Codeforces
   (user.status, user.rating) y el contenido de la base de datos del GPC. */

var PR = { per: 'semana', off: 0, lv: 'General', q: '' };
var CT = { lv: 'beginner', tid: null, k: 0, open: {}, form: null, err: '' };

function prEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function prHash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
var PR_SVG = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
var PR_IC = {
  prev: PR_SVG('M15 5l-7 7 7 7', 2.2), next: PR_SVG('M9 5l7 7-7 7', 2.2), up: PR_SVG('M6 15l6-6 6 6', 2.2), down: PR_SVG('M6 9l6 6 6-6', 2.2),
  chev: PR_SVG('M9 6l6 6-6 6', 2.2), grip: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>', del: PR_SVG('M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12'), dl: PR_SVG('M12 4v11M7 10l5 5 5-5M5 20h14')
};
// montañas propias de cada pantalla (mismos colores que el resto de la página)
var PR_MTN = {
  panel: '<path d="M0 300 L0 170 L120 120 L260 50 L380 110 L500 140 L620 115 L720 90 L820 118 L940 140 L1060 95 L1180 30 L1300 100 L1440 150 L1440 300Z" fill="#E2D9FA"/><path d="M260 50 L296 76 L276 72 L260 84 L244 71 L224 76Z M720 90 L748 110 L732 107 L720 116 L707 106 L692 110Z M1180 30 L1220 60 L1198 55 L1180 68 L1162 55 L1140 60Z" fill="#fff" opacity=".9"/><path d="M0 300 L0 210 L150 180 L300 200 L460 165 L600 205 L760 190 L900 210 L1040 170 L1200 200 L1340 180 L1440 200 L1440 300Z" fill="#CFC2F5"/><path d="M0 300 L0 258 L240 246 L480 262 L720 250 L960 262 L1200 246 L1440 258 L1440 300Z" fill="#BEADEF"/>',
  contenido: '<path d="M0 300 L0 200 L140 150 L300 90 L420 140 L560 170 L700 150 L840 120 L960 75 L1060 40 L1160 85 L1300 130 L1440 160 L1440 300Z" fill="#E2D9FA"/><path d="M1060 40 L1098 66 L1078 62 L1060 75 L1042 62 L1022 66Z M300 90 L330 112 L314 108 L300 118 L286 108 L270 112Z" fill="#fff" opacity=".9"/><path d="M1060 40 V8" stroke="#1E1B3A" stroke-width="3" stroke-linecap="round"/><path d="M1061 8 h28 l-7 7 7 7 h-28z" fill="#F7931E"/><path d="M0 300 L0 220 L180 190 L340 215 L520 180 L680 210 L860 185 L1020 205 L1180 175 L1320 200 L1440 190 L1440 300Z" fill="#CFC2F5"/><path d="M0 300 L0 250 L200 262 L460 244 L720 258 L980 244 L1240 260 L1440 248 L1440 300Z" fill="#BEADEF"/>'
};
function prHero(title, mtn, tabs, back) {
  return '<header class="pr-hero">' + (back ? '<a class="pr-back" href="#/panel">' + PR_IC.prev + 'Panel</a>' : '') + '<h1 class="pr-dsp">' + title + '</h1>' + tabs +
    '<svg viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">' + PR_MTN[mtn] + '<path d="M0 300 V292 Q360 280 720 292 T1440 288 V300Z" fill="#F7F4FE"/></svg></header>';
}
function prTabs(list, cur, attr, label) {
  return '<div class="pr-tabs" role="group" aria-label="' + label + '">' + list.map(function (t) {
    var v = t[0], on = v === cur;
    return '<button type="button" ' + attr + '="' + v + '" aria-pressed="' + on + '">' + (t[2] ? '<i style="background:' + t[2] + '"></i>' : '') + t[1] + '</button>';
  }).join('') + '</div>';
}
// barra del menú: el profesor ve Panel y Contenido y su nombre en lugar del handle de prueba
function prSync() {
  var on = typeof enProf === 'function' && enProf(), me = document.querySelector('.nav .me');
  document.body.classList.toggle('pr-on', on);
  if (!me) return;
  var n = document.getElementById('mename'), r = document.getElementById('merating');
  if (on) { var ph = (enSession() || {}).handle || 'Rodo'; n.textContent = ph; r.textContent = 'Profesor'; r.style.color = '#00756D'; me.setAttribute('href', '#/miembro/' + encodeURIComponent(ph) + '/cf'); me.setAttribute('aria-label', 'Tu perfil'); }
  else if (window.GPC) { var u = GPC.me; n.textContent = u.handle; r.textContent = u.rank.name + ' ' + u.rating; r.style.color = u.rank.color; me.setAttribute('href', '#/miembro/' + encodeURIComponent(u.handle) + '/cf'); me.setAttribute('aria-label', 'Tu perfil de Codeforces'); }
}

/* =====================================================================
   PANEL DEL GRUPO
   ===================================================================== */
var PR_LV = { Beginner: ['#FFF0DC', '#8A4A00', '#F7931E', ['basico']], Junior: ['#FDE6EE', '#A61E52', '#F05A8C', ['intermedio']], Senior: ['#E3EEFD', '#1F5BA8', '#3B8BEB', ['avanzado', 'icpc']] };
var PR_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
// período elegido: etiqueta, clave para los datos de prueba y cuánto "pesa" frente a una semana
function prPeriod(per, off) {
  var now = new Date(); now.setHours(0, 0, 0, 0);
  if (per === 'semana') {
    var a = new Date(now); a.setDate(a.getDate() - ((a.getDay() + 6) % 7) - 7 * off);
    var b = new Date(a); b.setDate(b.getDate() + 6);
    var lab = a.getMonth() === b.getMonth() ? a.getDate() + ' al ' + b.getDate() + ' de ' + PR_MES[b.getMonth()] : a.getDate() + ' de ' + PR_MES[a.getMonth()] + ' al ' + b.getDate() + ' de ' + PR_MES[b.getMonth()];
    return { label: lab, key: 's' + a.toISOString().slice(0, 10), f: 1, prevName: 'la semana anterior', nav: true };
  }
  if (per === 'mes') {
    var m = new Date(now.getFullYear(), now.getMonth() - off, 1);
    return { label: PR_MES[m.getMonth()].charAt(0).toUpperCase() + PR_MES[m.getMonth()].slice(1) + ' de ' + m.getFullYear(), key: 'm' + m.getFullYear() + '-' + m.getMonth(), f: 4, prevName: 'el mes anterior', nav: true };
  }
  if (per === 'ciclo') {
    // los ciclos que ya empezaron, del actual hacia atrás (los crea el profesor en Ciclos)
    var S = cyStatus(cyData()), past = S.all.filter(function (c) { return c.ini <= S.today; }).reverse(), c = past[off], pc = past[off + 1];
    if (!c) return { label: '', key: 'cnone', f: 22, prevName: '', nav: true, first: true, older: false };
    var end = cyEnd(c, S), cur = off === 0;
    var lab = cyName(c) + (cur ? (end && end >= S.today ? ', en curso hasta el ' + cyFecha(end) : ', en curso') : ', del ' + cyFecha(c.ini) + ' al ' + cyFecha(end));
    return { label: lab, key: 'c' + c.id, f: Math.max(1, Math.round(cyDiff(c.ini, cur ? S.today : end) / 7)), prevName: pc ? 'el ' + cyName(pc) : '', nav: true, first: !pc, older: !!pc, past: !cur };
  }
  return { label: 'Desde que empezó el grupo', key: 'g', f: 70, prevName: '', nav: false };
}
// actividad de prueba de cada miembro en un período
function prStats(m, P) {
  // cada miembro tiene un hábito estable (cuánto compite) y el período solo varía un poco alrededor de él,
  // así un período largo nunca muestra menos actividad que uno corto
  var h = prHash(m[0] + P.key), cfHab = prHash(m[0] + 'cf') % 4, lvb = m[2] === 'Senior' ? 1.3 : m[2] === 'Junior' ? 1 : .8;
  var act = P.f > 1 || (h % 10) < 8 ? 1 : 0, wob = .7 + (h % 7) / 10;
  var solved = act ? Math.max(1, Math.round(((prHash(m[0]) % 12) + 3) * lvb * P.f * wob)) : 0;
  var contests = act && cfHab ? Math.max(P.f > 1 ? 1 : 0, Math.round(cfHab / 3 * P.f * wob * .9)) : 0;
  var delta = contests ? Math.round((((h >>> 11) % 120) - 45) * Math.min(4, Math.sqrt(P.f))) : 0;
  return { solved: solved, contests: contests, delta: delta, streak: act ? ((h >>> 5) % 25) + 1 : 0, logros: act ? Math.round(((h >>> 9) % 3) * Math.sqrt(P.f)) : 0 };
}
function prTopicNow(m) {
  var ts = GPC.topics.filter(function (t) { return PR_LV[m[2]][3].indexOf(t.level) >= 0; });
  return ts.length ? ts[prHash(m[0]) % ts.length].name : '';
}
function prLast(m) { var d = prHash(m[0] + 'last') % 11; return d === 0 ? 'Hoy' : d === 1 ? 'Ayer' : 'Hace ' + d + ' días'; }
function prRows() {
  var P = prPeriod(PR.per, PR.off);
  return (typeof RK_MEM !== 'undefined' ? RK_MEM : []).filter(function (m) { return PR.lv === 'General' || m[2] === PR.lv; }).map(function (m) {
    var s = prStats(m, P);
    return { h: m[0], r: m[1], lv: m[2], solved: s.solved, contests: s.contests, delta: s.delta, streak: s.streak, logros: s.logros, topic: prTopicNow(m), last: prLast(m) };
  }).sort(function (a, b) { return b.solved - a.solved || b.r - a.r; });
}
function prRk(r) { return GPC.rankOf(r); }
function prAv(h, lv) { var c = PR_LV[lv]; return '<span class="pr-av" style="background:' + c[0] + ';color:' + c[1] + '" aria-hidden="true">' + prEsc(h.replace(/^_+/, '').charAt(0).toUpperCase()) + '</span>'; }
function prKpis(rows) {
  var P = prPeriod(PR.per, PR.off), tot = 0, act = 0, cf = 0, lg = 0;
  rows.forEach(function (x) { tot += x.solved; if (x.solved) act++; if (x.contests) cf++; lg += x.logros; });
  var cmp = '';
  if (P.first) cmp = 'Primer ciclo del grupo';
  else if (P.nav) {
    var Q = prPeriod(PR.per, PR.off + 1), prev = 0;
    RK_MEM.filter(function (m) { return PR.lv === 'General' || m[2] === PR.lv; }).forEach(function (m) { prev += prStats(m, Q).solved; });
    var d = tot - prev; cmp = d === 0 ? 'Igual que ' + P.prevName : Math.abs(d) + (d > 0 ? ' más' : ' menos') + ' que ' + P.prevName;
  } else cmp = 'En total';
  var k = [['Resolvieron', act + ' de ' + rows.length, 'Al menos un problema aceptado'], ['Problemas resueltos', tot, cmp], ['Participaron en Codeforces', cf, 'En al menos un contest'], ['Logros desbloqueados', lg, 'Entre todos los miembros']];
  return k.map(function (x) { return '<div class="pr-kpi"><span>' + x[0] + '</span><b>' + x[1] + '</b><small>' + x[2] + '</small></div>'; }).join('');
}
function prStars(rows) {
  if (!rows.length) return '';
  var by = function (f) { return rows.slice().sort(function (a, b) { return f(b) - f(a); })[0]; };
  var a = by(function (x) { return x.solved; }), b = by(function (x) { return x.delta; }), c = by(function (x) { return x.streak; });
  var up = rows.filter(function (x) { return x.delta > 0 && prRk(x.r - x.delta).name !== prRk(x.r).name; })[0];
  var d = up ? ['Nuevo rango', up, 'Llegó a ' + prRk(up.r).name] : ['Mejor rating', by(function (x) { return x.r; }), by(function (x) { return x.r; }).r + ', ' + prRk(by(function (x) { return x.r; }).r).name];
  var list = [['Más problemas', a, a.solved + ' aceptados'], ['Mayor subida', b, b.delta > 0 ? '+' + b.delta + ' de rating' : 'Sin subidas en este período'], ['Racha más larga', c, c.streak + ' días seguidos'], d];
  return list.map(function (s) {
    return '<a class="pr-star" href="#/miembro/' + encodeURIComponent(s[1].h) + '/cf">' + prAv(s[1].h, s[1].lv) + '<span><small>' + s[0] + '</small><b>' + prEsc(s[1].h) + '</b><span>' + s[2] + '</span></span></a>';
  }).join('');
}
function prCf(rows) {
  var p = rows.filter(function (x) { return x.contests; }).sort(function (a, b) { return b.contests - a.contests || b.delta - a.delta; });
  if (!p.length) return '<p class="pr-empty">Nadie participó en contests de Codeforces en este período.</p>';
  return '<div class="pr-cfh" aria-hidden="true"><span>Miembro</span><span>Contests</span><span>Rating</span></div>' + p.slice(0, 7).map(function (x) {
    return '<div class="pr-cf"><a href="#/miembro/' + encodeURIComponent(x.h) + '/cf">' + prEsc(x.h) + '</a><span>' + x.contests + '</span><b class="' + (x.delta >= 0 ? 'up' : 'dn') + '">' + (x.delta > 0 ? '+' : '') + x.delta + '</b></div>';
  }).join('') + (p.length > 7 ? '<p class="pr-more">Y ' + (p.length - 7) + ' más</p>' : '');
}
function prTopics() {
  var lvs = PR.lv === 'General' ? ['Beginner', 'Junior', 'Senior'] : [PR.lv];
  return lvs.map(function (lv) {
    var ts = GPC.topics.filter(function (t) { return PR_LV[lv][3].indexOf(t.level) >= 0; });
    if (PR.lv === 'General') ts = ts.slice(0, 3);
    return ts.map(function (t) {
      var base = lv === 'Beginner' ? 55 : lv === 'Junior' ? 30 : 12, pct = Math.min(98, base + prHash(t.id) % 40);
      return '<div class="pr-tp"><span>' + prEsc(t.name) + '</span><span class="pr-bar"><i style="width:' + pct + '%;background:' + PR_LV[lv][2] + '"></i></span><b>' + pct + '%</b></div>';
    }).join('');
  }).join('');
}
function prTable(rows) {
  var q = PR.q.trim().toLowerCase(), list = rows.filter(function (x) { return !q || x.h.toLowerCase().indexOf(q) >= 0; });
  if (!list.length) return '<p class="pr-empty">Ningún miembro coincide con "' + prEsc(PR.q) + '".</p>';
  return '<div class="pr-scroll"><table class="pr-table"><thead><tr><th scope="col">Miembro</th><th scope="col">Nivel</th><th scope="col">Rating</th><th scope="col">Problemas</th><th scope="col">Contests</th><th scope="col">Tema actual</th><th scope="col">Última actividad</th></tr></thead><tbody>' +
    list.map(function (x) {
      return '<tr><td><a class="pr-who" href="#/miembro/' + encodeURIComponent(x.h) + '/cf">' + prAv(x.h, x.lv) + '<b>' + prEsc(x.h) + '</b></a></td><td><span class="pr-lv" style="color:' + PR_LV[x.lv][1] + '">' + x.lv + '</span></td>' +
        '<td class="pr-mono" style="color:' + prRk(x.r).color + '">' + x.r + '</td><td class="pr-mono">' + x.solved + '</td><td class="pr-mono">' + x.contests + '</td><td>' + prEsc(x.topic) + '</td><td>' + x.last + '</td></tr>';
    }).join('') + '</tbody></table></div>';
}
function prBody() {
  var P = prPeriod(PR.per, PR.off), rows = prRows();
  return '<div class="pr-per" role="group" aria-label="Período">' +
      prTabs([['semana', 'Semana'], ['mes', 'Mes'], ['ciclo', 'Ciclo'], ['general', 'General']], PR.per, 'data-pr-per', 'Ver por') +
      '<div class="pr-step"><button type="button" data-pr-off="1" aria-label="Período anterior"' + (P.nav && P.older !== false ? '' : ' disabled') + '>' + PR_IC.prev + '</button><span aria-live="polite">' + P.label + '</span><button type="button" data-pr-off="-1" aria-label="Período siguiente"' + (P.nav && PR.off > 0 ? '' : ' disabled') + '>' + PR_IC.next + '</button></div></div>' +
    (P.past ? '<p class="pr-past"><b>Ciclo terminado.</b> Se muestran los miembros que estaban activos en ese ciclo, con el nivel que tenían entonces, aunque hoy estén desactivados.</p>' : '') +
    '<section class="pr-kpis" aria-label="Resumen del período">' + prKpis(rows) + '</section>' +
    '<section class="pr-card"><h2 class="pr-dsp">Destacados</h2><div class="pr-stars">' + prStars(rows) + '</div></section>' +
    '<div class="pr-two"><section class="pr-card"><h2 class="pr-dsp">Codeforces en el período</h2><p class="pr-sub">Participaron ' + rows.filter(function (x) { return x.contests; }).length + ' de ' + rows.length + '.</p>' + prCf(rows) + '</section>' +
      '<section class="pr-card"><h2 class="pr-dsp">Avance del grupo por tema</h2><div class="pr-tps">' + prTopics() + '</div><div class="pr-leg"><span><i style="background:#F7931E"></i>Beginner</span><span><i style="background:#F05A8C"></i>Junior</span><span><i style="background:#3B8BEB"></i>Senior</span></div></section></div>' +
    '<section class="pr-card"><div class="pr-th"><h2 class="pr-dsp">Miembros</h2><div class="pr-tools"><label class="pr-sr" for="pr-q">Buscar miembro</label><input id="pr-q" class="pr-in" type="search" placeholder="Buscar por handle" value="' + prEsc(PR.q) + '" data-pr-q><button type="button" class="pr-btn" data-pr-csv>' + PR_IC.dl + 'Exportar CSV</button></div></div><div id="pr-tbl">' + prTable(rows) + '</div></section>';
}
// la página Panel reúne las herramientas del profesor
var PR_ART = {
  dia: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#FDE7EF"/><rect x="38" y="36" width="84" height="76" rx="14" fill="#fff" stroke="#1E1B3A" stroke-width="4"/><path d="M38 58h84" stroke="#1E1B3A" stroke-width="4"/><path d="M60 28v16M100 28v16" stroke="#1E1B3A" stroke-width="5" stroke-linecap="round"/><path d="M62 84l12 12 24-26" fill="none" stroke="#C2185B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  miembros: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#FDE6EE"/><circle cx="58" cy="58" r="16" fill="#F7931E" stroke="#1E1B3A" stroke-width="4"/><path d="M30 108c2-18 14-28 28-28s26 10 28 28z" fill="#F7931E" stroke="#1E1B3A" stroke-width="4" stroke-linejoin="round"/><circle cx="102" cy="54" r="18" fill="#3B8BEB" stroke="#1E1B3A" stroke-width="4"/><path d="M72 112c2-22 15-34 30-34s28 12 30 34z" fill="#3B8BEB" stroke="#1E1B3A" stroke-width="4" stroke-linejoin="round"/><circle cx="124" cy="34" r="13" fill="#F05A8C" stroke="#1E1B3A" stroke-width="3"/><path d="M119 34l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ciclos: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#E7F8F6"/><rect x="36" y="34" width="88" height="80" rx="12" fill="#fff" stroke="#1E1B3A" stroke-width="4"/><path d="M36 56h88" stroke="#1E1B3A" stroke-width="4"/><path d="M56 26v16M104 26v16" stroke="#1E1B3A" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="76" r="7" fill="#CFC6EA"/><circle cx="80" cy="76" r="7" fill="#0F766E"/><circle cx="102" cy="76" r="7" fill="#fff" stroke="#8B5CF6" stroke-width="3"/><path d="M58 96h44" stroke="#CFC6EA" stroke-width="5" stroke-linecap="round"/><path d="M118 92a22 22 0 1 1-6-15" fill="none" stroke="#F7931E" stroke-width="5" stroke-linecap="round"/><path d="M114 70l-2 9 9 1" fill="none" stroke="#F7931E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  actividad: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#E3EEFD"/><rect x="34" y="92" width="18" height="30" rx="5" fill="#F7931E"/><rect x="60" y="70" width="18" height="52" rx="5" fill="#F05A8C"/><rect x="86" y="52" width="18" height="70" rx="5" fill="#3B8BEB"/><rect x="112" y="34" width="18" height="88" rx="5" fill="#1E1B3A"/><path d="M28 122h108" stroke="#1E1B3A" stroke-width="4" stroke-linecap="round"/><path d="M38 76l26-20 26 10 34-34" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="124" cy="32" r="6" fill="#16A34A"/></svg>',
  contenido: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#FEF1E2"/><rect x="40" y="30" width="64" height="86" rx="8" fill="#fff" stroke="#1E1B3A" stroke-width="4"/><path d="M52 50h40M52 64h40M52 78h26" stroke="#CFC6EA" stroke-width="5" stroke-linecap="round"/><path d="M96 100l26-46 12 7-26 46-14 6z" fill="#F7931E" stroke="#1E1B3A" stroke-width="4" stroke-linejoin="round"/><path d="M118 61l12 7" stroke="#1E1B3A" stroke-width="4"/></svg>',
  logros: '<svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="72" r="60" fill="#EDE7FB"/><path d="M62 22l18 34 18-34" fill="none" stroke="#F05A8C" stroke-width="10" stroke-linejoin="round"/><circle cx="80" cy="84" r="34" fill="#F5C451" stroke="#1E1B3A" stroke-width="4"/><circle cx="80" cy="84" r="22" fill="none" stroke="#E3AF3A" stroke-width="4"/><path d="M80 70l4.5 9 10 1.5-7.2 7 1.7 10L80 92.8 71 97.5l1.7-10-7.2-7 10-1.5z" fill="#fff"/></svg>'
};
function viewPanelHub() {
  var card = function (href, art, title, desc, soon, cnt) {
    return soon ? '<div class="blk pr-soon" aria-disabled="true">' + art + '<div><h2 class="pr-dsp">' + title + '</h2><p>' + desc + '</p><span class="pr-tag">Próximamente</span></div></div>'
      : '<a class="blk" href="' + href + '"' + (cnt ? ' aria-label="' + title + ', ' + cnt + ' por atender"' : '') + '>' + (cnt ? '<span class="pr-cnt" aria-hidden="true">' + cnt + '</span>' : '') + art + '<div><h2 class="pr-dsp">' + title + '</h2><p>' + desc + '</p></div></a>';
  };
  return '<div class="pr-page pr-hubpage"><svg class="pr-hubmtn" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">' + PR_MTN.panel + '<path d="M0 300 V292 Q360 280 720 292 T1440 288 V300Z" fill="#F7F4FE"/></svg>' +
    '<div class="pr-hubin"><h1 class="pr-dsp">Panel</h1>' + '<div class="pr-chips"><a class="pr-pill" href="#/panel/anuncios"><span class="pr-pi"><svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4a1 1 0 0 0 1 1h3l6 4V5L8 9H5a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/></svg></span><b>Hacer un anuncio</b><svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></div>' +
    '<div class="pr-hub">' +
      card('#/panel/actividad', PR_ART.actividad, 'Actividad del grupo', 'Quién resuelve, quién compite y cómo avanza el grupo por tema.') +
      card('#/panel/contenido', PR_ART.contenido, 'Contenido', 'Temas, subtemas, recursos y problemas de la guía.') +
      card('#/panel/logros', PR_ART.logros, 'Logros', 'Crea y edita logros, y entrégalos a mano.') +
      card('#/panel/miembros', PR_ART.miembros, 'Miembros', 'Acepta cuentas nuevas, recupera contraseñas y cambia niveles.', false, gmPorAtender()) +
      card('#/panel/dia', PR_ART.dia, 'Problema del día', 'Busca candidatos y elige el problema de mañana de cada nivel.', false, pdFaltan()) +
      card('#/panel/ciclos', PR_ART.ciclos, 'Ciclos', 'Crea el próximo ciclo y decide quién sube de nivel.', false, cyData().sol.filter(function (s) { return s.by !== CY_YO; }).length) +
    '</div></div></div>';
}
function viewPanel() {
  return '<div class="pr-page">' + prHero('Actividad del grupo', 'panel', prTabs([['General', 'General'], ['Beginner', 'Beginner'], ['Junior', 'Junior'], ['Senior', 'Senior']], PR.lv, 'data-pr-lv', 'Nivel'), true) +
    '<main class="pr-main" id="pr-body">' + prBody() + '</main></div>';
}
function prRender(focusSel) {
  var hero = document.querySelector('.pr-hero .pr-tabs'), b = document.getElementById('pr-body');
  if (!b) return;
  if (hero) hero.outerHTML = prTabs([['General', 'General'], ['Beginner', 'Beginner'], ['Junior', 'Junior'], ['Senior', 'Senior']], PR.lv, 'data-pr-lv', 'Nivel');
  b.innerHTML = prBody();
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}
function prCsv() {
  var P = prPeriod(PR.per, PR.off), rows = prRows(), q = PR.q.trim().toLowerCase();
  var cell = function (v) { v = String(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  var lines = [['Miembro', 'Nivel', 'Rating', 'Problemas', 'Contests', 'Cambio de rating', 'Tema actual', 'Última actividad', 'Período']].concat(rows.filter(function (x) { return !q || x.h.toLowerCase().indexOf(q) >= 0; }).map(function (x) {
    return [x.h, x.lv, x.r, x.solved, x.contests, x.delta, x.topic, x.last, P.label];
  }));
  var a = document.createElement('a'), url = URL.createObjectURL(new Blob(['﻿' + lines.map(function (l) { return l.map(cell).join(','); }).join('\n')], { type: 'text/csv;charset=utf-8' }));
  a.href = url; a.download = 'panel-gpc-' + PR.per + '-' + P.key.replace(/[^a-z0-9-]/gi, '') + '.csv';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

/* =====================================================================
   CONTENIDO: borradores, publicación y editor
   ===================================================================== */
var CT_TYPES = { 'Artículo': '#3B8BEB', 'Blog': '#F05A8C', 'Video': '#E11D48', 'Libro': '#F7931E' };
var CT_PLATS = ['Codeforces', 'CSES', 'AtCoder', 'vjudge', 'SPOJ'];
var CT_PINK = { Codeforces: '#1F5BA8', CSES: '#0B5D55', AtCoder: '#45405F', vjudge: '#8A4A00', SPOJ: '#A61E52' };
var CT_SECS = [['rec', 'Recursos', '+ Agregar recurso'], ['ese', 'Esenciales', '+ Agregar problema esencial'], ['cf', 'Problemas Codeforces', '+ Agregar problema'], ['ext', 'Extras', '+ Agregar extra']];
var CT_LVS = [['beginner', 'Beginner', '#F7931E', ['basico']], ['junior', 'Junior', '#F05A8C', ['intermedio']], ['senior', 'Senior', '#3B8BEB', ['avanzado', 'icpc']]];

function ctLoad(k) { try { var v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
function ctSave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function ctPubAll() { return ctLoad('gpc:ct:pub'); }
function ctDraftAll() { return ctLoad('gpc:ct:borrador'); }
function ctTopic(tid) { return GPC.topics.filter(function (t) { return t.id === tid; })[0] || CT_ALLT.filter(function (t) { return t.id === tid; })[0] || CT_NEWT[tid]; }
/* ---------- temas: agregar, renombrar, ícono, orden y eliminar (RF-CON-02, 15 a 17) ----------
   Los cambios de temas van a un borrador propio hasta que se publican; luego cambian Guía y Roadmap. */
var CT_ALLT = GPC.topics.slice(), CT_NEWT = {};
var CT_GLYPHS = ['⌨', '∑', '⇅', 'Aa', '◔', '▤', '⚒', '⌕', '⇄', '◎', '▦', '℘', '#', '{}', '⊕', '▥', '⋈', '↯', '▩', 'Σ*', '⟟', '△', '⇶', '⬡', '∿', '⧉', '⑂', '$', '♞', '⚑', '★', '∞'];
var CT_SLUG_LV = { beginner: 'basico', junior: 'intermedio', senior: 'avanzado' };
function ctTmBlank() { return { meta: {}, nuevos: [], orden: {} }; }
function ctTmPub() { var v = ctLoad('gpc:ct:temas'); return v.meta ? v : ctTmBlank(); }
function ctTmDraft() { var v = ctLoad('gpc:ct:temas:b'); return v.meta ? v : JSON.parse(JSON.stringify(ctTmPub())); }
function ctTmHasDraft() { var v = ctLoad('gpc:ct:temas:b'); return !!v.meta && !ctSame(v, ctTmPub()); }
function ctTmSave(v) { if (ctSame(v, ctTmPub())) localStorage.removeItem('gpc:ct:temas:b'); else ctSave('gpc:ct:temas:b', v); }
function ctTmObj(n) { if (!CT_NEWT[n.id]) CT_NEWT[n.id] = { id: n.id, level: n.level, name: n.name, glyph: n.glyph, concepts: [], total: 0, solved: 0, theory: [], _nuevo: true }; return CT_NEWT[n.id]; }
// temas de un nivel según una versión (publicada o borrador), en su orden
function ctTopicsOf(tm, slug) {
  var L = CT_LVS.filter(function (l) { return l[0] === slug; })[0];
  var list = CT_ALLT.filter(function (t) { return L[3].indexOf(t.level) >= 0 && !(tm.meta[t.id] || {}).del; })
    .concat(tm.nuevos.filter(function (n) { return L[3].indexOf(n.level) >= 0; }).map(ctTmObj));
  var ord = tm.orden[slug] || [];
  return list.map(function (t, i) { var j = ord.indexOf(t.id); return [j < 0 ? 1e4 + i : j, t]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
}
function ctTName(t, tm) { var m = (tm || ctTmDraft()).meta[t.id] || {}, n = (tm || ctTmDraft()).nuevos.filter(function (x) { return x.id === t.id; })[0]; return n ? n.name : m.name != null ? m.name : (t._name0 || t.name); }
function ctTGlyph(t, tm) { var m = (tm || ctTmDraft()).meta[t.id] || {}, n = (tm || ctTmDraft()).nuevos.filter(function (x) { return x.id === t.id; })[0]; return n ? n.glyph : m.glyph || t._glyph0 || t.glyph; }
function ctTIsDraft(t) {
  var d = ctTmDraft(), p = ctTmPub();
  return ctTName(t, d) !== ctTName(t, p) || ctTGlyph(t, d) !== ctTGlyph(t, p) || !p.nuevos.some(function (x) { return x.id === t.id; }) && !!t._nuevo;
}
// lo publicado de los temas llega a Guía, Roadmap y el resto de la página
function ctTmApply() {
  var pub = ctTmPub(), out = [];
  CT_ALLT.forEach(function (t) { if (t._name0 == null) { t._name0 = t.name; t._glyph0 = t.glyph; } t.name = ctTName(t, pub); t.glyph = ctTGlyph(t, pub); });
  CT_LVS.forEach(function (l) { ctTopicsOf(pub, l[0]).forEach(function (t) { if (t._nuevo) { t.name = ctTName(t, pub); t.glyph = ctTGlyph(t, pub); } out.push(t); }); });
  GPC.topics.length = 0; out.forEach(function (t) { GPC.topics.push(t); });
}
function ctTmPublish() {
  var d = ctTmDraft(), bad = d.nuevos.filter(function (n) { return !n.name.trim(); }).length + Object.keys(d.meta).filter(function (k) { return d.meta[k].name != null && !d.meta[k].name.trim(); }).length;
  if (bad) return ctToast('Cada tema necesita un nombre antes de publicarse.');
  ctSave('gpc:ct:temas', d); localStorage.removeItem('gpc:ct:temas:b'); ctTmApply(); ctApply(); ctRender(); ctToast('Publicaste los cambios de los temas. Los miembros ya los ven en Guía y Roadmap.');
}
function ctTmDiscard() { localStorage.removeItem('gpc:ct:temas:b'); CT.tid = null; ctRender(); ctToast('Descartaste los cambios de los temas.'); }
// subtemas originales de cada tema, antes de lo publicado por el profesor
function ctBase(t) { if (!t._base) t._base = t.concepts.slice(); return t._base; }
function ctCount(t, withDrafts) {
  var n = ctBase(t).length, add = function (o) { Object.keys(o).forEach(function (key) { var p = key.split('/'); if (p[0] === t.id) n = Math.max(n, +p[1] + 1); }); };
  add(ctPubAll()); if (withDrafts) add(ctDraftAll());
  return n;
}
// lo publicado reemplaza los nombres de los subtemas y suma los nuevos (lo usan Guía y la página del subtema)
function ctApply() {
  var pub = ctPubAll();
  GPC.topics.forEach(function (t) {
    var base = ctBase(t), n = ctCount(t, false), c = [];
    for (var k = 0; k < n; k++) { var d = pub[t.id + '/' + k]; c.push(d && d.name ? d.name : (base[k] || 'Subtema ' + (k + 1))); }
    t.concepts = c;
  });
}
// contenido de prueba de un subtema que nadie editó (el mismo que se mostraba antes)
function ctDefault(t, k) {
  var base = ctBase(t), c = base[k];
  if (c == null) return { name: 'Nuevo subtema', desc: '', rec: [], ese: [], cf: [], ext: [] };
  var seed = t.id + '/' + k, q = encodeURIComponent(t.name + ' ' + c), plat = ['CSES', 'AtCoder', 'vjudge', 'SPOJ'], cfu = 'https://codeforces.com/problemset';
  var rt = function (s) { return 800 + (prHash(s) % 9) * 100; };
  var nm = function (i) { return typeof sbName === 'function' ? sbName(seed, i) : 'Problema ' + (i + 1); };
  return {
    name: c, desc: '',
    rec: [{ tipo: 'Artículo', titulo: t.name + ': ' + c, fuente: 'cp-algorithms', url: 'https://cp-algorithms.com/' },
      { tipo: 'Blog', titulo: 'Tutorial de ' + c, fuente: 'Codeforces', url: 'https://codeforces.com/search?query=' + q },
      { tipo: 'Video', titulo: c + ' explicado paso a paso', fuente: 'YouTube', url: 'https://www.youtube.com/results?search_query=' + q },
      { tipo: 'Libro', titulo: 'Competitive Programmer’s Handbook', fuente: 'Antti Laaksonen, PDF', url: 'https://cses.fi/book/book.pdf' }],
    ese: [0, 1, 2].map(function (i) { return { plat: i === 1 ? 'Codeforces' : plat[(typeof sbHash === 'function' ? sbHash(seed + i) : prHash(seed + i)) % 2], nombre: nm(i), url: cfu, rating: rt(seed + 'e' + i) }; }),
    cf: [0, 1, 2, 3, 4].map(function (i) { return { plat: 'Codeforces', nombre: nm(10 + i), url: cfu, rating: rt(seed + 'c' + i) }; }),
    ext: [0, 1, 2, 3].map(function (i) { return { plat: plat[i], nombre: nm(20 + i), url: cfu, rating: rt(seed + 'x' + i) }; })
  };
}
function ctPublished(tid, k) { var t = ctTopic(tid); if (!t) return null; return ctPubAll()[tid + '/' + k] || ctDefault(t, k); }
function ctCurrent(tid, k) { return ctDraftAll()[tid + '/' + k] || ctPublished(tid, k); }
function ctSame(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function ctIsDraft(tid, k) { var d = ctDraftAll()[tid + '/' + k]; return !!d && !ctSame(d, ctPublished(tid, k)); }
function ctIsNew(tid, k) { var t = ctTopic(tid); return !!t && k >= ctCount(t, false); }
function ctPut(tid, k, data) {
  var all = ctDraftAll(), key = tid + '/' + k;
  if (!data.nuevo && ctSame(data, ctPublished(tid, k))) delete all[key]; else all[key] = data;
  ctSave('gpc:ct:borrador', all);
}
function ctPublish() {
  var key = CT.tid + '/' + CT.k, d = ctDraftAll()[key]; if (!d) return;
  d = JSON.parse(JSON.stringify(d)); delete d.nuevo;
  if (!d.name.trim()) { CT.err = 'El subtema necesita un nombre antes de publicarse.'; return ctRender(); }
  var pub = ctPubAll(); pub[key] = d; ctSave('gpc:ct:pub', pub);
  var dr = ctDraftAll(); delete dr[key]; ctSave('gpc:ct:borrador', dr);
  ctApply(); CT.form = null; CT.err = ''; ctRender(); ctToast('Publicaste "' + d.name + '". Los miembros ya lo ven.');
}
function ctDiscard() {
  var key = CT.tid + '/' + CT.k, dr = ctDraftAll(), wasNew = ctIsNew(CT.tid, CT.k);
  delete dr[key]; ctSave('gpc:ct:borrador', dr);
  if (wasNew) CT.k = Math.max(0, CT.k - 1);
  CT.form = null; CT.err = ''; ctRender(); ctToast('Descartaste el borrador.');
}
function ctToast(msg) {
  var t = document.getElementById('ct-toast');
  if (!t) { t = document.createElement('div'); t.id = 'ct-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 3200);
}

// --- vista del editor ---
function ctLvName() { return CT_LVS.filter(function (l) { return l[0] === CT.lv; })[0][1]; }
function ctLvTopics(slug) { return ctTopicsOf(ctTmDraft(), slug); }
function ctEnsure() {
  var ts = ctLvTopics(CT.lv), t = CT.tid && ctTopic(CT.tid);
  if (!t || ts.indexOf(t) < 0) { t = ts[0]; CT.tid = t ? t.id : null; CT.k = 0; }
  if (t && CT.k >= ctCount(t, true)) CT.k = 0;
  if (t) CT.open[t.id] = true;
}
function ctTree() {
  var dr = ctDraftAll();
  return ctLvTopics(CT.lv).map(function (t) {
    var open = !!CT.open[t.id], n = ctCount(t, true), subs = '';
    if (open) {
      for (var k = 0; k < n; k++) {
        var cur = t.id === CT.tid && k === CT.k, d = dr[t.id + '/' + k], name = (d && d.name) || ctPublished(t.id, k).name, draft = ctIsDraft(t.id, k);
        subs += '<button type="button" class="ct-sub' + (cur ? ' on' : '') + '" data-ct-sel="' + t.id + '/' + k + '"' + (cur ? ' aria-current="true"' : '') + '><span>' + prEsc(name || 'Sin nombre') + '</span>' + (draft ? '<small>Borrador</small>' : '') + '</button>';
      }
      subs = '<div class="ct-subs">' + subs + '<button type="button" class="ct-addsub" data-ct-addsub="' + t.id + '">+ Agregar subtema</button></div>';
    }
    var nm = ctTName(t), adv = ctAvOf(ctLvName())[t.id];
    var tag = ctTIsDraft(t) ? '<small class="ct-ttag dr">Borrador</small>' : adv ? '<small class="ct-ttag av">Avanzado</small>' : '';
    return '<div class="ct-top"><div class="ct-trow"><button type="button" class="ct-th' + (open ? ' open' : '') + '" data-ct-tog="' + t.id + '" aria-expanded="' + open + '"><span class="ct-gl" aria-hidden="true">' + prEsc(ctTGlyph(t) || '') + '</span><span class="ct-tn"><b>' + prEsc(nm || 'Sin nombre') + '</b>' + tag + '</span>' +
      '<small class="ct-tc">' + n + '</small>' + PR_IC.chev + '</button>' +
      '<button type="button" class="ct-tedit" data-ct-tedit="' + t.id + '" aria-label="Editar el tema ' + prEsc(nm) + '" title="Editar tema"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg></button></div>' + subs + '</div>';
  }).join('');
}
function ctRowMeta(sec, r) { return sec === 'rec' ? prEsc(r.fuente || '') : (r.rating ? r.rating : ''); }
function ctForm(sec, r, isNew) {
  r = r || {};
  var sel = function (id, opts, v) { return '<select id="' + id + '" class="pr-in" data-ctf="' + id.slice(3) + '">' + opts.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select>'; };
  var inp = function (id, label, v, type, ph) { return '<div class="ct-fl"><label for="' + id + '">' + label + '</label><input id="' + id + '" class="pr-in" data-ctf="' + id.slice(3) + '" type="' + (type || 'text') + '" value="' + prEsc(v == null ? '' : v) + '"' + (ph ? ' placeholder="' + ph + '"' : '') + '></div>'; };
  var f = sec === 'rec'
    ? inp('ctfurl', 'Enlace', r.url, 'url', 'https://') + '<div class="ct-fl"><label for="ctftipo">Tipo</label>' + sel('ctftipo', Object.keys(CT_TYPES), r.tipo || 'Artículo') + '</div>' + inp('ctftitulo', 'Título', r.titulo) + inp('ctffuente', 'Fuente', r.fuente, 'text', 'Ej. Codeforces')
    : inp('ctfurl', 'Enlace del problema', r.url, 'url', 'https://') + '<div class="ct-fl"><label for="ctfplat">Plataforma</label>' + sel('ctfplat', CT_PLATS, r.plat || (sec === 'cf' ? 'Codeforces' : 'CSES')) + '</div>' + inp('ctfnombre', 'Nombre', r.nombre) + inp('ctfrating', 'Rating', r.rating, 'number', 'Ej. 1200');
  return '<div class="ct-form" role="group" aria-label="' + (isNew ? 'Agregar' : 'Editar') + '"><div class="ct-fgrid">' + f + '</div>' + (CT.err ? '<p class="ct-err" role="alert">' + prEsc(CT.err) + '</p>' : '') +
    '<div class="ct-facts"><button type="button" class="pr-btn ghost" data-ct-cancel>Cancelar</button><button type="button" class="pr-btn dark" data-ct-save>' + (isNew ? 'Agregar' : 'Guardar') + '</button></div></div>';
}
function ctSection(sec, d) {
  var S = CT_SECS.filter(function (s) { return s[0] === sec; })[0], list = d[sec] || [];
  var rows = list.map(function (r, i) {
    if (CT.form && CT.form.sec === sec && CT.form.i === i) return ctForm(sec, CT.form.vals || r, false);
    var tag = sec === 'rec' ? r.tipo : r.plat, col = sec === 'rec' ? (CT_TYPES[r.tipo] || '#45405F') : (CT_PINK[r.plat] || '#45405F');
    var name = sec === 'rec' ? r.titulo : r.nombre;
    return '<div class="ct-row" draggable="true" data-ct-row="' + sec + ':' + i + '"><button type="button" class="ct-grip" data-ct-grip="' + sec + ':' + i + '" aria-label="Mover ' + prEsc(name) + '. Arrastra o usa las flechas arriba y abajo">' + PR_IC.grip + '</button>' +
      '<span class="ct-tag" style="color:' + col + '"><i style="background:' + col + '"></i>' + prEsc(tag) + '</span>' +
      '<span class="ct-name"><b>' + prEsc(name) + '</b><a href="' + prEsc(r.url) + '" target="_blank" rel="noopener">' + prEsc(String(r.url || '').replace(/^https?:\/\/(www\.)?/, '')) + '</a></span>' +
      '<span class="ct-meta">' + ctRowMeta(sec, r) + '</span>' +
      '<button type="button" class="pr-btn sm" data-ct-edit="' + sec + ':' + i + '">Editar</button><button type="button" class="ct-del" data-ct-del="' + sec + ':' + i + '" aria-label="Quitar ' + prEsc(name) + '">' + PR_IC.del + '</button></div>';
  }).join('');
  var adding = CT.form && CT.form.sec === sec && CT.form.i === -1;
  return '<section class="pr-card ct-sec"><h2 class="pr-dsp">' + S[1] + '</h2>' + (rows || (adding ? '' : '<p class="pr-empty">Todavía no hay nada en esta sección.</p>')) +
    (adding ? ctForm(sec, CT.form.vals || null, true) : '<button type="button" class="ct-add" data-ct-add="' + sec + '">' + S[2] + '</button>') + '</section>';
}
function ctMain() {
  if (!CT.tid) return '<section class="pr-card"><p class="pr-empty">Este nivel todavía no tiene temas.</p></section>';
  var d = ctCurrent(CT.tid, CT.k), draft = ctIsDraft(CT.tid, CT.k) || ctIsNew(CT.tid, CT.k), isNew = ctIsNew(CT.tid, CT.k);
  return '<section class="pr-card ct-head"><div class="ct-hrow"><div><h2 class="pr-dsp" id="ct-title">' + prEsc(d.name || 'Sin nombre') + '</h2>' +
      '<span class="ct-st' + (draft ? ' dr' : '') + '"><i></i>' + (draft ? 'Borrador' : 'Publicado') + '</span></div>' +
      '<div class="ct-acts">' + (draft ? '<button type="button" class="pr-btn ghost" data-ct-discard>Descartar borrador</button>' : '') +
      (isNew ? '' : '<a class="pr-btn" href="#/sub/' + CT.tid + '/' + CT.k + '">Ver como alumno</a>') +
      '<button type="button" class="pr-btn dark" data-ct-pub' + (draft ? '' : ' disabled') + '>Publicar cambios</button></div></div>' +
      (CT.err && !CT.form ? '<p class="ct-err" role="alert">' + prEsc(CT.err) + '</p>' : '') +
      '<div class="ct-fields"><div class="ct-fl"><label for="ct-name">Nombre del subtema</label><input id="ct-name" class="pr-in" value="' + prEsc(d.name) + '" data-ct-name></div>' +
      '<div class="ct-fl wide"><label for="ct-desc">Descripción para el alumno</label><textarea id="ct-desc" class="pr-in" rows="2" data-ct-desc placeholder="Una o dos líneas sobre qué se aprende aquí">' + prEsc(d.desc || '') + '</textarea></div></div></section>' +
    CT_SECS.map(function (s) { return ctSection(s[0], d); }).join('');
}
function viewContenido() {
  ctEnsure();
  return '<div class="pr-page">' + prHero('Contenido', 'contenido', prTabs(CT_LVS.map(function (l) { return [l[0], l[1], l[2]]; }), CT.lv, 'data-ct-lv', 'Nivel'), true) +
    '<div id="ct-top">' + ctTopBars() + '</div><div class="ct-cols"><aside class="pr-card ct-tree" aria-label="Temas y subtemas"><div id="ct-tree">' + ctTree() + '</div><button type="button" class="ct-addtema" data-ct-addtema>+ Agregar tema a <span id="ct-lvname">' + ctLvName() + '</span></button></aside><main class="ct-main" id="ct-main">' + ctMain() + '</main></div></div>';
}
function ctRender(focusSel) {
  ctEnsure();
  var tabs = document.querySelector('.pr-hero .pr-tabs'), tr = document.getElementById('ct-tree'), m = document.getElementById('ct-main');
  if (!m) return;
  if (tabs) tabs.outerHTML = prTabs(CT_LVS.map(function (l) { return [l[0], l[1], l[2]]; }), CT.lv, 'data-ct-lv', 'Nivel');
  tr.innerHTML = ctTree(); m.innerHTML = ctMain();
  var tb = document.getElementById('ct-top'); if (tb) tb.innerHTML = ctTopBars();
  var ln = document.getElementById('ct-lvname'); if (ln) ln.textContent = ctLvName();
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}
// lee el enlace pegado y completa plataforma, tipo, fuente o nombre (en la versión real, la API de Codeforces trae nombre y rating)
function ctSniff(url) {
  var u = String(url || '').toLowerCase(), o = {};
  if (/codeforces\.com\/blog/.test(u)) { o.tipo = 'Blog'; o.fuente = 'Codeforces'; }
  else if (/youtube\.com|youtu\.be/.test(u)) { o.tipo = 'Video'; o.fuente = 'YouTube'; }
  else if (/\.pdf($|\?)/.test(u)) o.tipo = 'Libro';
  else if (/cp-algorithms/.test(u)) { o.tipo = 'Artículo'; o.fuente = 'cp-algorithms'; }
  if (/codeforces\.com/.test(u)) { o.plat = 'Codeforces'; var m = u.match(/(?:problemset\/problem|contest)\/(\d+)\/(?:problem\/)?([a-z]\d?)/); if (m) o.nombre = 'Codeforces ' + m[1] + m[2].toUpperCase(); }
  else if (/cses\.fi/.test(u)) { o.plat = 'CSES'; var c = u.match(/task\/(\d+)/); if (c) o.nombre = 'CSES ' + c[1]; }
  else if (/atcoder\.jp/.test(u)) { o.plat = 'AtCoder'; var a = u.match(/tasks\/([a-z0-9_]+)/); if (a) o.nombre = a[1].toUpperCase().replace(/_/g, ' '); }
  else if (/vjudge/.test(u)) o.plat = 'vjudge';
  else if (/spoj/.test(u)) o.plat = 'SPOJ';
  if (!o.fuente) { var h = u.match(/^https?:\/\/(?:www\.)?([^\/]+)/); if (h) o.fuente = h[1]; }
  return o;
}
function ctFormRead() {
  var o = {}; document.querySelectorAll('#ct-main [data-ctf]').forEach(function (el) { o[el.dataset.ctf] = el.value.trim(); }); return o;
}
function ctSaveForm() {
  var f = ctFormRead(), sec = CT.form.sec, d = JSON.parse(JSON.stringify(ctCurrent(CT.tid, CT.k)));
  CT.form.vals = f; // si falta algo, el formulario vuelve con lo que ya se escribió
  if (!/^https?:\/\/\S+\.\S+/.test(f.url || '')) { CT.err = 'Pega un enlace completo que empiece con https://'; return ctRender('#ctfurl'); }
  var row;
  if (sec === 'rec') { if (!f.titulo) { CT.err = 'El recurso necesita un título.'; return ctRender('#ctftitulo'); } row = { tipo: f.tipo, titulo: f.titulo, fuente: f.fuente, url: f.url }; }
  else {
    if (!f.nombre) { CT.err = 'El problema necesita un nombre.'; return ctRender('#ctfnombre'); }
    var r = f.rating ? Math.round(+f.rating) : '';
    if (f.rating && (!(r >= 0) || r > 4000)) { CT.err = 'El rating debe ser un número entre 0 y 4000.'; return ctRender('#ctfrating'); }
    row = { plat: f.plat, nombre: f.nombre, url: f.url, rating: r };
  }
  d[sec] = d[sec] || [];
  if (CT.form.i < 0) d[sec].push(row); else d[sec][CT.form.i] = row;
  ctPut(CT.tid, CT.k, d); CT.form = null; CT.err = ''; ctRender();
}
function ctEnter() { prSync(); }
function prEnter() { prSync(); }
function pnEnter() { prSync(); }

/* ---------- eventos ---------- */
document.addEventListener('click', function (e) {
  if (!document.querySelector('.pr-page')) return;
  var b;
  // panel
  if ((b = e.target.closest('[data-pr-per]'))) { PR.per = b.dataset.prPer; PR.off = 0; return prRender(); }
  if ((b = e.target.closest('[data-pr-off]'))) { if (b.disabled) return; PR.off = Math.max(0, PR.off + (+b.dataset.prOff)); return prRender('[data-pr-off="' + b.dataset.prOff + '"]:not([disabled])'); }
  if ((b = e.target.closest('[data-pr-lv]'))) { PR.lv = b.dataset.prLv; return prRender(); }
  if (e.target.closest('[data-pr-csv]')) return prCsv();
  // contenido
  if ((b = e.target.closest('[data-ct-lv]'))) { CT.lv = b.dataset.ctLv; CT.tid = null; CT.form = null; CT.err = ''; return ctRender(); }
  if ((b = e.target.closest('[data-ct-tog]'))) { var id = b.dataset.ctTog; CT.open[id] = !CT.open[id]; return ctRender('[data-ct-tog="' + id + '"]'); }
  if ((b = e.target.closest('[data-ct-sel]'))) { var p = b.dataset.ctSel.split('/'); CT.tid = p[0]; CT.k = +p[1]; CT.form = null; CT.err = ''; return ctRender('[data-ct-sel="' + b.dataset.ctSel + '"]'); }
  if ((b = e.target.closest('[data-ct-addsub]'))) {
    var t = ctTopic(b.dataset.ctAddsub), k = ctCount(t, true);
    ctPut(t.id, k, { name: 'Nuevo subtema', desc: '', rec: [], ese: [], cf: [], ext: [], nuevo: true });
    CT.tid = t.id; CT.k = k; CT.form = null; CT.err = ''; ctRender('#ct-name');
    var n = document.getElementById('ct-name'); if (n) n.select();
    return;
  }
  if ((b = e.target.closest('[data-ct-add]'))) { CT.form = { sec: b.dataset.ctAdd, i: -1 }; CT.err = ''; return ctRender('#ctfurl'); }
  if ((b = e.target.closest('[data-ct-edit]'))) { var q = b.dataset.ctEdit.split(':'); CT.form = { sec: q[0], i: +q[1] }; CT.err = ''; return ctRender('#ctfurl'); }
  if (e.target.closest('[data-ct-cancel]')) { var s0 = CT.form && CT.form.sec; CT.form = null; CT.err = ''; return ctRender(s0 ? '[data-ct-add="' + s0 + '"]' : null); }
  if (e.target.closest('[data-ct-save]')) return ctSaveForm();
  if ((b = e.target.closest('[data-ct-del]'))) {
    var x = b.dataset.ctDel.split(':'), d = JSON.parse(JSON.stringify(ctCurrent(CT.tid, CT.k))), gone = d[x[0]].splice(+x[1], 1)[0];
    ctPut(CT.tid, CT.k, d); CT.form = null; ctRender('[data-ct-add="' + x[0] + '"]');
    ctToast('Quitaste "' + (gone.titulo || gone.nombre) + '". Si fue un error, descarta el borrador.');
    return;
  }
  if (e.target.closest('[data-ct-addtema]')) return ctTDialog(null);
  if ((b = e.target.closest('[data-ct-tedit]'))) return ctTDialog(b.dataset.ctTedit);
  if (e.target.closest('[data-ct-tmpub]')) return ctTmPublish();
  if (e.target.closest('[data-ct-tmdis]')) return ctTmDiscard();
  if (e.target.closest('[data-ct-planed]')) { CT.plan = !CT.plan; return ctRender('[data-ct-planed]'); }
  if ((b = e.target.closest('[data-ct-av]'))) {
    var av = ctAvAll(), S = cyStatus(cyData()), lvn = ctLvName(), cur = ((av[S.cur.id] = av[S.cur.id] || {})[lvn] = av[S.cur.id][lvn] || {}), tid = b.dataset.ctAv, nm2 = ctTName(ctTopic(tid));
    if (cur[tid]) delete cur[tid]; else cur[tid] = lgToday();
    ctSave('gpc:ct:avanzados', av); ctRender('[data-ct-av="' + tid + '"]');
    return ctToast(cur[tid] ? lvn + ' avanzó ' + nm2 + ' en este ciclo.' : 'Quitaste ' + nm2 + ' de los temas avanzados.');
  }
  if (e.target.closest('[data-ct-pub]')) return ctPublish();
  if (e.target.closest('[data-ct-discard]')) return ctDiscard();
});
document.addEventListener('input', function (e) {
  if (!document.querySelector('.pr-page')) return;
  var el = e.target;
  if (el.matches('[data-pr-q]')) { PR.q = el.value; var tb = document.getElementById('pr-tbl'); if (tb) tb.innerHTML = prTable(prRows()); return; }
  if (el.matches('[data-ct-name]') || el.matches('[data-ct-desc]')) {
    var d = JSON.parse(JSON.stringify(ctCurrent(CT.tid, CT.k)));
    if (el.matches('[data-ct-name]')) d.name = el.value; else d.desc = el.value;
    ctPut(CT.tid, CT.k, d);
    var h = document.getElementById('ct-title'); if (h) h.textContent = d.name || 'Sin nombre';
    var tr = document.getElementById('ct-tree'); if (tr) tr.innerHTML = ctTree();
    var draft = ctIsDraft(CT.tid, CT.k) || ctIsNew(CT.tid, CT.k), st = document.querySelector('#ct-main .ct-st'), pb = document.querySelector('[data-ct-pub]');
    if (st) { st.classList.toggle('dr', draft); st.lastChild.textContent = draft ? 'Borrador' : 'Publicado'; }
    if (pb) pb.disabled = !draft;
  }
});
// mueve una fila dentro de su sección y deja el foco en su asa
function ctMove(sec, i, j) {
  var d = JSON.parse(JSON.stringify(ctCurrent(CT.tid, CT.k))), L = d[sec];
  if (!L || i === j || j < 0 || j >= L.length) return;
  L.splice(j, 0, L.splice(i, 1)[0]); ctPut(CT.tid, CT.k, d); CT.form = null;
  ctRender('[data-ct-grip="' + sec + ':' + j + '"]');
}
var CT_DRAG = null;
document.addEventListener('dragstart', function (e) {
  var r = e.target.closest && e.target.closest('[data-ct-row]'); if (!r) return;
  var p = r.dataset.ctRow.split(':'); CT_DRAG = { sec: p[0], i: +p[1] };
  e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', r.dataset.ctRow); } catch (x) {}
  setTimeout(function () { r.classList.add('drag'); }, 0);
});
document.addEventListener('dragover', function (e) {
  if (!CT_DRAG) return;
  var r = e.target.closest && e.target.closest('[data-ct-row]'); if (!r || r.dataset.ctRow.split(':')[0] !== CT_DRAG.sec) return;
  e.preventDefault(); e.dataTransfer.dropEffect = 'move';
  var box = r.getBoundingClientRect(), below = e.clientY > box.top + box.height / 2;
  document.querySelectorAll('.ct-row.over-t,.ct-row.over-b').forEach(function (x) { x.classList.remove('over-t', 'over-b'); });
  r.classList.add(below ? 'over-b' : 'over-t');
});
document.addEventListener('drop', function (e) {
  if (!CT_DRAG) return;
  var r = e.target.closest && e.target.closest('[data-ct-row]'), drag = CT_DRAG; CT_DRAG = null;
  if (!r) return; e.preventDefault();
  var p = r.dataset.ctRow.split(':'); if (p[0] !== drag.sec) return;
  var box = r.getBoundingClientRect(), to = +p[1] + (e.clientY > box.top + box.height / 2 ? 1 : 0);
  if (to > drag.i) to--;
  if (to === drag.i) return ctRender();
  ctMove(drag.sec, drag.i, to);
});
document.addEventListener('dragend', function () {
  CT_DRAG = null;
  document.querySelectorAll('.ct-row.drag,.ct-row.over-t,.ct-row.over-b').forEach(function (x) { x.classList.remove('drag', 'over-t', 'over-b'); });
});
document.addEventListener('keydown', function (e) {
  var g = e.target.closest && e.target.closest('[data-ct-grip]'); if (!g || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
  e.preventDefault(); var p = g.dataset.ctGrip.split(':'); ctMove(p[0], +p[1], +p[1] + (e.key === 'ArrowUp' ? -1 : 1));
});
document.addEventListener('change', function (e) {
  if (!e.target.matches || !e.target.matches('#ctfurl')) return;
  var o = ctSniff(e.target.value);
  ['tipo', 'plat', 'fuente', 'nombre'].forEach(function (k) {
    var f = document.getElementById('ctf' + k); if (!f || o[k] == null) return;
    if (f.tagName === 'SELECT' || !f.value.trim()) f.value = o[k];
  });
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('#ct-main [data-ctf]')) return;
  e.preventDefault(); ctSaveForm();
});

ctTmApply();
ctApply();

/* =====================================================================
   LOGROS: editar (origen, condición para programar) y entregar a mano
   Provisional: los cambios viven en este navegador. Los logros automáticos no se calculan aquí;
   la "condición para programar" es la nota para quien los implemente en la versión real.
   ===================================================================== */
var LG = { f: 'todos', sel: null, form: null, pick: false, gsel: null, give: {}, q: '' };
var LG_SRC = { cf: ['Codeforces', '#1F5BA8', 'Se calcula con envíos, rating y contests de Codeforces.'], web: ['La página', '#0B5D55', 'Duelos, simulaciones, problema del día, niveles y ranking del GPC.'], prof: ['El profesor', '#8A4A00', 'No se calcula: se entrega desde Entregar a mano.'] };
var LG_DEF = {
  web: ['pan', 'simulacro', 'fin-tutorial', 'grandes-ligas', 'david', 'expert-dia', 'elegidos', 'primero'],
  prof: ['empieza', 'icpc', 'monas']
};
var LG_SEED = {
  icpc: [['vannana', '2026-11-03'], ['adws', '2026-11-03'], ['div4_enjoyer', '2026-11-03']],
  empieza: ['div4_enjoyer', 'SirNathaN', 'ghostrider101218', 'Jean_Pool', 'adws', 'Chatito17', '_matjavi_', 'vannana', 'AleeAsto', 'zayd.ayasta.dos', 'lu_mendoza', 'valeq', 'brunoUPC', 'dieguito_ac'].map(function (h, i) { return [h, i < 8 ? '2026-03-12' : '2026-08-20']; })
};
var LG_MTN = '<path d="M0 300 L0 190 L160 150 L280 170 L420 110 L520 150 L660 125 L760 160 L880 100 L960 60 L1040 95 L1180 140 L1320 120 L1440 160 L1440 300Z" fill="#E2D9FA"/><path d="M960 60 L996 86 L978 82 L960 96 L942 82 L922 86Z M420 110 L446 128 L432 125 L420 134 L408 125 L394 128Z" fill="#fff" opacity=".9"/><path d="M0 300 L0 225 L200 200 L380 225 L560 195 L760 222 L940 198 L1120 224 L1300 200 L1440 215 L1440 300Z" fill="#CFC2F5"/><path d="M0 300 L0 256 L260 246 L520 260 L780 248 L1040 260 L1300 246 L1440 256 L1440 300Z" fill="#BEADEF"/>';
PR_MTN.logros = LG_MTN;

function lgArr(k) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } }
function lgBase() { if (!GPC._achBase) GPC._achBase = GPC.achievements.slice(); return GPC._achBase; }
function lgEdits() { return ctLoad('gpc:lg:edit'); }
function lgNews() { return lgArr('gpc:lg:nuevos') || []; }
function lgDefSrc(id) { return LG_DEF.prof.indexOf(id) >= 0 ? 'prof' : LG_DEF.web.indexOf(id) >= 0 ? 'web' : 'cf'; }
function lgAll() {
  var ed = lgEdits();
  return lgBase().map(function (a) {
    var e = ed[a.id] || {}, src = e.src || lgDefSrc(a.id);
    return { id: a.id, name: e.name != null ? e.name : a.name, desc: e.desc != null ? e.desc : a.desc, src: src, cond: e.cond != null ? e.cond : (src === 'prof' ? '' : a.desc), prog: !!e.prog, activo: e.activo !== false, art: e.art || a.id, tier: a.tier };
  }).concat(lgNews().map(function (n) {
    return { id: n.id, name: n.name, desc: n.desc, src: n.src, cond: n.cond || '', prog: !!n.prog, activo: n.activo !== false, art: n.art || 'hola', tier: '', isNew: true };
  }));
}
function lgItem(id) { return lgAll().filter(function (x) { return x.id === id; })[0]; }
function lgSave(it) {
  var row = { name: it.name, desc: it.desc, src: it.src, cond: it.cond, prog: !!it.prog, activo: it.activo !== false, art: it.art };
  if (it.isNew) { var L = lgNews().map(function (n) { if (n.id !== it.id) return n; row.id = it.id; return row; }); ctSave('gpc:lg:nuevos', L); }
  else { var ed = lgEdits(); ed[it.id] = row; ctSave('gpc:lg:edit', ed); }
  lgApply();
}
function lgGiven() {
  var v = ctLoad('gpc:lg:entregas');
  if (!localStorage.getItem('gpc:lg:entregas')) { Object.keys(LG_SEED).forEach(function (k) { v[k] = LG_SEED[k].map(function (x) { return { h: x[0], at: x[1], msg: '' }; }); }); }
  return v;
}
function lgHolders(it) {
  if (it.src === 'prof') return (lgGiven()[it.id] || []).length;
  if (it.isNew) return 0;
  var pct = { comun: 85, raro: 45, epico: 18, leyenda: 6 }[it.tier] || 0;
  return RK_MEM.filter(function (m) { return prHash(it.id + m[0]) % 100 < pct; }).length;
}
function lgDate(iso) { var p = String(iso).split('-'); return +p[2] + ' de ' + PR_MES[+p[1] - 1]; }
function lgToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
// lo editado llega a la página Logros: nombres, descripciones, ilustraciones, logros nuevos y entregas a mano
function lgApply() {
  // el usuario de prueba es Jean_Pool (data.js lo crea como tu_handle y index.html lo renombra después)
  var given = lgGiven(), me = typeof RK_ME !== 'undefined' ? RK_ME : GPC.me.handle, base = {}, prev = {};
  lgBase().forEach(function (a) { base[a.id] = a; });
  (GPC.achievements || []).forEach(function (a) { prev[a.id] = a; });
  GPC.achievements = lgAll().filter(function (it) { return it.activo; }).map(function (it) {
    var b = base[it.id] || {}, p = prev[it.id] || b, g = (given[it.id] || []).filter(function (x) { return x.h === me; })[0];
    var mine = it.src === 'prof' ? !!g : !!p.mine;
    return { id: it.id, name: it.name, desc: it.desc, tier: b.tier || 'raro', icon: b.icon || '', color: b.color || '#8B5CF6', artId: it.art, mine: mine, date: mine ? (g ? lgDate(g.at) : p.date) : null };
  });
}

// --- vistas ---
function lgHero(tab) {
  var t = function (href, label, on) { return '<a href="' + href + '"' + (on ? ' aria-current="page"' : '') + '>' + label + '</a>'; };
  return prHero('Logros', 'logros', '<nav class="pr-tabs" aria-label="Vista de logros">' + t('#/panel/logros', 'Editar logros', tab === 'editar') + t('#/panel/logros/entregar', 'Entregar a mano', tab === 'entregar') + '</nav>', true);
}
function lgCard(it) {
  var s = LG_SRC[it.src], on = it.id === LG.sel;
  return '<button type="button" class="lg-card' + (on ? ' on' : '') + (it.activo ? '' : ' off') + '" data-lg-sel="' + it.id + '" aria-pressed="' + on + '"><span class="lg-art">' + (LOGRO_ART[it.art] || '') + '</span>' +
    '<span class="lg-bd"><span class="lg-meta"><span class="lg-src" style="color:' + s[1] + '">' + s[0] + '</span>' + (it.src !== 'prof' && !it.prog ? '<span class="lg-pend">Falta programar</span>' : '') + (it.activo ? '' : '<span class="lg-offt">Desactivado</span>') + '</span>' +
    '<b>' + prEsc(it.name || 'Sin nombre') + '</b><span class="lg-de">' + prEsc(it.desc) + '</span><span class="lg-has">Lo tienen ' + lgHolders(it) + ' de ' + RK_MEM.length + '</span></span></button>';
}
function lgGrid() {
  var all = lgAll(), n = function (k) { return all.filter(function (x) { return k === 'todos' || x.src === k; }).length; };
  var f = [['todos', 'Todos'], ['cf', 'Codeforces'], ['web', 'La página'], ['prof', 'El profesor']].map(function (x) {
    return '<button type="button" class="lg-fb" data-lg-f="' + x[0] + '" aria-pressed="' + (LG.f === x[0]) + '">' + x[1] + '<span>' + n(x[0]) + '</span></button>';
  }).join('');
  return '<div class="lg-filt" role="group" aria-label="Cómo se obtiene">' + f + '</div>' +
    '<button type="button" class="lg-new" data-lg-new><span aria-hidden="true">+</span><b>Nuevo logro</b></button>' +
    all.filter(function (x) { return LG.f === 'todos' || x.src === LG.f; }).map(lgCard).join('');
}
function lgEditor() {
  var it = LG.form; if (!it) return '<p class="pr-empty">Elige un logro para editarlo.</p>';
  var modes = Object.keys(LG_SRC).map(function (k) {
    var on = it.src === k;
    return '<label class="lg-mode' + (on ? ' on' : '') + '"><input type="radio" name="lg-src" value="' + k + '"' + (on ? ' checked' : '') + ' data-lg-src><span><b>' + (k === 'cf' ? 'Automático con Codeforces' : k === 'web' ? 'Automático con la página' : 'Lo entrega el profesor') + '</b><small>' + LG_SRC[k][2] + '</small></span></label>';
  }).join('');
  var arts = LG.pick ? '<div class="lg-picker" role="group" aria-label="Elige una ilustración">' + Object.keys(LOGRO_ART).map(function (k) {
    return '<button type="button" class="lg-pk' + (k === it.art ? ' on' : '') + '" data-lg-art="' + k + '" aria-label="Ilustración ' + k + '" aria-pressed="' + (k === it.art) + '">' + LOGRO_ART[k] + '</button>';
  }).join('') + '</div>' : '';
  var cond = it.src === 'prof'
    ? '<p class="lg-note">Este logro se entrega desde <a href="#/panel/logros/entregar" data-lg-who="' + it.id + '">Entregar a mano</a>.</p>'
    : '<div class="lg-cond"><label for="lg-cond">Condición para programar</label><textarea id="lg-cond" class="pr-in" rows="2" data-lg-in="cond" placeholder="Ej. Ganar más de 100 de rating en un solo contest">' + prEsc(it.cond) + '</textarea>' +
      '<span id="lg-codel">Estado en el código</span><div class="lg-seg" role="radiogroup" aria-labelledby="lg-codel"><button type="button" role="radio" aria-checked="' + !it.prog + '" data-lg-prog="0">Falta programar</button><button type="button" role="radio" aria-checked="' + !!it.prog + '" data-lg-prog="1">Programado</button></div>' +
      '<small>La página no calcula esto sola: esta nota es el recordatorio para quien lo programe.</small></div>';
  var h = lgHolders(it);
  return '<div class="lg-edh"><h2 class="pr-dsp">' + (it.isNew && !lgItem(it.id).desc && it.name === 'Nuevo logro' ? 'Nuevo logro' : 'Editar logro') + '</h2><span class="lg-chip' + (it.activo ? '' : ' off') + '">' + (it.activo ? 'Activo' : 'Desactivado') + '</span></div>' +
    '<div class="lg-artbox"><span class="lg-art">' + (LOGRO_ART[it.art] || '') + '</span><button type="button" class="pr-btn sm" data-lg-pick aria-expanded="' + LG.pick + '">' + (LG.pick ? 'Cerrar ilustraciones' : 'Cambiar ilustración') + '</button></div>' + arts +
    '<div class="ct-fl"><label for="lg-name">Nombre</label><input id="lg-name" class="pr-in" value="' + prEsc(it.name) + '" data-lg-in="name"></div>' +
    '<div class="ct-fl"><label for="lg-desc">Descripción</label><textarea id="lg-desc" class="pr-in" rows="2" data-lg-in="desc">' + prEsc(it.desc) + '</textarea></div>' +
    '<fieldset class="lg-modes"><legend>Cómo se obtiene</legend>' + modes + '</fieldset>' + cond +
    '<p class="lg-holders">Lo tienen <b>' + h + ' de ' + RK_MEM.length + '</b> miembros.' + (it.src === 'prof' ? ' <a href="#/panel/logros/entregar" data-lg-who="' + it.id + '">Ver quiénes</a>' : '') + '</p>' +
    (LG.err ? '<p class="ct-err" role="alert">' + prEsc(LG.err) + '</p>' : '') +
    '<div class="lg-acts"><button type="button" class="pr-btn ghost lg-danger" data-lg-act>' + (it.activo ? 'Desactivar' : 'Activar') + '</button><button type="button" class="pr-btn dark" data-lg-save>Guardar cambios</button></div>';
}
function lgEnsure() {
  var all = lgAll();
  if (!LG.sel || !lgItem(LG.sel)) LG.sel = all[0] && all[0].id;
  if (!LG.form || LG.form.id !== LG.sel) { LG.form = JSON.parse(JSON.stringify(lgItem(LG.sel))); LG.pick = false; LG.err = ''; }
}
function viewLogrosEd(tab) {
  if (tab === 'entregar') return viewLogrosGive();
  lgEnsure();
  return '<div class="pr-page">' + lgHero('editar') + '<div class="ct-cols lg-cols"><main class="lg-grid" id="lg-grid">' + lgGrid() + '</main><aside class="pr-card lg-ed" id="lg-ed" aria-label="Editar logro">' + lgEditor() + '</aside></div></div>';
}
function lgRender(what, focusSel) {
  var g = document.getElementById('lg-grid'), e = document.getElementById('lg-ed');
  if (g && what !== 'ed') g.innerHTML = lgGrid();
  if (e && what !== 'grid') e.innerHTML = lgEditor();
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}

// --- entregar a mano ---
function lgManual() { return lgAll().filter(function (x) { return x.src === 'prof' && x.activo; }); }
function lgGiveBody() {
  var man = lgManual();
  if (!LG.gsel || !man.some(function (x) { return x.id === LG.gsel; })) LG.gsel = man[0] && man[0].id;
  var it = LG.gsel && lgItem(LG.gsel), given = lgGiven(), has = {};
  (it ? given[it.id] || [] : []).forEach(function (x) { has[x.h] = x; });
  var list = '<h2 class="pr-dsp">Se entregan a mano</h2>' + man.map(function (m) {
    var on = m.id === LG.gsel;
    return '<button type="button" class="lg-mi' + (on ? ' on' : '') + '" data-lg-g="' + m.id + '"' + (on ? ' aria-current="true"' : '') + '><span class="lg-art">' + (LOGRO_ART[m.art] || '') + '</span><span><b>' + prEsc(m.name) + '</b><small>Lo tienen ' + lgHolders(m) + '</small></span></button>';
  }).join('') + '<button type="button" class="ct-addsub" data-lg-newman>+ Nuevo logro a mano</button><p class="lg-note">Aquí están solo los logros que entrega el profesor. Los de Codeforces y los de la página se entregan solos.</p>';
  if (!it) return '<aside class="pr-card lg-man">' + list + '</aside><main class="ct-main"><section class="pr-card"><p class="pr-empty">Todavía no hay logros que se entreguen a mano.</p></section></main>';
  var q = LG.q.trim().toLowerCase(), sel = Object.keys(LG.give).filter(function (h) { return LG.give[h] && !has[h]; });
  var people = RK_MEM.filter(function (m) { return !q || m[0].toLowerCase().indexOf(q) >= 0; }).map(function (m) {
    var h = m[0], g = has[h], on = !!LG.give[h] && !g, c = PR_LV[m[2]];
    return '<label class="lg-p' + (g ? ' has' : '') + (on ? ' sel' : '') + '"><input type="checkbox" data-lg-give="' + prEsc(h) + '"' + (g || on ? ' checked' : '') + (g ? ' disabled' : '') + '><span class="pr-av" style="background:' + c[0] + ';color:' + c[1] + '" aria-hidden="true">' + prEsc(h.replace(/^_+/, '').charAt(0).toUpperCase()) + '</span><span><b>' + prEsc(h) + '</b><small>' + (g ? 'Lo tiene desde el ' + lgDate(g.at) : m[2]) + '</small></span></label>';
  }).join('') || '<p class="pr-empty">Ningún miembro coincide con "' + prEsc(LG.q) + '".</p>';
  var log = [];
  man.forEach(function (m) { (given[m.id] || []).forEach(function (x, i) { log.push({ id: m.id, name: m.name, h: x.h, at: x.at, i: i }); }); });
  log.sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
  var names = sel.length > 3 ? sel.slice(0, 3).join(', ') + ' y ' + (sel.length - 3) + ' más' : sel.length > 1 ? sel.slice(0, -1).join(', ') + ' y ' + sel[sel.length - 1] : sel[0] || '';
  return '<aside class="pr-card lg-man">' + list + '</aside><main class="ct-main">' +
    '<section class="pr-card lg-prev"><span class="lg-art">' + (LOGRO_ART[it.art] || '') + '</span><div><span class="lg-src" style="color:#8A4A00">Lo entrega el profesor</span><h2 class="pr-dsp">' + prEsc(it.name) + '</h2><p>' + prEsc(it.desc) + '</p><a href="#/panel/logros" data-lg-edit="' + it.id + '">Editar este logro</a></div></section>' +
    '<section class="pr-card"><div class="pr-th"><h2 class="pr-dsp">¿A quién se lo entregas?</h2><div class="pr-tools"><label class="pr-sr" for="lg-q">Buscar miembro</label><input id="lg-q" class="pr-in" type="search" placeholder="Buscar por handle" value="' + prEsc(LG.q) + '" data-lg-q></div></div>' +
      '<div class="lg-people" id="lg-people">' + people + '</div>' +
      '<div class="ct-fl"><label for="lg-msg">Mensaje para quien lo recibe (opcional)</label><textarea id="lg-msg" class="pr-in" rows="2" data-lg-msg>' + prEsc(LG.msg || '') + '</textarea></div>' +
      '<div class="lg-bar"><span>' + (sel.length ? sel.length + (sel.length === 1 ? ' miembro seleccionado: ' : ' miembros seleccionados: ') + prEsc(names) : 'Marca a quién se lo entregas.') + '</span><button type="button" data-lg-give-go' + (sel.length ? '' : ' disabled') + '>Entregar' + (sel.length ? ' a ' + sel.length + (sel.length === 1 ? ' miembro' : ' miembros') : '') + '</button></div></section>' +
    '<section class="pr-card"><h2 class="pr-dsp">Últimas entregas</h2>' + (log.length ? log.slice(0, 8).map(function (l) {
      return '<div class="lg-log"><b>' + prEsc(l.h) + '</b><span>' + prEsc(l.name) + '</span><small>' + lgDate(l.at) + '</small><button type="button" class="pr-btn ghost sm lg-danger" data-lg-undo="' + l.id + ':' + l.i + '">Quitar</button></div>';
    }).join('') : '<p class="pr-empty">Todavía no entregaste ningún logro.</p>') + '</section></main>';
}
function viewLogrosGive() {
  return '<div class="pr-page">' + lgHero('entregar') + '<div class="ct-cols lg-cols" id="lg-give">' + lgGiveBody() + '</div></div>';
}
function lgGiveRender(focusSel) { var b = document.getElementById('lg-give'); if (b) b.innerHTML = lgGiveBody(); if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); } }

// --- eventos de logros ---
document.addEventListener('click', function (e) {
  if (!document.querySelector('.pr-page')) return;
  var b;
  if ((b = e.target.closest('[data-lg-f]'))) { LG.f = b.dataset.lgF; return lgRender('grid', '[data-lg-f="' + LG.f + '"]'); }
  if ((b = e.target.closest('[data-lg-sel]'))) { LG.sel = b.dataset.lgSel; LG.form = null; lgEnsure(); lgRender(null, '#lg-name'); return; }
  if (e.target.closest('[data-lg-new]') || e.target.closest('[data-lg-newman]')) {
    var man = !!e.target.closest('[data-lg-newman]'), id = 'nuevo-' + Date.now().toString(36), L = lgNews();
    L.push({ id: id, name: 'Nuevo logro', desc: '', src: man ? 'prof' : 'web', cond: '', prog: false, activo: true, art: 'hola' }); ctSave('gpc:lg:nuevos', L);
    LG.sel = id; LG.form = null; lgApply();
    if (man) { location.hash = '#/panel/logros'; return; }
    lgEnsure(); lgRender(null, '#lg-name'); var n = document.getElementById('lg-name'); if (n) n.select(); return;
  }
  if (e.target.closest('[data-lg-pick]')) { LG.pick = !LG.pick; return lgRender('ed', '[data-lg-pick]'); }
  if ((b = e.target.closest('[data-lg-art]'))) { LG.form.art = b.dataset.lgArt; LG.pick = false; return lgRender('ed', '[data-lg-pick]'); }
  if ((b = e.target.closest('[data-lg-prog]'))) { LG.form.prog = b.dataset.lgProg === '1'; return lgRender('ed', '[data-lg-prog="' + b.dataset.lgProg + '"]'); }
  if (e.target.closest('[data-lg-save]')) {
    if (!LG.form.name.trim()) { LG.err = 'El logro necesita un nombre.'; return lgRender('ed', '#lg-name'); }
    LG.err = ''; LG.form.name = LG.form.name.trim(); lgSave(LG.form); LG.form = null; lgEnsure(); lgRender(null);
    return ctToast('Guardaste "' + LG.form.name + '".');
  }
  if (e.target.closest('[data-lg-act]')) {
    var it = lgItem(LG.sel); it.activo = !it.activo; lgSave(it); LG.form.activo = it.activo; lgRender(null, '[data-lg-act]');
    return ctToast(it.activo ? 'Activaste "' + it.name + '".' : 'Desactivaste "' + it.name + '". Ya no aparece en la página Logros.');
  }
  if ((b = e.target.closest('[data-lg-who]'))) { LG.gsel = b.dataset.lgWho; return; }
  if ((b = e.target.closest('[data-lg-edit]'))) { LG.sel = b.dataset.lgEdit; LG.form = null; return; }
  if ((b = e.target.closest('[data-lg-g]'))) { LG.gsel = b.dataset.lgG; LG.give = {}; return lgGiveRender('[data-lg-g="' + LG.gsel + '"]'); }
  if (e.target.closest('[data-lg-give-go]')) {
    var gv = lgGiven(), list = gv[LG.gsel] || [], who = Object.keys(LG.give).filter(function (h) { return LG.give[h] && !list.some(function (x) { return x.h === h; }); });
    if (!who.length) return;
    who.forEach(function (h) { list.push({ h: h, at: lgToday(), msg: (LG.msg || '').trim(), aviso: true, by: (enSession() || {}).handle || 'Rodo' }); });
    gv[LG.gsel] = list; ctSave('gpc:lg:entregas', gv); LG.give = {}; LG.msg = ''; lgApply(); lgGiveRender();
    return ctToast('Entregaste "' + lgItem(LG.gsel).name + '" a ' + who.length + (who.length === 1 ? ' miembro.' : ' miembros.'));
  }
  if ((b = e.target.closest('[data-lg-undo]'))) {
    var u = b.dataset.lgUndo.split(':'), gv2 = lgGiven(), gone = (gv2[u[0]] || []).splice(+u[1], 1)[0];
    ctSave('gpc:lg:entregas', gv2); lgApply(); lgGiveRender();
    return ctToast('Quitaste el logro a ' + (gone ? gone.h : 'ese miembro') + '.');
  }
});
document.addEventListener('input', function (e) {
  if (!document.querySelector('.pr-page')) return;
  var el = e.target;
  if (el.dataset && el.dataset.lgIn && LG.form) { LG.form[el.dataset.lgIn] = el.value; return; }
  if (el.matches && el.matches('[data-lg-q]')) { LG.q = el.value; var p = document.getElementById('lg-people'); if (p) { var tmp = document.createElement('div'); tmp.innerHTML = lgGiveBody(); var np = tmp.querySelector('#lg-people'); if (np) p.innerHTML = np.innerHTML; } return; }
  if (el.matches && el.matches('[data-lg-msg]')) { LG.msg = el.value; }
});
document.addEventListener('change', function (e) {
  var el = e.target; if (!el.dataset) return;
  if (el.dataset.lgSrc !== undefined && LG.form) { LG.form.src = el.value; return lgRender('ed', 'input[name="lg-src"][value="' + el.value + '"]'); }
  if (el.dataset.lgGive !== undefined) { LG.give[el.dataset.lgGive] = el.checked; var keep = el.dataset.lgGive; lgGiveRender('[data-lg-give="' + keep + '"]'); }
});

lgApply();

/* =====================================================================
   ANUNCIOS: el profesor los publica para todos o por nivel; los alumnos los ven en Training
   Provisional: viven en este navegador.
   ===================================================================== */
var AN = { aud: { Todos: true }, msg: '', when: 'ahora', at: '', until: 'semana', untilDate: '', prev: 'Junior', tab: 'activos', edit: null, err: '' };
var AN_LV = ['Beginner', 'Junior', 'Senior'];
var AN_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4a1 1 0 0 0 1 1h3l6 4V5L8 9H5a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/></svg>';
function anPad(n) { return ('0' + n).slice(-2); }
function anIsoDate(d) { return d.getFullYear() + '-' + anPad(d.getMonth() + 1) + '-' + anPad(d.getDate()); }
function anIsoLocal(d) { return anIsoDate(d) + 'T' + anPad(d.getHours()) + ':' + anPad(d.getMinutes()); }
function anAdd(days) { var d = new Date(); d.setDate(d.getDate() + days); return d; }
function anAll() {
  var v = lgArr('gpc:anuncios');
  if (!v) { // ejemplos la primera vez, con fechas cerca de hoy
    v = [{ id: 'a1', msg: 'Este sábado hay contest interno a las 10:00 en vjudge. Traigan su laptop cargada.', aud: ['Todos'], at: anIsoLocal(anAdd(-1)), until: anIsoDate(anAdd(4)) },
      { id: 'a2', msg: 'Senior: simulacro ICPC el miércoles a las 6 p. m. en el aula 404.', aud: ['Senior'], at: anIsoLocal(anAdd(-2)), until: anIsoDate(anAdd(1)) },
      { id: 'a3', msg: 'Beginner: repasen Sumas prefijas antes de la clase del viernes.', aud: ['Beginner'], at: anIsoLocal(anAdd(-12)), until: anIsoDate(anAdd(-5)) }];
    ctSave('gpc:anuncios', v);
  }
  return v;
}
function anState(a) { var now = anIsoLocal(new Date()), today = anIsoDate(new Date()); return a.at > now ? 'programados' : (!a.until || a.until >= today) ? 'activos' : 'pasados'; }
function anFor(lv, a) { return a.aud.indexOf('Todos') >= 0 || a.aud.indexOf(lv) >= 0; }
function anCount(aud) { if (aud.Todos) return RK_MEM.length; return RK_MEM.filter(function (m) { return aud[m[2]]; }).length; }
function anAudLabel(aud) { return aud.indexOf('Todos') >= 0 ? 'Todos' : aud.join(' y '); }
function anAudDot(aud) { return aud.indexOf('Todos') >= 0 ? '#1E1B3A' : PR_LV[aud[0]] ? PR_LV[aud[0]][2] : '#1E1B3A'; }
function anWhen(iso) { var p = iso.split('T'), d = p[0].split('-'); return +d[2] + ' de ' + PR_MES[+d[1] - 1] + (p[1] ? ', ' + p[1] : ''); }
function anUntilTxt(a) { return a.until ? 'Hasta el ' + lgDate(a.until) : 'Hasta que lo quites'; }

// --- página del profesor ---
function anComposer() {
  var aud = ['Todos'].concat(AN_LV).map(function (k) {
    var on = !!AN.aud[k], n = k === 'Todos' ? RK_MEM.length : RK_MEM.filter(function (m) { return m[2] === k; }).length, c = k === 'Todos' ? ['#EDE7FB', '#1E1B3A'] : [PR_LV[k][0], PR_LV[k][2]];
    return '<label class="an-aud' + (on ? ' on' : '') + '"><input type="checkbox" data-an-aud="' + k + '"' + (on ? ' checked' : '') + '><span class="an-ai" style="background:' + c[0] + '"><i style="background:' + c[1] + '"></i></span><span><b>' + k + '</b><small>' + n + ' miembros</small></span></label>';
  }).join('');
  var n = anCount(AN.aud), opt = function (v, t, cur) { return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + t + '</option>'; };
  return '<h2 class="pr-dsp" id="an-new">' + (AN.edit ? 'Editar anuncio' : 'Nuevo anuncio') + '</h2>' +
    '<fieldset class="an-auds"><legend>¿Para quién?</legend><div>' + aud + '</div></fieldset>' +
    '<div class="ct-fl"><label for="an-msg">Mensaje</label><textarea id="an-msg" class="pr-in" rows="3" maxlength="280" data-an-msg placeholder="Ej. Este sábado hay contest interno a las 10:00">' + prEsc(AN.msg) + '</textarea><small class="an-cnt" id="an-cnt">' + AN.msg.length + ' de 280</small></div>' +
    '<div class="an-two"><div class="ct-fl"><label for="an-when">Publicar</label><select id="an-when" class="pr-in" data-an-when>' + opt('ahora', 'Ahora', AN.when) + opt('manana', 'Mañana a las 8:00', AN.when) + opt('fecha', 'Elegir fecha y hora', AN.when) + '</select>' +
      (AN.when === 'fecha' ? '<label class="pr-sr" for="an-at">Fecha y hora de publicación</label><input id="an-at" class="pr-in" type="datetime-local" data-an-at value="' + AN.at + '">' : '') + '</div>' +
    '<div class="ct-fl"><label for="an-until">Se muestra hasta</label><select id="an-until" class="pr-in" data-an-until>' + opt('semana', 'En una semana', AN.until) + opt('fecha', 'Elegir fecha', AN.until) + opt('siempre', 'Hasta que lo quite', AN.until) + '</select>' +
      (AN.until === 'fecha' ? '<label class="pr-sr" for="an-ud">Último día</label><input id="an-ud" class="pr-in" type="date" data-an-ud value="' + AN.untilDate + '">' : '') + '</div></div>' +
    (AN.err ? '<p class="ct-err" role="alert">' + prEsc(AN.err) + '</p>' : '') +
    '<div class="an-acts">' + (AN.edit ? '<button type="button" class="pr-btn ghost" data-an-cancel>Cancelar edición</button>' : '') +
      '<button type="button" class="pr-btn dark" data-an-pub' + (n ? '' : ' disabled') + '>' + (AN.edit ? 'Guardar cambios' : 'Publicar a ' + n + (n === 1 ? ' miembro' : ' miembros')) + '</button></div>';
}
function anPreview() {
  var lv = AN.prev, who = (RK_MEM.filter(function (m) { return m[2] === lv; })[0] || ['tu_handle'])[0];
  var draft = AN.msg.trim() ? { id: 'draft', msg: AN.msg.trim(), aud: Object.keys(AN.aud).filter(function (k) { return AN.aud[k]; }), at: '', until: '' } : null;
  var reaches = draft && anFor(lv, draft);
  var others = anAll().filter(function (a) { return a.id !== AN.edit && anState(a) === 'activos' && anFor(lv, a); });
  var list = (reaches ? [draft] : []).concat(others);
  var tabs = AN_LV.map(function (k) { return '<button type="button" data-an-prev="' + k + '" aria-pressed="' + (k === lv) + '">' + k + '</button>'; }).join('');
  return '<div class="an-ph"><h2 class="pr-dsp">Así lo verá un miembro</h2><div class="pr-tabs an-vs" role="group" aria-label="Ver como">' + tabs + '</div></div>' +
    '<div class="an-tr"><p class="an-hi">Hola de nuevo, ' + prEsc(who) + '.</p><div class="an-chips"><span class="an-chip">Problema del día</span><span class="an-chip">Cuaderno</span>' +
      (list.length ? '<span class="an-chip an-on"><span class="an-pi">' + AN_IC + '</span>Anuncios<em>' + list.length + '</em></span>' : '') + '</div>' +
      (list.length ? '<div class="an-pv">' + list.map(function (a) { return '<div class="an-item' + (a.id === 'draft' ? ' draft' : '') + '"><b>Rodo</b><span>' + prEsc(a.msg) + '</span></div>'; }).join('') + '</div>'
        : '<p class="an-none">' + (draft ? 'Este anuncio no le llega a un miembro ' + lv + '.' : 'Escribe un mensaje para verlo aquí.') + '</p>') +
      '<svg viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 250 L0 190 L160 120 L260 160 L420 60 L520 110 L610 40 L700 20 L760 70 L880 30 L1000 120 L1120 80 L1260 150 L1440 100 L1440 250Z" fill="#D3C6F5"/><path d="M0 250 L0 220 L200 170 L380 210 L560 150 L740 200 L920 160 L1100 210 L1300 170 L1440 200 L1440 250Z" fill="#B8A6EE"/><path d="M0 260 L0 240 L240 220 L520 245 L800 225 L1100 248 L1440 232 L1440 260Z" fill="#F7F4FE"/></svg></div>' +
    '<p class="lg-note">Los miembros lo ven en la píldora Anuncios de Training, junto a Problema del día y Cuaderno.</p>';
}
function anList() {
  var all = anAll(), by = function (t) { return all.filter(function (a) { return anState(a) === t; }); };
  var tabs = [['activos', 'Activos'], ['programados', 'Programados'], ['pasados', 'Pasados']].map(function (t) { return '<button type="button" data-an-tab="' + t[0] + '" aria-pressed="' + (AN.tab === t[0]) + '">' + t[1] + ' <span>' + by(t[0]).length + '</span></button>'; }).join('');
  var rows = by(AN.tab).sort(function (a, b) { return a.at < b.at ? 1 : -1; }).map(function (a) {
    return '<div class="an-row"><span class="an-msg">' + prEsc(a.msg) + '</span><span class="an-tag"><i style="background:' + anAudDot(a.aud) + '"></i>' + anAudLabel(a.aud) + '</span><small>' + (AN.tab === 'programados' ? 'Se publica el ' + anWhen(a.at) : anUntilTxt(a)) + '</small>' +
      '<button type="button" class="pr-btn ghost sm" data-an-edit="' + a.id + '">Editar</button><button type="button" class="pr-btn ghost sm lg-danger" data-an-del="' + a.id + '">Quitar</button></div>';
  }).join('');
  return '<div class="pr-th"><h2 class="pr-dsp">Tus anuncios</h2><div class="pr-tabs an-st" role="group" aria-label="Estado">' + tabs + '</div></div>' + (rows || '<p class="pr-empty">No hay anuncios ' + (AN.tab === 'activos' ? 'activos' : AN.tab) + '.</p>');
}
function viewAnuncios() {
  return '<div class="pr-page">' + prHero('Anuncios', 'panel', '', true) +
    '<div class="ct-cols an-cols"><section class="pr-card an-comp" id="an-comp" aria-labelledby="an-new">' + anComposer() + '</section>' +
    '<section class="an-prev" id="an-prev">' + anPreview() + '</section>' +
    '<section class="pr-card an-list" id="an-list">' + anList() + '</section></div></div>';
}
function anRender(what, focusSel) {
  var map = { comp: ['an-comp', anComposer], prev: ['an-prev', anPreview], list: ['an-list', anList] };
  (what ? what.split(' ') : ['comp', 'prev', 'list']).forEach(function (k) { var el = document.getElementById(map[k][0]); if (el) el.innerHTML = map[k][1](); });
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}
function anReset() { AN.aud = { Todos: true }; AN.msg = ''; AN.when = 'ahora'; AN.at = ''; AN.until = 'semana'; AN.untilDate = ''; AN.edit = null; AN.err = ''; }
function anPublish() {
  var aud = Object.keys(AN.aud).filter(function (k) { return AN.aud[k]; }), msg = AN.msg.trim();
  if (!msg) { AN.err = 'Escribe el mensaje del anuncio.'; return anRender('comp', '#an-msg'); }
  if (!aud.length) { AN.err = 'Elige al menos un nivel.'; return anRender('comp'); }
  var at = AN.when === 'ahora' ? anIsoLocal(new Date()) : AN.when === 'manana' ? anIsoDate(anAdd(1)) + 'T08:00' : AN.at;
  if (!at) { AN.err = 'Elige la fecha y hora de publicación.'; return anRender('comp', '#an-at'); }
  var until = AN.until === 'siempre' ? '' : AN.until === 'semana' ? anIsoDate(new Date(new Date(at.slice(0, 10) + 'T12:00').getTime() + 7 * 864e5)) : AN.untilDate;
  if (AN.until === 'fecha' && !until) { AN.err = 'Elige hasta qué día se muestra.'; return anRender('comp', '#an-ud'); }
  if (until && until < at.slice(0, 10)) { AN.err = 'El último día no puede ser antes de la publicación.'; return anRender('comp', '#an-ud'); }
  var all = anAll(), row = { id: AN.edit || 'a' + Date.now().toString(36), msg: msg, aud: aud.indexOf('Todos') >= 0 ? ['Todos'] : aud, at: at, until: until };
  if (AN.edit) all = all.map(function (a) { return a.id === AN.edit ? row : a; }); else all.push(row);
  ctSave('gpc:anuncios', all);
  var n = anCount(AN.aud), wasEdit = !!AN.edit;
  AN.tab = anState(row); anReset(); anRender();
  ctToast(wasEdit ? 'Guardaste el anuncio.' : row.at > anIsoLocal(new Date()) ? 'Programaste el anuncio para el ' + anWhen(row.at) + '.' : 'Publicaste el anuncio para ' + n + (n === 1 ? ' miembro.' : ' miembros.'));
}

// --- píldora y lista para los alumnos en Training ---
function anMyLevel() {
  var s = typeof enSession === 'function' && enSession(), h = (s && s.handle) || (typeof RK_ME !== 'undefined' ? RK_ME : '');
  var m = RK_MEM.filter(function (x) { return x[0].toLowerCase() === String(h).toLowerCase(); })[0];
  return m ? m[2] : 'Beginner';
}
function anMine() {
  var prof = typeof enProf === 'function' && enProf(), lv = anMyLevel();
  return anAll().filter(function (a) { return anState(a) === 'activos' && (prof || anFor(lv, a)); }).sort(function (a, b) { return a.at < b.at ? 1 : -1; });
}
// lo visto se guarda por usuario
function anSeenKey() { var s = typeof enSession === 'function' && enSession(); return 'gpc:anuncios:vistos:' + ((s && s.handle) || 'anon'); }
function anSeen() { return ctLoad(anSeenKey()); }
function anPill() {
  var list = anMine(), avs = avMine(); if (!list.length && !avs.length) return '';
  var seen = anSeen(), nw = list.filter(function (a) { return !seen[a.id]; }).length + avs.length;
  return '<button type="button" class="pdb anb" data-an-open><span class="pdi">' + AN_IC + '</span><b>Anuncios</b>' + (nw ? '<span class="pdl">' + nw + (nw === 1 ? ' nuevo' : ' nuevos') + '</span>' : '') +
    '<svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>';
}
function anOpen() {
  // primero los avisos personales, uno por uno; después los anuncios
  AV.list = avMine(); AV.i = 0;
  if (AV.list.length) return avShow();
  anList2();
}
function anList2() {
  var list = anMine(), seen = anSeen(), box = document.getElementById('popbox');
  box.classList.remove('av');
  box.classList.add('an');
  box.innerHTML = '<div class="an-pop"><div class="an-poph"><span class="an-pi">' + AN_IC + '</span><h3 class="dsp">Anuncios</h3></div>' +
    list.map(function (a) { return '<article class="an-art' + (seen[a.id] ? '' : ' nw') + '"><div><b>Rodo' + (seen[a.id] ? '' : ' <span class="an-new">Nuevo</span>') + '</b><small>' + anWhen(a.at.slice(0, 10)) + '</small></div><p>' + prEsc(a.msg) + '</p></article>'; }).join('') +
    (list.length ? '' : '<p class="an-none0">No hay anuncios del grupo por ahora.</p>') +
    '<button class="btn" id="pclose">Cerrar</button></div>';
  document.getElementById('pop').classList.add('open');
  list.forEach(function (a) { seen[a.id] = 1; }); ctSave(anSeenKey(), seen);
  var pill = document.querySelector('.anb .pdl'); if (pill) pill.remove();
  var c = document.getElementById('pclose'); if (c) c.focus();
}

/* ---------- AVISOS personales junto a los anuncios (RF-ANU-05 a 07) ----------
   Nuevo nivel: al empezar el ciclo (de las opciones del ciclo actual) o cuando un profesor lo cambia en Miembros.
   Logro entregado a mano: de las entregas del profesor. Cuentan como nuevos hasta abrirlos y luego se quitan.
   Si el profesor quita el logro o se elimina el ciclo, el aviso desaparece solo porque sale de esos datos. */
var AV = { list: [], i: 0 };
var AV_PREV = { Junior: 'Beginner', Senior: 'Junior' };
var AV_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
function avMe() { var s = typeof enSession === 'function' && enSession(); return s && s.rol !== 'profesor' ? s.handle : null; }
function avSeenKey(h) { return 'gpc:avisos:vistos:' + h; }
function avMine() {
  var h = avMe(); if (!h) return [];
  var seen = ctLoad(avSeenKey(h)), out = [], me = gmAll().filter(function (m) { return m.h === h; })[0];
  if (!me || me.off) return [];
  // nivel: el profesor lo cambió en Miembros
  (lgArr('gpc:avisos') || []).forEach(function (a) { if (a.h === h) out.push({ id: a.id, k: 'nivel', de: a.de, a: a.a, por: 'prof', at: a.at }); });
  // nivel: promovido al empezar el ciclo actual
  var S = cyStatus(cyData()), c = S.cur;
  if (c && (c.ops || {})[h] === 'up' && AV_PREV[me.lv]) out.push({ id: 'cy-' + c.id + '-' + h, k: 'nivel', de: AV_PREV[me.lv], a: me.lv, por: 'ciclo', ciclo: cyName(c), at: c.ini });
  // logros entregados a mano (solo las entregas nuevas avisan)
  var gv = lgGiven();
  Object.keys(gv).forEach(function (id) {
    var it = lgItem(id); if (!it || !it.activo) return;
    gv[id].forEach(function (x) { if (x.h === h && x.aviso) out.push({ id: 'lg-' + id + '-' + x.at, k: 'logro', name: it.name, art: it.art, msg: x.msg, by: x.by || 'Rodo', at: x.at }); });
  });
  // del nivel queda solo el último cambio
  var niv = out.filter(function (a) { return a.k === 'nivel'; }).sort(function (a, b) { return a.at < b.at ? 1 : -1; })[0];
  return out.filter(function (a) { return !seen[a.id] && (a.k !== 'nivel' || a === niv); }).sort(function (a, b) { return a.at < b.at ? -1 : 1; });
}
function avConfetti() {
  return [[10, 18, '#F5C451', 20], [22, 58, '#F05A8C', -30], [78, 24, '#3B8BEB', 40], [88, 74, '#0F766E', -15], [64, 12, '#8B5CF6', 60], [34, 8, '#F7931E', -50]].map(function (c, i) {
    return '<span class="av-cf" style="left:' + c[0] + '%;top:' + c[1] + 'px;background:' + c[2] + ';--r:' + c[3] + 'deg;animation-delay:' + (i * 60) + 'ms"></span>';
  }).join('');
}
function avShow() {
  var a = AV.list[AV.i], box = document.getElementById('popbox'), n = AV.list.length, anN = anMine().length, last = AV.i === n - 1, h = avMe();
  var seen = ctLoad(avSeenKey(h)); seen[a.id] = 1; ctSave(avSeenKey(h), seen);
  var dots = n > 1 || anN ? '<div class="av-dots" aria-hidden="true">' + AV.list.concat(anN ? [0] : []).map(function (x, i) { return '<span' + (i === AV.i ? ' class="on"' : '') + '></span>'; }).join('') + '</div>' : '';
  var next = last ? (anN ? 'Ver anuncios' : 'Listo') : 'Siguiente';
  var top, go;
  if (a.k === 'nivel') {
    var c = PR_LV[a.a] || PR_LV.Junior;
    top = '<div class="av-top" style="background:linear-gradient(180deg,' + c[0] + ' 0%,#fff 100%)">' + avConfetti() +
      '<span class="av-ic" style="background:' + c[2] + '">' + AV_UP + '</span><p class="av-k" style="color:' + c[1] + '">Nuevo nivel</p><h3 class="dsp" id="av-t">Ahora eres ' + a.a + '</h3>' +
      '<p class="av-p">' + (a.por === 'ciclo' ? 'Subiste de ' + a.de + ' al empezar el ' + a.ciclo + '.' : 'Un profesor te pasó de ' + a.de + ' a ' + a.a + '.') + ' Ya ves los temas de tu nivel y compites en el ranking ' + a.a + '.</p></div>';
    go = '<a class="btn ghost" href="#/training" data-av-go>Ver mis temas</a>';
  } else {
    top = '<div class="av-top" style="background:linear-gradient(180deg,#FFF7E0 0%,#fff 100%)"><span class="av-art">' + (LOGRO_ART[a.art] || '') + '</span><p class="av-k" style="color:#7A4B00">Logro entregado por ' + prEsc(a.by) + '</p><h3 class="dsp" id="av-t">' + prEsc(a.name) + '</h3>' +
      (a.msg ? '<blockquote class="av-q">"' + prEsc(a.msg) + '"<small>' + prEsc(a.by) + ', ' + lgDate(a.at) + '</small></blockquote>' : '') + '</div>';
    go = '<a class="btn ghost" href="#/logros" data-av-go>Ver en Logros</a>';
  }
  box.classList.add('an'); box.classList.add('av');
  box.innerHTML = '<div class="av-card" role="group" aria-labelledby="av-t">' + top + '<div class="av-foot">' + dots +
    '<div class="av-acts">' + go + '<button type="button" class="btn" data-av-next>' + next + '</button></div>' +
    (n > 1 || anN ? '<small class="av-left">' + (AV.i + 1) + ' de ' + n + (n === 1 ? ' aviso' : ' avisos') + (anN ? ', luego ' + (anN === 1 ? 'el anuncio' : 'los ' + anN + ' anuncios') : '') + '</small>' : '') + '</div></div>';
  document.getElementById('pop').classList.add('open');
  avPill();
  var b = box.querySelector('[data-av-next]'); if (b) b.focus();
}
// la píldora baja su contador a medida que abres avisos
function avPill() {
  var pill = document.querySelector('.anb'); if (!pill) return;
  var seen = anSeen(), nw = anMine().filter(function (x) { return !seen[x.id]; }).length + avMine().length, l = pill.querySelector('.pdl');
  if (!nw) { if (l) l.remove(); return; }
  if (!l) { l = document.createElement('span'); l.className = 'pdl'; pill.querySelector('b').after(l); }
  l.textContent = nw + (nw === 1 ? ' nuevo' : ' nuevos');
}
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-av-next]')) {
    if (AV.i < AV.list.length - 1) { AV.i++; return avShow(); }
    if (anMine().length) return anList2();
    document.getElementById('pop').classList.remove('open'); document.getElementById('popbox').classList.remove('an', 'av'); return;
  }
  if (e.target.closest('[data-av-go]')) { document.getElementById('pop').classList.remove('open'); document.getElementById('popbox').classList.remove('an', 'av'); }
});

document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var bx = document.getElementById('popbox'); if (bx) bx.classList.remove('an', 'av', 'ctd'); } });

// --- eventos de anuncios ---
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-an-open]')) return anOpen();
  if (e.target.id === 'pclose' || e.target.id === 'pop') { var bx = document.getElementById('popbox'); if (bx) bx.classList.remove('an', 'av'); }
  if (!document.querySelector('.pr-page')) return;
  var b;
  if ((b = e.target.closest('[data-an-prev]'))) { AN.prev = b.dataset.anPrev; return anRender('prev', '[data-an-prev="' + AN.prev + '"]'); }
  if ((b = e.target.closest('[data-an-tab]'))) { AN.tab = b.dataset.anTab; return anRender('list', '[data-an-tab="' + AN.tab + '"]'); }
  if (e.target.closest('[data-an-pub]')) return anPublish();
  if (e.target.closest('[data-an-cancel]')) { anReset(); return anRender(); }
  if ((b = e.target.closest('[data-an-edit]'))) {
    var a = anAll().filter(function (x) { return x.id === b.dataset.anEdit; })[0]; if (!a) return;
    AN.edit = a.id; AN.msg = a.msg; AN.aud = {}; a.aud.forEach(function (k) { AN.aud[k] = true; });
    AN.when = 'fecha'; AN.at = a.at; AN.until = a.until ? 'fecha' : 'siempre'; AN.untilDate = a.until || ''; AN.err = '';
    anRender(null, '#an-msg'); document.getElementById('an-comp').scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
  }
  if ((b = e.target.closest('[data-an-del]'))) {
    var all = anAll(), gone = all.filter(function (x) { return x.id === b.dataset.anDel; })[0];
    ctSave('gpc:anuncios', all.filter(function (x) { return x.id !== b.dataset.anDel; }));
    if (AN.edit === b.dataset.anDel) anReset();
    anRender(); return ctToast('Quitaste el anuncio' + (gone ? ': "' + gone.msg.slice(0, 40) + (gone.msg.length > 40 ? '…' : '') + '"' : '') + '.');
  }
});
document.addEventListener('input', function (e) {
  var el = e.target; if (!el.matches || !document.querySelector('.pr-page')) return;
  if (el.matches('[data-an-msg]')) { AN.msg = el.value; var c = document.getElementById('an-cnt'); if (c) c.textContent = AN.msg.length + ' de 280'; anRender('prev'); }
  else if (el.matches('[data-an-at]')) AN.at = el.value;
  else if (el.matches('[data-an-ud]')) AN.untilDate = el.value;
});
document.addEventListener('change', function (e) {
  var el = e.target; if (!el.matches || !document.querySelector('.pr-page')) return;
  if (el.matches('[data-an-aud]')) {
    var k = el.dataset.anAud;
    if (k === 'Todos') AN.aud = el.checked ? { Todos: true } : {};
    else { AN.aud.Todos = false; AN.aud[k] = el.checked; if (AN_LV.every(function (x) { return AN.aud[x]; })) AN.aud = { Todos: true }; }
    AN.err = ''; anRender('comp prev', '[data-an-aud="' + k + '"]');
  } else if (el.matches('[data-an-when]')) { AN.when = el.value; if (AN.when === 'fecha' && !AN.at) AN.at = anIsoDate(anAdd(1)) + 'T08:00'; anRender('comp', '#an-when'); }
  else if (el.matches('[data-an-until]')) { AN.until = el.value; if (AN.until === 'fecha' && !AN.untilDate) AN.untilDate = anIsoDate(anAdd(7)); anRender('comp', '#an-until'); }
});

/* =====================================================================
   CICLOS: verano, primer y segundo ciclo, uno detrás de otro (RF-CIC).
   Provisional: viven en este navegador. Los cambios de nivel se guardan con el ciclo;
   aplicarlos al empezar (ranking, niveles y avisos) viene en los siguientes pasos.
   ===================================================================== */
var CY = { form: null };
var CY_TIPOS = [['verano', 'Verano', 'Enero y febrero'], ['primero', 'Primer ciclo', 'De marzo a julio'], ['segundo', 'Segundo ciclo', 'De agosto a diciembre']];
var CY_NEXT = { Beginner: 'Junior', Junior: 'Senior', Senior: '' };
var CY_YO = 'Rodo';
// miembros que eligen opción al crear un ciclo (los profesores también: ser profesor solo da acceso al Panel)
function cyMem() { return RK_MEM; }
// fechas como texto AAAA-MM-DD, en hora local
function cyAdd(iso, n) { var d = new Date(iso + 'T12:00'); d.setDate(d.getDate() + n); return anIsoDate(d); }
function cyDiff(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5); }
function cyFecha(iso, conAnio) { var p = iso.split('-'); return +p[2] + ' de ' + PR_MES[+p[1] - 1] + (conAnio || +p[0] !== new Date().getFullYear() ? ' de ' + p[0] : ''); }
function cyData() {
  var v = null; try { v = JSON.parse(localStorage.getItem('gpc:ciclos') || 'null'); } catch (e) {}
  if (!v || !Array.isArray(v.list)) {
    // la historia del grupo hasta hoy, y una solicitud de otro profesor para mostrar cómo se aprueba
    v = { list: [
      { id: 'c1', tipo: 'verano', anio: 2026, ini: '2026-01-05', fin: '2026-03-01', ops: {}, hechos: { up: 0, off: 0 } },
      { id: 'c2', tipo: 'primero', anio: 2026, ini: '2026-03-02', fin: '2026-08-16', ops: {}, hechos: { up: 2, off: 0 } },
      { id: 'c3', tipo: 'segundo', anio: 2026, ini: '2026-08-17', fin: '2027-01-03', ops: { Chatito17: 'up', Jean_Pool: 'up', AleeAsto: 'up', marco_dp: 'off' }, hechos: { up: 3, off: 1 } }
    ], sol: [{ id: 's1', cid: 'c2', by: 'Hymsly', at: anIsoDate(anAdd(-2)) }] };
    cySave(v);
  }
  return v;
}
function cySave(v) { ctSave('gpc:ciclos', v); }
function cyName(c) { return CY_TIPOS.filter(function (t) { return t[0] === c.tipo; })[0][1] + ' ' + c.anio; }
function cySorted(v) { return v.list.slice().sort(function (a, b) { return a.ini < b.ini ? -1 : 1; }); }
// el actual es el último que ya empezó; sigue vigente hasta que empiece el siguiente (RF-CIC-03)
function cyStatus(v) {
  var today = lgToday(), all = cySorted(v), cur = null, next = null;
  all.forEach(function (c) { if (c.ini <= today) cur = c; else if (!next) next = c; });
  return { all: all, cur: cur, next: next, first: all[0], today: today };
}
function cyState(c, S) { return S.cur && c.id === S.cur.id ? 'actual' : c.ini > S.today ? 'proximo' : 'pasado'; }
// fin que se muestra: el guardado o, si no tiene, el día antes de que empiece el siguiente
function cyEnd(c, S) {
  if (c.fin) return c.fin;
  var i = S.all.indexOf(c), nx = S.all[i + 1];
  return nx ? cyAdd(nx.ini, -1) : null;
}
function cyCounts(ops) {
  var c = { keep: 0, up: 0, off: 0 };
  cyMem().forEach(function (m) { c[ops[m[0]] || 'keep']++; });
  return c;
}
function cyPendiente(v, cid) { return v.sol.filter(function (s) { return s.cid === cid; })[0]; }
function cyPlural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }

// --- vista general: línea de tiempo ---
function cyReqs(v, S) {
  if (!v.sol.length) return '';
  return '<section class="pr-card cy-reqs" aria-labelledby="cy-rq"><h2 class="pr-dsp" id="cy-rq">Solicitudes de eliminación</h2>' + v.sol.map(function (s) {
    var c = v.list.filter(function (x) { return x.id === s.cid; })[0]; if (!c) return '';
    var i = S.all.indexOf(c), prev = S.all[i - 1];
    if (s.by === CY_YO) return '<div class="cy-req mine"><p>Pediste eliminar el <b>' + cyName(c) + '</b>. Espera la aprobación de otro profesor.</p><button type="button" class="pr-btn ghost lg-danger" data-cy-unreq="' + s.id + '">Cancelar solicitud</button></div>';
    return '<div class="cy-req"><p><b>' + prEsc(s.by) + '</b> pidió eliminar el <b>' + cyName(c) + '</b> el ' + cyFecha(s.at) + '. Si lo apruebas, lo resuelto en ese ciclo se suma al ' + (prev ? cyName(prev) : 'ciclo anterior') +
      ' y se deshacen sus cambios de nivel' + (c.hechos && (c.hechos.up || c.hechos.off) ? ' (' + [c.hechos.up ? cyPlural(c.hechos.up, 'subida', 'subidas') : '', c.hechos.off ? cyPlural(c.hechos.off, 'desactivación', 'desactivaciones') : ''].filter(Boolean).join(' y ') + ')' : '') + '.</p>' +
      '<button type="button" class="pr-btn dark" data-cy-approve="' + s.id + '">Aprobar eliminación</button></div>';
  }).join('') + '</section>';
}
function cyLine(v, S) {
  var items = S.all.map(function (c) {
    var st = cyState(c, S), end = cyEnd(c, S), pend = cyPendiente(v, c.id);
    var fechas = end ? cyFecha(c.ini) + ' al ' + cyFecha(end) : 'Desde el ' + cyFecha(c.ini);
    var extra = pend ? 'Eliminación pendiente' : st === 'actual' ? (end && end >= S.today ? 'Quedan ' + cyPlural(cyDiff(S.today, end), 'día', 'días') : 'Sigue hasta que empiece el próximo')
      : st === 'proximo' ? (c.fin ? 'Empieza en ' + cyPlural(cyDiff(S.today, c.ini), 'día', 'días') : 'Sin fecha de fin') : c === S.first ? 'Primer ciclo del grupo' : '';
    return '<li class="cy-it ' + st + '"><span class="cy-dot" aria-hidden="true"></span><div class="cy-box"><span class="cy-tag">' + { actual: 'Actual', proximo: 'Próximo', pasado: 'Pasado' }[st] + '</span><b>' + cyName(c) + '</b><span>' + fechas + '</span>' + (extra ? '<small>' + extra + '</small>' : '') + '</div></li>';
  }).join('');
  var hay = !!S.next;
  return '<section class="pr-card" aria-labelledby="cy-ln"><div class="pr-th"><h2 class="pr-dsp" id="cy-ln">Línea de ciclos</h2><span class="cy-new">' + (hay ? '<small>Ya hay un ciclo próximo</small><button type="button" class="pr-btn" disabled>Crear ciclo</button>' : '<a class="pr-btn dark" href="#/panel/ciclos/nuevo">Crear ciclo</a>') + '</span></div>' +
    '<ol class="cy-line">' + items + '</ol></section>';
}
function cyCards(v, S) {
  var c = S.cur, h = '';
  if (c) {
    var end = cyEnd(c, S), pend = cyPendiente(v, c.id), hechos = c.hechos || { up: 0, off: 0 };
    var resta = end && end >= S.today ? 'Quedan ' + cyPlural(cyDiff(S.today, end), 'día', 'días') : 'Sigue vigente';
    h += '<section class="pr-card" aria-labelledby="cy-ac"><div class="pr-th"><h2 class="pr-dsp" id="cy-ac">Ciclo actual</h2><span class="cy-left">' + resta + '</span></div>' +
      '<p class="cy-p"><b>' + cyName(c) + '</b>, ' + (end ? 'del ' + cyFecha(c.ini) + ' al ' + cyFecha(end) : 'desde el ' + cyFecha(c.ini) + ', sin fecha de fin: sigue hasta que empiece el próximo') + '. El ranking se reinició el ' + cyFecha(c.ini) + '.</p>' +
      '<div class="cy-nums"><div><b>' + cyMem().length + '</b><span>miembros activos</span></div><div><b>' + hechos.up + '</b><span>subieron de nivel</span></div><div><b>' + hechos.off + '</b><span>' + (hechos.off === 1 ? 'desactivado' : 'desactivados') + '</span></div></div>' +
      (c === S.first ? '<p class="lg-note">Es el primer ciclo del grupo: no se puede eliminar.</p>' : pend ? '<p class="lg-note">Tiene una solicitud de eliminación pendiente.</p>' : '<button type="button" class="pr-btn ghost lg-danger cy-del" data-cy-req="' + c.id + '">Solicitar eliminación</button>') + '</section>';
  }
  var n = S.next;
  if (n) {
    var k = cyCounts(n.ops || {});
    h += '<section class="pr-card cy-next" aria-labelledby="cy-nx"><div class="pr-th"><h2 class="pr-dsp" id="cy-nx">Próximo ciclo</h2><span class="cy-soon">Empieza en ' + cyPlural(cyDiff(S.today, n.ini), 'día', 'días') + '</span></div>' +
      '<p class="cy-p"><b>' + cyName(n) + '</b>, ' + (n.fin ? 'del ' + cyFecha(n.ini) + ' al ' + cyFecha(n.fin) : 'desde el ' + cyFecha(n.ini) + ', sin fecha de fin. Sigue vigente hasta que empiece el siguiente') + '.</p>' +
      '<div class="cy-chips"><span><b>' + k.keep + '</b> mantienen su nivel</span><span class="up"><b>' + k.up + '</b> ' + (k.up === 1 ? 'sube' : 'suben') + '</span><span class="off"><b>' + k.off + '</b> ' + (k.off === 1 ? 'se desactiva' : 'se desactivan') + '</span></div>' +
      '<p class="lg-note">Al empezar se reinicia el ranking y cada miembro que sube recibe un aviso con su nuevo nivel.</p>' +
      '<div class="cy-acts"><a class="pr-btn dark" href="#/panel/ciclos/editar">Editar</a><button type="button" class="pr-btn ghost lg-danger" data-cy-cancel="' + n.id + '">Cancelar ciclo</button></div></section>';
  } else {
    h += '<section class="pr-card cy-next none" aria-labelledby="cy-nx"><h2 class="pr-dsp" id="cy-nx">Próximo ciclo</h2><p class="cy-p">Todavía no hay uno. Créalo antes de que termine el actual para decidir quién sube de nivel.</p><a class="pr-btn dark" href="#/panel/ciclos/nuevo">Crear ciclo</a></section>';
  }
  return '<div class="cy-two">' + h + '</div>';
}
function cyList() {
  var v = cyData(), S = cyStatus(v);
  return '<div class="pr-main cy-main">' + cyReqs(v, S) + cyLine(v, S) + cyCards(v, S) + '</div>';
}

// --- crear o editar el próximo ciclo ---
function cyFormStart(edit) {
  var v = cyData(), S = cyStatus(v), n = S.next;
  if (edit && n) { CY.form = { edit: n.id, tipo: n.tipo, ini: n.ini, fin: n.fin || '', sinFin: !n.fin, ops: Object.assign({}, n.ops || {}), err: '' }; return; }
  // el tipo que sigue al actual y la fecha que le toca
  var order = ['verano', 'primero', 'segundo'], ct = S.cur ? order[(order.indexOf(S.cur.tipo) + 1) % 3] : 'verano';
  var curEnd = S.cur && S.cur.fin;
  CY.form = { edit: null, tipo: ct, ini: curEnd && curEnd >= S.today ? cyAdd(curEnd, 1) : cyAdd(S.today, 1), fin: '', sinFin: true, ops: {}, err: '' };
}
// si el actual tiene una fecha de fin que aún no llega, el nuevo empieza al día siguiente (RF-CIC-02)
function cyIniFija(S) { var e = S.cur && S.cur.fin; return e && e >= S.today ? cyAdd(e, 1) : null; }
function cyForm() {
  var F = CY.form, v = cyData(), S = cyStatus(v), fija = cyIniFija(S);
  if (fija) F.ini = fija;
  var anio = +F.ini.slice(0, 4), name = CY_TIPOS.filter(function (t) { return t[0] === F.tipo; })[0][1] + ' ' + anio;
  var tipos = CY_TIPOS.map(function (t) { return '<button type="button" role="radio" aria-checked="' + (t[0] === F.tipo) + '" data-cy-tipo="' + t[0] + '"><b>' + t[1] + '</b><small>' + t[2] + '</small></button>'; }).join('');
  var ini = fija
    ? '<input id="cy-ini" class="pr-in" type="text" readonly value="' + cyFecha(F.ini, true) + '"><small>El ciclo actual termina el ' + cyFecha(S.cur.fin, true) + ', así que este empieza al día siguiente.</small>'
    : '<input id="cy-ini" class="pr-in" type="date" min="' + cyAdd(S.today, 1) + '" value="' + F.ini + '" data-cy-ini><small>' + (S.cur ? 'El ' + cyName(S.cur) + ' termina el día anterior.' : '') + '</small>';
  var lv = ['Beginner', 'Junior', 'Senior'].map(function (L) {
    var mem = cyMem().filter(function (m) { return m[2] === L; }), nx = CY_NEXT[L];
    return '<div class="cy-lv"><div class="cy-lvh"><h3><i style="background:' + PR_LV[L][2] + '"></i>' + L + ' <small>' + cyPlural(mem.length, 'miembro', 'miembros') + '</small></h3>' +
      (nx ? '<button type="button" class="pr-btn ghost sm cy-all" data-cy-all="' + L + '">Subir a todos a ' + nx + '</button>' : '') + '</div>' +
      mem.map(function (m) {
        var op = F.ops[m[0]] || 'keep', opts = [['keep', 'Mantener']].concat(nx ? [['up', 'Subir a ' + nx]] : []).concat([['off', 'Desactivar']]);
        return '<div class="cy-m ' + op + '">' + prAv(m[0], L) + '<span class="cy-mn"><b>' + prEsc(m[0]) + '</b><small>' + m[1] + ' de rating</small></span>' +
          '<div class="cy-seg" role="radiogroup" aria-label="Qué pasa con ' + prEsc(m[0]) + '">' + opts.map(function (o) {
            return '<button type="button" role="radio" class="' + o[0] + '" aria-checked="' + (o[0] === op) + '" data-cy-op="' + prEsc(m[0]) + '|' + o[0] + '">' + o[1] + '</button>';
          }).join('') + '</div></div>';
      }).join('') + '</div>';
  }).join('');
  var k = cyCounts(F.ops);
  return '<div class="pr-main cy-main cy-form">' +
    '<section class="pr-card" aria-labelledby="cy-f1"><h2 class="pr-dsp" id="cy-f1">1. Tipo y fechas</h2>' +
      '<div class="cy-tipos" role="radiogroup" aria-label="Tipo de ciclo">' + tipos + '</div>' +
      '<div class="cy-dates"><div class="ct-fl"><label for="cy-ini">Empieza</label>' + ini + '</div>' +
      '<div class="ct-fl"><label for="cy-fin">Termina (opcional)</label><input id="cy-fin" class="pr-in" type="date" value="' + (F.sinFin ? '' : F.fin) + '" min="' + cyAdd(F.ini, 1) + '"' + (F.sinFin ? ' disabled' : '') + ' data-cy-fin>' +
        '<label class="cy-chk"><input type="checkbox" data-cy-sinfin' + (F.sinFin ? ' checked' : '') + '>Sin fecha de fin: sigue hasta que empiece el siguiente</label></div></div></section>' +
    '<section class="pr-card" aria-labelledby="cy-f2"><div><h2 class="pr-dsp" id="cy-f2">2. ¿Qué pasa con cada miembro?</h2><p class="pr-sub cy-sub">Se aplica cuando empiece el ciclo. Hasta entonces puedes cambiarlo. Los profesores no aparecen aquí.</p></div>' + lv + '</section>' +
    (F.err ? '<p class="ct-err" role="alert" id="cy-err">' + prEsc(F.err) + '</p>' : '') +
    '<div class="cy-bar"><p><b>' + name + '</b>, desde el ' + cyFecha(F.ini) + '. ' + cyPlural(k.keep, 'mantiene', 'mantienen') + ' su nivel, ' + k.up + (k.up === 1 ? ' sube' : ' suben') + ' y ' + k.off + (k.off === 1 ? ' se desactiva' : ' se desactivan') + '.</p>' +
      '<button type="button" class="pr-btn" data-cy-save>' + (F.edit ? 'Guardar cambios' : 'Crear ciclo') + '</button></div></div>';
}
function viewCiclos(sub) {
  if (sub === 'nuevo' || sub === 'editar') {
    var S = cyStatus(cyData());
    if (sub === 'editar' && !S.next) sub = 'nuevo';
    if (sub === 'nuevo' && S.next) { CY.form = null; return '<div class="pr-page">' + prHero('Ciclos', 'panel', '', true) + cyList() + '</div>'; }
    if (!CY.form || (sub === 'editar') !== !!CY.form.edit) cyFormStart(sub === 'editar');
    return '<div class="pr-page">' + '<header class="pr-hero"><a class="pr-back" href="#/panel/ciclos">' + PR_IC.prev + 'Ciclos</a><h1 class="pr-dsp">' + (sub === 'editar' ? 'Editar ciclo' : 'Crear ciclo') + '</h1>' +
      '<svg viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">' + PR_MTN.panel + '<path d="M0 300 V292 Q360 280 720 292 T1440 288 V300Z" fill="#F7F4FE"/></svg></header>' + '<div id="cy-body">' + cyForm() + '</div></div>';
  }
  CY.form = null;
  return '<div class="pr-page">' + prHero('Ciclos', 'panel', '', true) + '<div id="cy-body">' + cyList() + '</div></div>';
}
function cyRender(focusSel) {
  var b = document.getElementById('cy-body'); if (!b) return;
  b.innerHTML = CY.form && /ciclos\/(nuevo|editar)/.test(location.hash) ? cyForm() : cyList();
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}
function cySaveForm() {
  var F = CY.form, v = cyData(), S = cyStatus(v), fija = cyIniFija(S);
  var ini = fija || F.ini, fin = F.sinFin ? null : F.fin || null;
  if (!ini || ini <= S.today) { F.err = 'Elige una fecha de inicio a partir de mañana.'; return cyRender('#cy-ini'); }
  if (!F.sinFin && !fin) { F.err = 'Elige la fecha de fin o marca "Sin fecha de fin".'; return cyRender('#cy-fin'); }
  if (fin && fin <= ini) { F.err = 'La fecha de fin tiene que ser después del inicio.'; return cyRender('#cy-fin'); }
  if (!F.edit && S.next) { F.err = 'Ya hay un ciclo próximo. Edítalo o cancélalo.'; return cyRender(); }
  var ops = {}; Object.keys(F.ops).forEach(function (h) { if (F.ops[h] !== 'keep') ops[h] = F.ops[h]; });
  var row = { id: F.edit || 'c' + Date.now().toString(36), tipo: F.tipo, anio: +ini.slice(0, 4), ini: ini, fin: fin, ops: ops, hechos: { up: 0, off: 0 } };
  if (F.edit) v.list = v.list.map(function (c) { return c.id === F.edit ? row : c; });
  else {
    // el ciclo actual se cierra el día antes de que empiece el nuevo
    if (S.cur && (!S.cur.fin || S.cur.fin < S.today)) S.cur.fin = cyAdd(ini, -1);
    v.list.push(row);
  }
  cySave(v);
  var wasEdit = !!F.edit; CY.form = null;
  location.hash = '#/panel/ciclos';
  ctToast(wasEdit ? 'Guardaste los cambios del ' + cyName(row) + '.' : 'Creaste el ' + cyName(row) + '. Empieza el ' + cyFecha(ini) + '.');
}
// eliminar un ciclo que ya empezó: lo resuelto se suma al anterior y se deshacen sus cambios de nivel (RF-CIC-08 y 11)
function cyDelete(v, cid) {
  var S = cyStatus(v), c = v.list.filter(function (x) { return x.id === cid; })[0]; if (!c) return null;
  var i = S.all.indexOf(c), prev = S.all[i - 1], nx = S.all[i + 1];
  if (prev) prev.fin = nx ? cyAdd(nx.ini, -1) : null;
  v.list = v.list.filter(function (x) { return x.id !== cid; });
  v.sol = v.sol.filter(function (s) { return s.cid !== cid; });
  return { c: c, prev: prev };
}

// --- eventos de ciclos ---
document.addEventListener('click', function (e) {
  if (!document.getElementById('cy-body')) return;
  var b, v;
  if ((b = e.target.closest('[data-cy-tipo]'))) { CY.form.tipo = b.dataset.cyTipo; return cyRender('[data-cy-tipo="' + CY.form.tipo + '"]'); }
  if ((b = e.target.closest('[data-cy-op]'))) { var p = b.dataset.cyOp.split('|'); CY.form.ops[p[0]] = p[1]; return cyRender('[data-cy-op="' + b.dataset.cyOp.replace(/"/g, '\\"') + '"]'); }
  if ((b = e.target.closest('[data-cy-all]'))) { cyMem().forEach(function (m) { if (m[2] === b.dataset.cyAll) CY.form.ops[m[0]] = 'up'; }); return cyRender('[data-cy-all="' + b.dataset.cyAll + '"]'); }
  if (e.target.closest('[data-cy-save]')) { CY.form.err = ''; return cySaveForm(); }
  if ((b = e.target.closest('[data-cy-req]'))) {
    v = cyData(); var c = v.list.filter(function (x) { return x.id === b.dataset.cyReq; })[0];
    if (!c || !confirm('¿Pedir que se elimine el ' + cyName(c) + '? Otro profesor tiene que aprobarlo.')) return;
    v.sol.push({ id: 's' + Date.now().toString(36), cid: c.id, by: CY_YO, at: lgToday() }); cySave(v); cyRender();
    return ctToast('Pediste eliminar el ' + cyName(c) + '. Falta que otro profesor lo apruebe.');
  }
  if ((b = e.target.closest('[data-cy-unreq]'))) {
    v = cyData(); v.sol = v.sol.filter(function (s) { return s.id !== b.dataset.cyUnreq; }); cySave(v); cyRender();
    return ctToast('Cancelaste la solicitud de eliminación.');
  }
  if ((b = e.target.closest('[data-cy-approve]'))) {
    v = cyData(); var s = v.sol.filter(function (x) { return x.id === b.dataset.cyApprove; })[0]; if (!s) return;
    var cc = v.list.filter(function (x) { return x.id === s.cid; })[0];
    if (!cc || !confirm('¿Eliminar el ' + cyName(cc) + '? Lo resuelto se suma al ciclo anterior y se deshacen sus cambios de nivel. No se puede deshacer.')) return;
    var r = cyDelete(v, s.cid); cySave(v); cyRender();
    return ctToast('Eliminaste el ' + cyName(r.c) + (r.prev ? '. Su progreso se sumó al ' + cyName(r.prev) + '.' : '.'));
  }
  if ((b = e.target.closest('[data-cy-cancel]'))) {
    v = cyData(); var n = v.list.filter(function (x) { return x.id === b.dataset.cyCancel; })[0];
    if (!n || !confirm('¿Cancelar el ' + cyName(n) + '? Todavía no empezó, así que no cambia nada para los miembros.')) return;
    v.list = v.list.filter(function (x) { return x.id !== n.id; }); cySave(v); cyRender();
    return ctToast('Cancelaste el ' + cyName(n) + '.');
  }
});
document.addEventListener('change', function (e) {
  var el = e.target; if (!el.matches || !CY.form || !document.getElementById('cy-body')) return;
  if (el.matches('[data-cy-ini]')) { CY.form.ini = el.value; CY.form.err = ''; cyRender('#cy-ini'); }
  else if (el.matches('[data-cy-fin]')) { CY.form.fin = el.value; CY.form.err = ''; cyRender('#cy-fin'); }
  else if (el.matches('[data-cy-sinfin]')) { CY.form.sinFin = el.checked; CY.form.err = ''; cyRender(el.checked ? '[data-cy-sinfin]' : '#cy-fin'); }
});

/* =====================================================================
   MIEMBROS: cuentas por aceptar, recuperación de contraseña y gestión de cada miembro (RF-MIE).
   Provisional: los cambios viven en este navegador y se aplican sobre la lista de prueba RK_MEM,
   así el ranking y las demás pantallas los ven (un desactivado sale de todas).
   ===================================================================== */
var GM = { sel: null, q: '', lv: {}, shown: {}, ing: '', nivel: '' };
var GM_BASE = RK_MEM.map(function (m) { return m.slice(); });
var GM_NOM = { Rodo: 'Rodo', Hymsly: 'Hymsly', div4_enjoyer: 'Sebastián A.', SirNathaN: 'Nathan R.', ghostrider101218: 'Gonzalo R.', Jean_Pool: 'Jean P.', adws: 'Adriana W.', Chatito17: 'Andrés T.', _matjavi_: 'Mateo J.', vannana: 'Vanessa N.', AleeAsto: 'Alejandra A.', 'zayd.ayasta.dos': 'Zayd A.', lu_mendoza: 'Lucía M.', valeq: 'Valeria Q.', brunoUPC: 'Bruno U.', dieguito_ac: 'Diego A.', paocpp: 'Paola C.', renato_v: 'Renato V.', nicol_q: 'Nicol Q.', marco_dp: 'Marco D.' };
var GM_ING = { div4_enjoyer: '2025-03-12', SirNathaN: '2025-03-12', ghostrider101218: '2025-08-18', adws: '2025-08-18', _matjavi_: '2025-08-18', lu_mendoza: '2026-08-17', dieguito_ac: '2026-03-02', paocpp: '2026-03-02', renato_v: '2026-08-17', nicol_q: '2026-11-03' };
function gmData() {
  var v = null; try { v = JSON.parse(localStorage.getItem('gpc:miembros') || 'null'); } catch (e) {}
  if (!v || !v.over) {
    v = {
      pend: [
        { h: 'vrojas_cp', nom: 'Valeria Rojas', mail: 'u202310245@upc.edu.pe', r: 1120, at: anIsoDate(anAdd(-2)) },
        { h: 'dsalas', nom: 'Diego Salas', mail: 'dsalas@upc.edu.pe', r: 1410, at: anIsoDate(anAdd(-1)) },
        { h: 'piero.hz', nom: 'Piero Huamán', mail: 'u202410033@upc.edu.pe', r: 890, at: lgToday() }
      ],
      rec: [{ h: 'valeq', mail: 'valeq@upc.edu.pe', at: anIsoLocal(anAdd(0)).slice(0, 11) + '10:12' }],
      // marco_dp quedó desactivado al empezar el Segundo ciclo 2026
      added: [['marco_dp', 1318, 'Junior', 0, 0, 0]], over: { marco_dp: { off: true, ing: '2026-01-05' } },
      // contraseña temporal que brunoUPC no usó a tiempo: ya caducó
      temp: { brunoUPC: { code: 'K7QM-x4pa', at: Date.now() - 2 * 864e5 } }
    };
    gmSave(v);
  }
  if (!v.temp) v.temp = {};
  return v;
}
function gmSave(v) { ctSave('gpc:miembros', v); }
// todos los miembros con cuenta (activos y desactivados), con su nivel y estado actuales
function gmAll() {
  var v = gmData();
  return GM_BASE.concat(v.added).filter(function (m) { return !(v.over[m[0]] || {}).deleted; }).map(function (m) {
    var o = v.over[m[0]] || {};
    return { h: m[0], r: m[1], lv: o.lv || m[2], off: !!o.off, ing: o.ing || GM_ING[m[0]] || '2026-01-05', nom: o.nom || GM_NOM[m[0]] || m[0], row: m };
  });
}
// los cambios llegan al resto de la página: niveles nuevos, aceptados y desactivados
function gmApply() {
  var act = gmAll().filter(function (x) { return !x.off; }).map(function (x) { var r = x.row.slice(); r[2] = x.lv; return r; });
  RK_MEM.length = 0; act.forEach(function (r) { RK_MEM.push(r); });
}
function gmPorAtender() { var v = gmData(); return v.pend.length + v.rec.length; }
function gmRank(r) { var k = GPC.rankOf(r); return '<span style="color:' + k.color + '">' + k.name + ' ' + r + '</span>'; }
function gmCode() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789', s = ''; for (var i = 0; i < 8; i++) s += a[Math.floor(Math.random() * a.length)]; return s.slice(0, 4) + '-' + s.slice(4); }

function gmInbox() {
  var v = gmData();
  var shown = Object.keys(GM.shown).map(function (h) {
    var p = GM.shown[h];
    return '<div class="gm-in done"><span class="gm-tg rec">Contraseña temporal</span><p><b>' + prEsc(p.nom) + ' <span class="gm-h">' + prEsc(h) + '</span></b><small>Dásela en persona o por mensaje. Caduca ' + p.exp + ' si no la usa. Solo se muestra esta vez.</small></p>' +
      '<code class="gm-code">' + p.code + '</code><button type="button" class="pr-btn" data-gm-copy="' + prEsc(h) + '">Copiar</button><button type="button" class="pr-btn ghost" data-gm-ok="' + prEsc(h) + '">Listo</button></div>';
  }).join('');
  var pend = v.pend.map(function (p) {
    var lv = GM.lv[p.h] || (p.r >= 1600 ? 'Senior' : p.r >= 1300 ? 'Junior' : 'Beginner');
    return '<div class="gm-in"><span class="gm-tg">Cuenta nueva</span><p><b>' + prEsc(p.nom) + ' <span class="gm-h">' + prEsc(p.h) + '</span></b><small>' + prEsc(p.mail) + ', ' + gmRank(p.r) + ', se registró ' + (p.at === lgToday() ? 'hoy' : 'el ' + cyFecha(p.at)) + '</small></p>' +
      '<label class="pr-sr" for="gm-lv-' + prEsc(p.h) + '">Nivel para ' + prEsc(p.h) + '</label><select id="gm-lv-' + prEsc(p.h) + '" class="pr-in gm-sel" data-gm-lv="' + prEsc(p.h) + '">' + ['Beginner', 'Junior', 'Senior'].map(function (l) { return '<option' + (l === lv ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select>' +
      '<button type="button" class="pr-btn ghost lg-danger" data-gm-rej="' + prEsc(p.h) + '">Rechazar</button><button type="button" class="pr-btn dark" data-gm-acc="' + prEsc(p.h) + '">Aceptar</button></div>';
  }).join('');
  var rec = v.rec.map(function (s) {
    var m = gmAll().filter(function (x) { return x.h === s.h; })[0];
    return '<div class="gm-in rec"><span class="gm-tg rec">Olvidó su contraseña</span><p><b>' + prEsc(m ? m.nom : s.h) + ' <span class="gm-h">' + prEsc(s.h) + '</span></b><small>' + prEsc(s.mail) + ', lo pidió ' + (s.at.slice(0, 10) === lgToday() ? 'hoy a las ' + s.at.slice(11) : 'el ' + cyFecha(s.at.slice(0, 10))) + '</small></p>' +
      '<button type="button" class="pr-btn dark" data-gm-pass="' + prEsc(s.h) + '">Generar contraseña temporal</button></div>';
  }).join('');
  var body = shown + pend + rec;
  return '<h2 class="pr-dsp">Por atender</h2>' + (body ? body + (pend ? '<p class="lg-note">Al aceptar, la fecha de ingreso es hoy. Puedes corregirla después en la ficha del miembro.</p>' : '') : '<p class="pr-empty">No hay nada pendiente.</p>');
}
function gmTable() {
  var q = GM.q.trim().toLowerCase(), all = gmAll(), list = all.filter(function (m) { return !q || m.h.toLowerCase().indexOf(q) >= 0 || m.nom.toLowerCase().indexOf(q) >= 0; });
  var rows = list.map(function (m) {
    var on = m.h === GM.sel;
    return '<button type="button" class="gm-row' + (on ? ' on' : '') + (m.off ? ' off' : '') + '" data-gm-sel="' + prEsc(m.h) + '" aria-pressed="' + on + '"><span class="gm-who"><b>' + prEsc(m.h) + '</b><small>' + prEsc(m.nom) + (rkIsProf(m.h) ? ', profesor' : '') + '</small></span>' +
      '<span class="gm-lv"><i style="background:' + PR_LV[m.lv][2] + '"></i>' + m.lv + '</span><span class="gm-ing">' + cyFecha(m.ing, true) + '</span><span class="gm-st">' + (m.off ? 'Desactivado' : 'Activo') + '</span></button>';
  }).join('');
  return '<div class="pr-th"><h2 class="pr-dsp">Todos los miembros</h2><label class="pr-sr" for="gm-q">Buscar miembro</label><input id="gm-q" class="pr-in gm-q" type="search" placeholder="Buscar por handle" value="' + prEsc(GM.q) + '" data-gm-q></div>' +
    '<div class="gm-hd"><span>Miembro</span><span>Nivel</span><span>Ingreso</span><span>Estado</span></div>' + (rows || '<p class="pr-empty">Nadie coincide con la búsqueda.</p>');
}
function gmFicha() {
  var m = gmAll().filter(function (x) { return x.h === GM.sel; })[0];
  if (!m) return '<p class="pr-empty">Elige un miembro de la lista para ver su ficha.</p>';
  var c = PR_LV[m.lv], nivel = GM.nivel || m.lv, ing = GM.ing || m.ing;
  return '<div class="gm-fh"><span class="pr-av" style="background:' + c[0] + ';color:' + c[1] + '" aria-hidden="true">' + prEsc(m.h.replace(/^_+/, '').charAt(0).toUpperCase()) + '</span><div><h2 id="gm-f">' + prEsc(m.h) + '</h2><span>' + prEsc(m.nom) + ', ' + gmRank(m.r) + '</span></div></div>' +
    (m.off ? '' : '<div class="ct-fl"><label for="gm-nv">Nivel</label><select id="gm-nv" class="pr-in" data-gm-nv>' + ['Beginner', 'Junior', 'Senior'].map(function (l) { return '<option' + (l === nivel ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select><small class="gm-hint">Si lo cambias, recibe un aviso con su nuevo nivel.</small></div>') +
    '<div class="ct-fl"><label for="gm-ig">Fecha de ingreso</label><input id="gm-ig" class="pr-in" type="date" max="' + lgToday() + '" value="' + ing + '" data-gm-ig></div>' +
    '<button type="button" class="pr-btn dark" data-gm-save>Guardar cambios</button>' +
    (m.off
      ? '<div class="gm-zone"><b>Cuenta desactivada</b><span>Si la reactivas, vuelve al ranking y solo cuenta lo que haga desde hoy. Eliminarla borra sus datos y libera su correo y su handle; sus duelos quedan en el historial de sus rivales.</span><div class="cy-acts"><button type="button" class="pr-btn gm-react" data-gm-react>Reactivar</button><button type="button" class="pr-btn ghost lg-danger" data-gm-del>Eliminar para siempre</button></div></div>'
      : '<div class="gm-zone warn"><b>Desactivar cuenta</b><span>No podrá entrar, sale del ranking, de la Actividad del grupo, de los logros y de los anuncios. Su perfil deja de mostrarse, pero sus datos se conservan.</span><button type="button" class="pr-btn lg-danger gm-off" data-gm-off>Desactivar</button></div>');
}
function gmBody() {
  var all = gmAll(), on = all.filter(function (m) { return !m.off; }).length, n = gmPorAtender();
  return '<p class="gm-sum">' + cyPlural(on, 'activo', 'activos') + ', ' + cyPlural(all.length - on, 'desactivado', 'desactivados') + '.' + (n ? ' <b>' + (n === 1 ? '1 cosa por atender.' : n + ' cosas por atender.') + '</b>' : '') + '</p>' +
    '<section class="pr-card gm-inbox" id="gm-inbox" aria-label="Por atender">' + gmInbox() + '</section>' +
    '<div class="gm-cols"><section class="pr-card gm-list" id="gm-list" aria-label="Todos los miembros">' + gmTable() + '</section>' +
    '<aside class="pr-card gm-ficha" id="gm-ficha" aria-labelledby="gm-f">' + gmFicha() + '</aside></div>';
}
function viewMiembros() {
  if (!GM.sel) GM.sel = (gmAll()[0] || {}).h;
  return '<div class="pr-page">' + prHero('Miembros', 'panel', '', true) + '<div class="pr-main gm-main" id="gm-body">' + gmBody() + '</div></div>';
}
function gmRender(focusSel) {
  var b = document.getElementById('gm-body'); if (!b) return;
  b.innerHTML = gmBody();
  if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus(); }
}

// --- eventos de miembros ---
document.addEventListener('click', function (e) {
  if (!document.getElementById('gm-body')) return;
  var b, v = gmData(), h;
  if ((b = e.target.closest('[data-gm-sel]'))) { GM.sel = b.dataset.gmSel; GM.ing = ''; GM.nivel = ''; gmRender('[data-gm-sel="' + GM.sel + '"]'); var f = document.getElementById('gm-ficha'); if (f && window.innerWidth < 900) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if ((b = e.target.closest('[data-gm-acc]'))) {
    h = b.dataset.gmAcc; var p = v.pend.filter(function (x) { return x.h === h; })[0]; if (!p) return;
    var lv = GM.lv[h] || (p.r >= 1600 ? 'Senior' : p.r >= 1300 ? 'Junior' : 'Beginner');
    v.pend = v.pend.filter(function (x) { return x.h !== h; });
    v.added.push([h, p.r, lv, 0, 0, 0]); v.over[h] = { ing: lgToday(), nom: p.nom };
    gmSave(v); gmApply(); gmRender(); return ctToast('Aceptaste a ' + h + ' como ' + lv + '. Ya puede entrar.');
  }
  if ((b = e.target.closest('[data-gm-rej]'))) {
    h = b.dataset.gmRej; if (!confirm('¿Rechazar la cuenta de ' + h + '? Se elimina y su correo y su handle quedan libres.')) return;
    v.pend = v.pend.filter(function (x) { return x.h !== h; }); gmSave(v); gmRender();
    return ctToast('Rechazaste la cuenta de ' + h + '.');
  }
  if ((b = e.target.closest('[data-gm-pass]'))) {
    h = b.dataset.gmPass; var m = gmAll().filter(function (x) { return x.h === h; })[0];
    var exp = new Date(Date.now() + 864e5);
    GM.shown[h] = { code: gmCode(), nom: m ? m.nom : h, exp: 'mañana a las ' + anPad(exp.getHours()) + ':' + anPad(exp.getMinutes()) };
    v.temp[h] = { code: GM.shown[h].code, at: Date.now() };
    v.rec = v.rec.filter(function (x) { return x.h !== h; }); gmSave(v); gmRender('[data-gm-copy="' + h + '"]'); return;
  }
  if ((b = e.target.closest('[data-gm-copy]'))) {
    var code = (GM.shown[b.dataset.gmCopy] || {}).code;
    if (code && navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {});
    return ctToast('Copiaste la contraseña temporal.');
  }
  if ((b = e.target.closest('[data-gm-ok]'))) { delete GM.shown[b.dataset.gmOk]; return gmRender(); }
  if (e.target.closest('[data-gm-save]')) {
    var cur = gmAll().filter(function (x) { return x.h === GM.sel; })[0]; if (!cur) return;
    var nv = GM.nivel || cur.lv, ig = GM.ing || cur.ing;
    if (!ig || ig > lgToday()) return ctToast('La fecha de ingreso no puede ser después de hoy.');
    var o = v.over[cur.h] || (v.over[cur.h] = {}); var cambioNivel = nv !== cur.lv;
    o.lv = nv; o.ing = ig; gmSave(v); gmApply(); GM.nivel = ''; GM.ing = ''; gmRender();
    if (cambioNivel) {
      // aviso de nuevo nivel para el miembro: reemplaza al que no haya abierto
      var avs = (lgArr('gpc:avisos') || []).filter(function (x) { return x.h !== cur.h; });
      avs.push({ id: 'pf-' + cur.h + '-' + Date.now(), h: cur.h, de: cur.lv, a: nv, at: lgToday() }); ctSave('gpc:avisos', avs);
    }
    return ctToast(cambioNivel ? cur.h + ' ahora es ' + nv + '. Recibirá un aviso con su nuevo nivel.' : 'Guardaste los cambios de ' + cur.h + '.');
  }
  if (e.target.closest('[data-gm-off]')) {
    if (!confirm('¿Desactivar la cuenta de ' + GM.sel + '? No podrá entrar y sale del ranking, pero sus datos se conservan.')) return;
    (v.over[GM.sel] || (v.over[GM.sel] = {})).off = true; gmSave(v); gmApply(); gmRender();
    return ctToast('Desactivaste a ' + GM.sel + '.');
  }
  if (e.target.closest('[data-gm-react]')) {
    (v.over[GM.sel] || (v.over[GM.sel] = {})).off = false; gmSave(v); gmApply(); gmRender();
    return ctToast('Reactivaste a ' + GM.sel + '. En el ranking cuenta desde hoy.');
  }
  if (e.target.closest('[data-gm-del]')) {
    if (!confirm('¿Eliminar para siempre la cuenta de ' + GM.sel + '? Se borran sus datos y su correo y su handle quedan libres. No se puede deshacer.')) return;
    var gone = GM.sel; (v.over[gone] || (v.over[gone] = {})).deleted = true; gmSave(v); gmApply();
    GM.sel = (gmAll()[0] || {}).h; gmRender(); return ctToast('Eliminaste la cuenta de ' + gone + '.');
  }
});
document.addEventListener('input', function (e) {
  if (!e.target.matches || !document.getElementById('gm-body')) return;
  if (e.target.matches('[data-gm-q]')) { GM.q = e.target.value; var l = document.getElementById('gm-list'); if (l) { l.innerHTML = gmTable(); var q = document.getElementById('gm-q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
});
document.addEventListener('change', function (e) {
  if (!e.target.matches || !document.getElementById('gm-body')) return;
  if (e.target.matches('[data-gm-lv]')) GM.lv[e.target.dataset.gmLv] = e.target.value;
  else if (e.target.matches('[data-gm-nv]')) GM.nivel = e.target.value;
  else if (e.target.matches('[data-gm-ig]')) GM.ing = e.target.value;
});
gmApply();

/* =====================================================================
   PROBLEMA DEL DÍA del profesor (RF-PDD): un nivel a la vez, buscar candidatos y elegir el de mañana.
   Provisional: los candidatos salen de una lista fija de problemas de Codeforces; donde dice "API"
   iría la búsqueda real por tags y rating, quitando los que ya resolvió algún miembro del nivel.
   ===================================================================== */
var PD = { lv: 'Junior', draft: null, applied: null };
var PD_RANGO = { Beginner: [800, 1100], Junior: [1200, 1500], Senior: [1600, 2000] };
// temas por defecto mientras no haya temas avanzados en el ciclo (RF-PDD-04)
function pdDef(lv) {
  var av = ctAvOf(lv), ks = Object.keys(av).sort(function (a, b) { return av[a] < av[b] ? -1 : 1; }).filter(function (k) { return GPC.topics.some(function (t) { return t.id === k; }); });
  return ks.length ? ks : pdTopics(lv).slice(0, 1).map(function (t) { return t.id; });
}
var PD_HOY = { Beginner: ['1850C', 'Word on the Paper', 800], Junior: ['1873E', 'Escape Plan', 1300], Senior: ['339D', 'Xenia and Bit Operations', 1700] };
var PD_POOL = [
  ['1742C', 'Stripes', 900, 'impl'], ['1703B', 'ICPC Balloons', 800, 'impl'], ['1791A', 'Codeforces Checking', 800, 'impl'], ['1760B', "Atilla's Favorite Problem", 800, 'impl'], ['1676B', 'Equal Candies', 800, 'impl'], ['1772A', 'A+B?', 800, 'impl'],
  ['1760A', 'Medium Number', 800, 'math1'], ['1814A', 'Coins', 800, 'math1'], ['1475A', 'Odd Divisor', 900, 'math1'], ['1857A', 'Array Coloring', 800, 'math1'],
  ['1399A', 'Remove Smallest', 800, 'sort'], ['1742B', 'Increasing', 800, 'sort'], ['1800A', 'Is It a Cat?', 800, 'str1'], ['1462B', "Last Year's Substring", 800, 'str1'],
  ['1367B', 'Even Array', 800, 'greedy'], ['1360B', 'Honest Coach', 800, 'greedy'], ['313B', 'Ilya and Queries', 1100, 'prefix'], ['1520B', 'Ordinary Numbers', 800, 'brute'],
  ['1201C', 'Maximum Median', 1400, 'bs'], ['702C', 'Cellular Network', 1500, 'bs'], ['1760F', 'Quests', 1500, 'bs'], ['371C', 'Hamburgers', 1600, 'bs'],
  ['279B', 'Books', 1400, 'twop'], ['1538C', 'Number of Pairs', 1300, 'twop'], ['1324D', 'Pair of Topics', 1400, 'twop'], ['1690D', 'Black and White Stripe', 1000, 'twop'],
  ['580C', 'Kefa and Park', 1500, 'graph1'], ['977E', 'Cyclic Components', 1500, 'graph1'], ['862B', 'Mahmoud and Ehab and the bipartiteness', 1300, 'graph1'], ['1037D', 'Valid BFS?', 1700, 'graph1'],
  ['1195C', 'Basketball Exercise', 1400, 'dp1'], ['455A', 'Boredom', 1500, 'dp1'], ['1105C', 'Ayoub and Lost Array', 1500, 'dp1'],
  ['230B', 'T-primes', 1300, 'nt'], ['26A', 'Almost Prime', 900, 'nt'], ['1520D', 'Same Differences', 1200, 'ds1'], ['1490F', 'Equalize the Array', 1500, 'ds1'],
  ['1420B', 'Rock and Lever', 1200, 'bits'], ['1516B', 'AGAGA XOOORRR', 1500, 'bits'], ['1097B', 'Petr and a Combination Lock', 1200, 'bits'],
  ['1234D', 'Distinct Characters Queries', 1600, 'seg'], ['1354D', 'Multiset', 1900, 'seg'], ['380C', 'Sereja and Brackets', 2000, 'seg'], ['1691D', 'Max GEQ Sum', 1800, 'seg'],
  ['1213G', 'Path Queries', 1800, 'dsu'], ['25D', 'Roads not only in Berland', 1900, 'dsu'], ['1609D', 'Social Network', 1600, 'dsu'], ['1167C', 'News Distribution', 1400, 'dsu'],
  ['545E', 'Paths and Trees', 2000, 'sp'], ['20C', 'Dijkstra?', 1900, 'sp'], ['580D', 'Kefa and Dishes', 1800, 'dp2'], ['1036C', 'Classy Numbers', 1800, 'dp2'],
  ['1288C', 'Two Arrays', 1600, 'comb'], ['300C', 'Beautiful Numbers', 1800, 'comb'], ['126B', 'Password', 1700, 'str2'], ['432D', 'Prefixes and Suffixes', 2000, 'str2'],
  ['1328E', 'Tree Queries', 1900, 'trees'], ['1092F', 'Tree with Maximum Cost', 1900, 'trees']
];
function pdData() { var v = ctLoad('gpc:pdd'); v.rango = v.rango || {}; v.man = v.man || {}; return v; }
function pdRango(lv) { return pdData().rango[lv] || PD_RANGO[lv]; }
function pdTomorrow() { return anIsoDate(anAdd(1)); }
function pdChosen(lv) { var m = pdData().man[lv]; return m && m.d === pdTomorrow() ? PD_POOL.filter(function (p) { return p[0] === m.id; })[0] : null; }
function pdFaltan() { return ['Beginner', 'Junior', 'Senior'].filter(function (l) { return !pdChosen(l); }).length; }
function pdTopics(lv) { return GPC.topics.filter(function (t) { return PR_LV[lv][3].indexOf(t.level) >= 0; }); }
function pdTopicName(k) { var t = GPC.topics.filter(function (x) { return x.id === k; })[0]; return t ? t.name : k; }
function pdMembers(lv) { return RK_MEM.filter(function (m) { return m[2] === lv; }); }
// quién del nivel ya lo resolvió (datos de prueba). API: user.status de cada miembro del nivel
function pdSolver(p, lv) { var ms = pdMembers(lv); if (!ms.length || prHash(p[0] + lv) % 4) return null; return ms[prHash(p[1]) % ms.length][0]; }
function pdFilters(lv) { var r = pdRango(lv), t = {}; pdDef(lv).forEach(function (k) { t[k] = true; }); return { lv: lv, temas: t, a: r[0], b: r[1] }; }
function pdSearch(f) {
  var ks = Object.keys(f.temas).filter(function (k) { return f.temas[k]; }), def = !ks.length;
  if (def) ks = pdDef(f.lv);
  var inT = PD_POOL.filter(function (p) { return ks.indexOf(p[3]) >= 0 && p[2] >= f.a && p[2] <= f.b; });
  var ok = inT.filter(function (p) { return !pdSolver(p, f.lv); });
  return { list: ok, hidden: inT.length - ok.length, def: def, ks: ks };
}
function pdCf(code) { var m = code.match(/^(\d+)([A-Z]\d?)$/); return m ? 'https://codeforces.com/problemset/problem/' + m[1] + '/' + m[2] : 'https://codeforces.com/problemset'; }
function pdRk(r) { var k = GPC.rankOf(r); return '<span class="pd-r" style="color:' + k.color + '">' + r + '</span>'; }

function pdBanner() {
  var lv = PD.lv, h = PD_HOY[lv], n = pdMembers(lv).length, sol = Math.min(n, prHash(h[0] + lv) % (n + 1)), ch = pdChosen(lv), r = pdRango(lv);
  var d = anAdd(1), fecha = d.getDate() + ' de ' + PR_MES[d.getMonth()];
  return '<section class="pd-ban" aria-label="Hoy y mañana en ' + lv + '"><div><small>Hoy, ' + lv + '</small><b>' + h[0] + ' ' + prEsc(h[1]) + '</b><span>' + pdRk(h[2]) + ', lo ' + (sol === 1 ? 'resolvió 1' : 'resolvieron ' + sol) + ' de ' + n + '</span></div>' +
    '<div class="' + (ch ? 'on' : 'off') + '"><small>Mañana, ' + fecha + '</small>' + (ch
      ? '<b>' + ch[0] + ' ' + prEsc(ch[1]) + '</b><span>' + pdRk(ch[2]) + ', ' + prEsc(pdTopicName(ch[3])) + '. Se publica a las 00:00. <button type="button" class="pd-link" data-pd-quitar>Quitar</button></span>'
      : '<b>Sin elegir</b><span>Si no eliges, a medianoche se publica uno de ' + prEsc(pdDef(lv).map(pdTopicName).join(' o ')) + ', entre ' + r[0] + ' y ' + r[1] + '.</span>') + '</div></section>';
}
function pdFilterCard() {
  var f = PD.draft, r = pdRango(PD.lv), same = +f.a === r[0] && +f.b === r[1];
  return '<section class="pr-card pd-f" aria-labelledby="pd-ft"><h2 class="pr-dsp" id="pd-ft">Buscar</h2>' +
    '<fieldset class="pd-ts"><legend>Temas de ' + PD.lv + '</legend>' + pdTopics(PD.lv).map(function (t) {
      return '<label><input type="checkbox" data-pd-t="' + t.id + '"' + (f.temas[t.id] ? ' checked' : '') + '><span>' + prEsc(t.name) + '</span>' + (pdDef(PD.lv).indexOf(t.id) >= 0 ? '<small>avanzado</small>' : '') + '</label>';
    }).join('') + '</fieldset>' +
    '<fieldset class="pd-rg"><legend>Rango de rating</legend><div><label class="pr-sr" for="pd-a">Desde</label><input id="pd-a" class="pr-in" type="number" step="100" min="800" max="3500" value="' + f.a + '" data-pd-a><span>a</span><label class="pr-sr" for="pd-b">Hasta</label><input id="pd-b" class="pr-in" type="number" step="100" min="800" max="3500" value="' + f.b + '" data-pd-b></div>' +
    (same ? '<small>Es el rango de ' + PD.lv + '.</small>' : '<button type="button" class="pd-link" data-pd-saverango>Guardarlo como rango de ' + PD.lv + '</button>') + '</fieldset>' +
    '<button type="button" class="pr-btn dark pd-go" data-pd-buscar>Buscar</button></section>';
}
function pdList() {
  var s = pdSearch(PD.applied), ch = pdChosen(PD.lv);
  var head = '<div class="pd-lh"><h2 class="pr-dsp" id="pd-lt">' + (s.list.length === 1 ? '1 candidato' : s.list.length + ' candidatos') + '</h2><span>Ningún ' + PD.lv + ' los resolvió</span></div>' +
    (s.def ? '<p class="lg-note">No elegiste temas: se usan los de por defecto, ' + prEsc(s.ks.map(pdTopicName).join(' y ')) + '.</p>' : '');
  var rows = s.list.map(function (p) {
    var on = ch && ch[0] === p[0];
    return '<div class="pd-row' + (on ? ' on' : '') + '"><span class="pd-code">' + p[0] + '</span><a href="' + pdCf(p[0]) + '" target="_blank" rel="noopener">' + prEsc(p[1]) + '<span class="pr-sr"> (abre Codeforces)</span></a><span class="pd-tema">' + prEsc(pdTopicName(p[3])) + '</span>' + pdRk(p[2]) +
      (on ? '<span class="pd-ok">Elegido para mañana</span>' : '<button type="button" class="pr-btn dark sm" data-pd-pick="' + p[0] + '">Elegir para mañana</button>') + '</div>';
  }).join('');
  var empty = '<p class="pr-empty">No hay problemas de esos temas en ese rango que nadie de ' + PD.lv + ' haya resuelto. Prueba otro tema o abre el rango.</p>';
  return '<section class="pr-card pd-l" aria-labelledby="pd-lt">' + head + (rows || empty) +
    (s.hidden ? '<p class="lg-note">' + (s.hidden === 1 ? 'Otro problema no sale porque ya lo resolvió' : s.hidden + ' problemas más no salen porque ya los resolvió') + ' alguien de ' + PD.lv + '.</p>' : '') + '</section>';
}
function pdBody() { return pdBanner() + '<div class="pd-cols">' + pdFilterCard() + pdList() + '</div>'; }
function pdTabs() {
  return '<div class="pr-tabs" role="group" aria-label="Nivel">' + ['Beginner', 'Junior', 'Senior'].map(function (l) {
    var ok = !!pdChosen(l);
    return '<button type="button" data-pd-lv="' + l + '" aria-pressed="' + (PD.lv === l) + '"><i style="background:' + PR_LV[l][2] + '"></i>' + l + '<span class="pd-st">' + (ok ? 'listo' : 'falta') + '</span></button>';
  }).join('') + '</div>';
}
function pdPill() {
  var n = pdFaltan();
  return '<a class="pr-pill" href="#/panel/dia"' + (n ? ' aria-label="Problema del día, falta elegir ' + n + (n === 1 ? ' nivel' : ' niveles') + '"' : '') + '><span class="pr-pi" style="background:#FDE7EF"><svg viewBox="0 0 24 24" fill="none" stroke="#C2185B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg></span><b>Problema del día</b>' +
    (n ? '<span class="pd-cnt" aria-hidden="true">' + n + '</span>' : '') + '<svg viewBox="0 0 24 24" fill="none" stroke="#C2185B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>';
}
function viewPdd() {
  if (!PD.draft || PD.draft.lv !== PD.lv) { PD.draft = pdFilters(PD.lv); PD.applied = JSON.parse(JSON.stringify(PD.draft)); }
  return '<div class="pr-page">' + prHero('Problema del día', 'panel', '<div id="pd-tabs">' + pdTabs() + '</div>', true) + '<main class="pr-main pd-main" id="pd-body">' + pdBody() + '</main></div>';
}
function pdRender(focusSel) {
  var b = document.getElementById('pd-body'); if (!b) return;
  b.innerHTML = pdBody(); document.getElementById('pd-tabs').innerHTML = pdTabs();
  if (focusSel) { var el = document.querySelector(focusSel); if (el) el.focus(); }
}
document.addEventListener('click', function (e) {
  if (!document.getElementById('pd-body')) return;
  var b, v;
  if ((b = e.target.closest('[data-pd-lv]'))) { PD.lv = b.dataset.pdLv; PD.draft = pdFilters(PD.lv); PD.applied = JSON.parse(JSON.stringify(PD.draft)); return pdRender('[data-pd-lv="' + PD.lv + '"]'); }
  if (e.target.closest('[data-pd-buscar]')) {
    if (!(+PD.draft.a <= +PD.draft.b)) return ctToast('El rating de inicio no puede ser mayor que el final.');
    PD.applied = JSON.parse(JSON.stringify(PD.draft)); return pdRender('#pd-lt');
  }
  if ((b = e.target.closest('[data-pd-pick]'))) {
    v = pdData(); v.man[PD.lv] = { d: pdTomorrow(), id: b.dataset.pdPick }; ctSave('gpc:pdd', v);
    var p = pdChosen(PD.lv); pdRender(); return ctToast('Mañana ' + PD.lv + ' tendrá ' + p[0] + ' ' + p[1] + '.');
  }
  if (e.target.closest('[data-pd-quitar]')) { v = pdData(); delete v.man[PD.lv]; ctSave('gpc:pdd', v); pdRender(); return ctToast('Quitaste el problema de mañana de ' + PD.lv + '.'); }
  if (e.target.closest('[data-pd-saverango]')) {
    if (!(+PD.draft.a <= +PD.draft.b)) return ctToast('El rating de inicio no puede ser mayor que el final.');
    v = pdData(); v.rango[PD.lv] = [+PD.draft.a, +PD.draft.b]; ctSave('gpc:pdd', v); pdRender('#pd-a'); return ctToast('El rango de ' + PD.lv + ' ahora es ' + PD.draft.a + ' a ' + PD.draft.b + '.');
  }
});
document.addEventListener('change', function (e) {
  if (!document.getElementById('pd-body')) return;
  var el = e.target;
  if (el.matches('[data-pd-t]')) PD.draft.temas[el.dataset.pdT] = el.checked;
  else if (el.matches('[data-pd-a]') || el.matches('[data-pd-b]')) {
    PD.draft[el.matches('[data-pd-a]') ? 'a' : 'b'] = +el.value || 0;
    var f = document.querySelector('.pd-rg'), r = pdRango(PD.lv), same = +PD.draft.a === r[0] && +PD.draft.b === r[1], old = f.querySelector('small, .pd-link');
    old.outerHTML = same ? '<small>Es el rango de ' + PD.lv + '.</small>' : '<button type="button" class="pd-link" data-pd-saverango>Guardarlo como rango de ' + PD.lv + '</button>';
  }
});

/* ---------- Contenido: temas avanzados en el ciclo (RF-CON-18) y ventana de tema ---------- */
// por ciclo: { idCiclo: { Junior: { idTema: fecha } } }. Cada ciclo nuevo empieza vacío.
function ctAvAll() {
  var v = ctLoad('gpc:ct:avanzados');
  if (!localStorage.getItem('gpc:ct:avanzados')) v = { c3: { Beginner: { impl: '2026-09-07', math1: '2026-10-05' }, Junior: { bs: '2026-11-10', twop: '2026-11-24' }, Senior: { seg: '2026-10-20', dsu: '2026-11-17' } } };
  return v;
}
function ctAvOf(lvn) { var S = cyStatus(cyData()); return S.cur ? ((ctAvAll()[S.cur.id] || {})[lvn] || {}) : {}; }
// qué temas planea avanzar cada nivel en el ciclo: { idCiclo: { Junior: [idTema] } }. No todos los temas se avanzan.
function ctPlanAll() {
  var v = ctLoad('gpc:ct:plan');
  if (!localStorage.getItem('gpc:ct:plan')) v = { c3: { Beginner: ['impl', 'math1', 'sort', 'greedy'], Junior: ['bs', 'twop', 'graph1', 'dp1'], Senior: ['seg', 'dsu', 'sp', 'trees'] } };
  return v;
}
function ctPlanOf(lvn) { var S = cyStatus(cyData()); return S.cur ? ((ctPlanAll()[S.cur.id] || {})[lvn] || []) : []; }
function ctTopBars() {
  var S = cyStatus(cyData()), lvn = ctLvName(), av = ctAvOf(lvn), out = '';
  if (S.cur) {
    var pub = ctTmPub(), all = ctTopicsOf(pub, CT.lv), plan = ctPlanOf(lvn), ts = all.filter(function (t) { return plan.indexOf(t.id) >= 0; });
    var n = ts.filter(function (t) { return av[t.id]; }).length, body;
    if (CT.plan) {
      body = '<fieldset class="ct-plan"><legend>Marca los temas que ' + lvn + ' va a avanzar en este ciclo</legend><div>' + all.map(function (t) {
        var on = plan.indexOf(t.id) >= 0;
        return '<label class="ct-pch' + (on ? ' on' : '') + '"><input type="checkbox" data-ct-plan="' + t.id + '"' + (on ? ' checked' : '') + '><span class="ct-avc" aria-hidden="true">' + prEsc(t.glyph) + '</span>' + prEsc(t.name) + '</label>';
      }).join('') + '</div></fieldset>';
    } else if (!ts.length) body = '<p class="pr-empty">Todavía no elegiste qué temas va a avanzar ' + lvn + ' en este ciclo.</p>';
    else body = '<div class="ct-avl">' + ts.map(function (t) {
      var on = !!av[t.id];
      return '<button type="button" class="ct-avs' + (on ? ' on' : '') + '" data-ct-av="' + t.id + '" aria-pressed="' + on + '"><span class="ct-avc" aria-hidden="true">' + prEsc(t.glyph) + '</span><b>' + prEsc(t.name) + '</b><small>' + (on ? 'Avanzado el ' + lgDate(av[t.id]) : 'Marcar avanzado') + '</small></button>';
    }).join('') + '</div>';
    out += '<section class="pr-card ct-av" aria-labelledby="ct-avt"><div class="ct-avh"><div><h2 class="pr-dsp" id="ct-avt">Temas de ' + lvn + ' en el ' + prEsc(cyName(S.cur)) + '</h2>' +
      (ts.length && !CT.plan ? '<span>' + n + ' de ' + ts.length + ' avanzados</span>' : '') + '</div>' +
      '<button type="button" class="pr-btn ' + (CT.plan ? 'dark' : 'ghost') + '" data-ct-planed>' + (CT.plan ? 'Listo' : ts.length ? 'Elegir temas del ciclo' : 'Elegir temas') + '</button></div>' + body +
      (CT.plan ? '' : '<p class="lg-note">Toca un tema cuando el grupo lo termine de ver. Cada ciclo empieza vacío, y el Problema del día usa los avanzados por defecto.</p>') + '</section>';
  }
  if (ctTmHasDraft()) out += '<div class="ct-tmbar" role="status"><b>Hay cambios en los temas en borrador</b><span>Los miembros todavía ven la versión publicada.</span><button type="button" class="pr-btn ghost" data-ct-tmdis>Descartar</button><button type="button" class="pr-btn dark" data-ct-tmpub>Publicar</button></div>';
  return out;
}
var CTD = { id: null, name: '', glyph: '' };
function ctTDialog(tid) {
  var t = tid && ctTopic(tid);
  CTD = { id: tid, name: t ? ctTName(t) : '', glyph: t ? ctTGlyph(t) : CT_GLYPHS[0] };
  var box = document.getElementById('popbox'); box.className = 'box ctd';
  ctTDraw(); document.getElementById('pop').classList.add('open');
  var i = document.getElementById('ctd-n'); if (i) i.focus();
}
function ctTDraw() {
  var box = document.getElementById('popbox'), t = CTD.id && ctTopic(CTD.id), subs = t ? ctCount(t, true) : 0, ts = ctLvTopics(CT.lv), pos = t ? ts.indexOf(t) : -1;
  box.innerHTML = '<div class="ctd-in" role="group" aria-labelledby="ctd-t"><h3 class="pr-dsp" id="ctd-t">' + (t ? 'Editar tema' : 'Nuevo tema de ' + ctLvName()) + '</h3>' +
    '<div class="ctd-top"><span class="ctd-gl" aria-hidden="true">' + prEsc(CTD.glyph) + '</span><div class="ct-fl"><label for="ctd-n">Nombre</label><input id="ctd-n" class="pr-in" value="' + prEsc(CTD.name) + '" data-ctd-n placeholder="Ej. Ventanas deslizantes"></div></div>' +
    '<fieldset class="ctd-ic"><legend>Ícono</legend><div>' + CT_GLYPHS.map(function (g, i) {
      return '<label><input type="radio" name="ctd-g" value="' + i + '" data-ctd-g' + (g === CTD.glyph ? ' checked' : '') + '><span>' + prEsc(g) + '</span></label>';
    }).join('') + '</div></fieldset>' +
    (t ? '<div class="ctd-pos"><span>Lugar ' + (pos + 1) + ' de ' + ts.length + ' en Guía y Roadmap</span><button type="button" class="pr-btn ghost sm" data-ctd-mv="-1"' + (pos <= 0 ? ' disabled' : '') + '>Subir</button><button type="button" class="pr-btn ghost sm" data-ctd-mv="1"' + (pos >= ts.length - 1 ? ' disabled' : '') + '>Bajar</button></div>' +
      '<div class="ctd-del"><b>Eliminar este tema</b><span>Se borran ' + (subs === 1 ? 'su subtema' : 'sus ' + subs + ' subtemas') + '. Al publicar, se quitan las marcas de los miembros en sus problemas y se recalcula su avance en Guía y Roadmap.</span><button type="button" class="pd-link" data-ctd-del>Eliminar ' + prEsc(ctTName(t)) + '</button></div>' : '') +
    '<div class="ctd-acts"><button type="button" class="pr-btn ghost" id="pclose">Cancelar</button><button type="button" class="pr-btn dark" data-ctd-save>' + (t ? 'Guardar como borrador' : 'Agregar como borrador') + '</button></div></div>';
}
function ctTClose() { document.getElementById('pop').classList.remove('open'); document.getElementById('popbox').className = 'box'; }
document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-ctd-n]')) CTD.name = e.target.value; });
document.addEventListener('change', function (e) {
  if (!e.target.matches || !e.target.matches('[data-ctd-g]')) return;
  CTD.glyph = CT_GLYPHS[+e.target.value]; var g = document.querySelector('.ctd-gl'); if (g) g.textContent = CTD.glyph;
});
document.addEventListener('click', function (e) {
  if (!document.querySelector('.ctd-in')) return;
  var b, d = ctTmDraft();
  if (e.target.id === 'pclose' || e.target.id === 'pop') { document.getElementById('popbox').className = 'box'; return; }
  if (e.target.closest('[data-ctd-save]')) {
    var nm = CTD.name.trim(); if (!nm) { ctToast('Escribe el nombre del tema.'); return document.getElementById('ctd-n').focus(); }
    var nu = d.nuevos.filter(function (x) { return x.id === CTD.id; })[0];
    if (!CTD.id) { var id = 'tm' + Date.now().toString(36); d.nuevos.push({ id: id, level: CT_SLUG_LV[CT.lv], name: nm, glyph: CTD.glyph }); CT.tid = id; CT.k = 0; CT.open[id] = true; }
    else if (nu) { nu.name = nm; nu.glyph = CTD.glyph; if (CT_NEWT[nu.id]) { CT_NEWT[nu.id].name = nm; CT_NEWT[nu.id].glyph = CTD.glyph; } }
    else { var t = ctTopic(CTD.id), m = d.meta[CTD.id] = d.meta[CTD.id] || {}; m.name = nm; m.glyph = CTD.glyph; if (nm === (t._name0 || t.name) && CTD.glyph === (t._glyph0 || t.glyph)) { delete m.name; delete m.glyph; if (!Object.keys(m).length) delete d.meta[CTD.id]; } }
    ctTmSave(d); ctTClose(); ctRender(); return ctToast(CTD.id ? 'Guardaste "' + nm + '" como borrador.' : 'Agregaste "' + nm + '" como borrador. Publica para que lo vean los miembros.');
  }
  if ((b = e.target.closest('[data-ctd-mv]'))) {
    var ts = ctLvTopics(CT.lv).map(function (x) { return x.id; }), i = ts.indexOf(CTD.id), j = i + +b.dataset.ctdMv;
    if (j < 0 || j >= ts.length) return;
    ts.splice(j, 0, ts.splice(i, 1)[0]); d.orden[CT.lv] = ts; ctTmSave(d); ctTDraw(); ctRender();
    var f = document.querySelector('[data-ctd-mv="' + b.dataset.ctdMv + '"]'); if (f && !f.disabled) f.focus(); return;
  }
  if (e.target.closest('[data-ctd-del]')) {
    var t2 = ctTopic(CTD.id), name = ctTName(t2);
    if (!confirm('¿Eliminar "' + name + '" y sus subtemas? Queda como borrador hasta que publiques.')) return;
    if (d.nuevos.some(function (x) { return x.id === CTD.id; })) d.nuevos = d.nuevos.filter(function (x) { return x.id !== CTD.id; });
    else (d.meta[CTD.id] = d.meta[CTD.id] || {}).del = true;
    if (d.orden[CT.lv]) d.orden[CT.lv] = d.orden[CT.lv].filter(function (x) { return x !== CTD.id; });
    ctTmSave(d); if (CT.tid === CTD.id) CT.tid = null; ctTClose(); ctRender(); return ctToast('"' + name + '" se eliminará al publicar. Si fue un error, descarta los cambios.');
  }
});

document.addEventListener('change', function (e) {
  if (!e.target.matches || !e.target.matches('[data-ct-plan]')) return;
  var S = cyStatus(cyData()); if (!S.cur) return;
  var lvn = ctLvName(), tid = e.target.dataset.ctPlan, pl = ctPlanAll(), cur = ((pl[S.cur.id] = pl[S.cur.id] || {})[lvn] = pl[S.cur.id][lvn] || []);
  if (e.target.checked) { if (cur.indexOf(tid) < 0) cur.push(tid); }
  else {
    pl[S.cur.id][lvn] = cur.filter(function (x) { return x !== tid; });
    // un tema que sale del plan deja de contar como avanzado
    var av = ctAvAll(); if (av[S.cur.id] && av[S.cur.id][lvn] && av[S.cur.id][lvn][tid]) { delete av[S.cur.id][lvn][tid]; ctSave('gpc:ct:avanzados', av); }
  }
  ctSave('gpc:ct:plan', pl); e.target.closest('label').classList.toggle('on', e.target.checked);
  var tr = document.getElementById('ct-tree'); if (tr) tr.innerHTML = ctTree();
});
