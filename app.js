'use strict';
{
const $ = s => document.querySelector(s);
const lot = s => esc(s).replace(/(\d) (?=\d{3}|€)/g, '$1\u00a0');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => iso(new Date());
const back = n => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
const num = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const left = e => num(e) - num(today());
const long = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }); };

// ---------- thèmes : couleur du ticket, encre, dessin ----------
const L = 'fill="#fff"', H = 'fill="#fff" fill-opacity=".45"', D = 'fill="#0b1030" fill-opacity=".3"';
const CAT = {
  pc: ['PC gamer', '#6a55d9', '#fff', `<path ${D} d="M0 150L70 118H400V200H0z"/><rect ${H} x="60" y="52" width="128" height="80" rx="8"/><rect ${D} x="69" y="61" width="110" height="62" rx="3"/><rect ${H} x="114" y="132" width="20" height="16"/><rect ${H} x="94" y="146" width="60" height="7" rx="3"/><rect ${L} x="206" y="22" width="86" height="134" rx="10"/><rect ${D} x="216" y="32" width="48" height="114" rx="5"/><circle ${L} cx="240" cy="54" r="15"/><circle ${L} cx="240" cy="89" r="15"/><circle ${L} cx="240" cy="124" r="15"/><circle fill="var(--c)" cx="240" cy="54" r="6"/><circle fill="var(--c)" cx="240" cy="89" r="6"/><circle fill="var(--c)" cx="240" cy="124" r="6"/><circle fill="var(--c)" cx="278" cy="40" r="5"/>`],
  game: ['Consoles et jeux', '#cf3f2d', '#fff', `<path ${D} d="M0 158Q180 116 400 158V200H0z"/><path ${L} d="M116 48h118c34 0 50 30 56 72 4 30-26 42-44 18l-14-19H118l-14 19c-18 24-48 12-44-18 6-42 22-72 56-72z"/><path fill="var(--c)" d="M112 66h15v14h14v15h-14v14h-15V95H98V80h14z"/><circle fill="var(--c)" cx="230" cy="74" r="8"/><circle fill="var(--c)" cx="248" cy="90" r="8"/><circle fill="var(--c)" cx="212" cy="90" r="8"/><circle fill="var(--c)" cx="230" cy="106" r="8"/>`],
  phone: ['Téléphones', '#2467d1', '#fff', `<path ${D} d="M0 164L400 112V200H0z"/><g transform="rotate(-11 150 100)"><rect ${H} x="104" y="20" width="84" height="168" rx="15"/><circle ${L} cx="124" cy="42" r="10"/><circle ${L} cx="124" cy="68" r="10"/></g><g transform="rotate(8 230 110)"><rect ${L} x="186" y="26" width="90" height="176" rx="16"/><rect fill="var(--c)" x="194" y="35" width="74" height="160" rx="9"/><circle ${L} cx="231" cy="46" r="4"/><path ${H} d="M194 128q36-34 74 0v58q0 9-9 9h-56q-9 0-9-9z"/></g>`],
  tech: ['High-tech', '#0c7f86', '#fff', `<circle ${D} cx="180" cy="116" r="104"/><path fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" d="M112 122v-14a68 68 0 0 1 136 0v14"/><rect ${L} x="92" y="104" width="38" height="66" rx="16"/><rect ${L} x="230" y="104" width="38" height="66" rx="16"/><rect ${H} x="124" y="112" width="13" height="50" rx="6"/><rect ${H} x="223" y="112" width="13" height="50" rx="6"/>`],
  ai: ['IA', '#a23a93', '#fff', `<circle ${D} cx="190" cy="104" r="86"/><path ${L} d="M182 26c8 50 24 66 74 74-50 8-66 24-74 74-8-50-24-66-74-74 50-8 66-24 74-74z"/><path ${H} d="M272 32c3 19 9 25 28 28-19 3-25 9-28 28-3-19-9-25-28-28 19-3 25-9 28-28z"/><path ${H} d="M92 122c3 15 7 19 22 22-15 3-19 7-22 22-3-15-7-19-22-22 15-3 19-7 22-22z"/>`],
  home: ['Maison', '#f0b429', '#2b1c00', `<rect ${D} y="152" width="400" height="60"/><path ${L} d="M284 34h38l15 40h-68z"/><rect ${L} x="300" y="74" width="6" height="82"/><rect ${L} x="286" y="152" width="34" height="6" rx="3"/><rect ${H} x="104" y="50" width="134" height="84" rx="22"/><rect ${L} x="84" y="86" width="34" height="62" rx="15"/><rect ${L} x="224" y="86" width="34" height="62" rx="15"/><rect ${L} x="108" y="106" width="126" height="42" rx="9"/><rect ${D} x="104" y="148" width="9" height="13"/><rect ${D} x="230" y="148" width="9" height="13"/>`],
  reno: ['Bricolage', '#bd4a15', '#fff', `<path ${H} d="M0 0h236v84q0 12-12 12t-12-12q0-9-9-9t-9 9v26q0 11-11 11t-11-11V88q0-10-10-10t-10 10v8q0 10-10 10t-10-10H0z"/><rect ${L} x="206" y="52" width="110" height="44" rx="12"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" d="M316 74h20v38h-74v22"/><rect ${D} x="250" y="130" width="24" height="70" rx="9"/>`],
  trip: ['Voyages', '#0b78ab', '#fff', `<circle ${H} cx="282" cy="62" r="34"/><path ${D} d="M0 168q50-26 100 0t100 0 100 0 100 0v50H0z"/><path ${L} d="M84 122l188-62c18-6 32 6 14 16l-58 26-34 60-18 6 10-54-44 18-14 20-13 3 4-24z"/><path ${L} d="M150 99L112 58l17-5 62 33z"/>`],
  fun: ['Mangas et loisirs', '#b0357a', '#fff', `<path ${D} d="M0 158L400 134V200H0z"/><g transform="rotate(-8 140 110)"><rect ${H} x="96" y="44" width="84" height="120" rx="6"/><rect ${L} x="96" y="44" width="15" height="120" rx="5"/></g><g transform="rotate(7 236 110)"><rect ${L} x="190" y="36" width="92" height="130" rx="6"/><rect ${D} x="190" y="36" width="15" height="130" rx="5"/><path fill="var(--c)" d="M243 62l9 20 22 2-17 14 5 22-19-12-19 12 5-22-17-14 22-2z"/></g>`],
  sport: ['Sport et rando', '#28804a', '#fff', `<path ${D} d="M0 176L84 78l44 50 62-86 96 112 40-42 74 64v40H0z"/><path ${H} d="M190 42l32 38-18-4-14 12-12-14-14 6z"/><rect ${L} x="112" y="134" width="150" height="13" rx="6"/><rect ${L} x="100" y="108" width="24" height="65" rx="9"/><rect ${L} x="250" y="108" width="24" height="65" rx="9"/><rect ${H} x="80" y="118" width="18" height="45" rx="7"/><rect ${H} x="276" y="118" width="18" height="45" rx="7"/>`],
};
const KEYS = Object.keys(CAT);
const cat = k => CAT[k] ?? CAT.tech;
const tint = k => `--c:${cat(k)[1]};--on:${cat(k)[2]}`;
const art = (k, box = '0 14 400 170') => `<svg viewBox="${box}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${cat(k)[3]}</svg>`;
const ICO = {
  like: '<svg viewBox="0 0 24 24" fill="var(--like)"><path d="M12 20.5C5 15.4 2.8 12.3 2.8 8.9 2.8 6 5 4 7.5 4 9.500 4 11.200 5.200 12 6.900 12.800 5.200 14.500 4 16.500 4 19 4 21.200 6 21.200 8.900c0 3.400-2.200 6.500-9.200 11.600z"/></svg>',
  rt: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--rt)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 8.500L7 5l3.500 3.500M7 5v11a3 3 0 0 0 3 3h3M20.500 15.500L17 19l-3.500-3.500M17 19V8a3 3 0 0 0-3-3h-3"/></svg>',
  com: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--com)" stroke-width="2.200" stroke-linejoin="round"><path d="M4 5h16v11H11l-4.500 4v-4H4z"/></svg>',
};

// ---------- mémoire du téléphone ----------
const KEY = 'chasseur-v1';
let S = { played: {}, follow: {}, cat: 'all', noami: false };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') S = { ...S, ...s }; } catch {}
for (const k of ['played', 'follow']) if (!S[k] || typeof S[k] !== 'object' || Array.isArray(S[k])) S[k] = {};
if (!KEYS.includes(S.cat)) S.cat = 'all';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast("Ce téléphone refuse l'enregistrement. Vérifie l'espace libre."); } };
navigator.storage?.persist?.().catch(() => {});

let data = null, err = '', view = 'jouer', skipped = new Set(), opened = '', avant = null, want = '', q = '', seg = 'play', busy = false;
const okUser = u => /^[A-Za-z0-9_]{1,15}$/.test(u);
const okPost = p => /^\d{5,25}$/.test(p ?? '');
const okUrl = u => /^https:\/\//.test(u ?? '') ? u : '';
const follows = u => !!S.follow[u.toLowerCase()];
// Retrouve aussi un concours déjà joué sous un autre nom, grâce au numéro du post.
const joue = c => S.played[c.id] ?? (okPost(c.x?.post) ? Object.values(S.played).find(p => String(p?.url ?? '').endsWith('/status/' + c.x.post)) : undefined);
const isDone = c => { const p = joue(c); return !!p && (!c.daily || p.status !== 'play' || iso(new Date(p.at)) === today()); };
// Un concours est plus rapide quand le post est connu et qu'aucun ami n'est à identifier.
const ami = c => /\bamis?\b|identifier|inviter/i.test(c.how ?? '');
const effort = c => (okPost(c.x?.post) ? 0 : 1) + (ami(c) ? 2 : 0);
const pool = (k = S.cat) => (data?.liste ?? []).filter(c => (left(c.end) >= 0 || c.id === opened) && (c.id === opened || !isDone(c)) && (k === 'all' || c.cat === k) && c.net === 'X' && (!S.noami || !ami(c))).sort((a, b) => !!joue(a) - !!joue(b) || (a.end < b.end ? -1 : a.end > b.end ? 1 : effort(a) - effort(b)));
const queue = () => { const l = pool(), a = l.filter(c => !skipped.has(c.id)), b = l.filter(c => skipped.has(c.id)), all = [...a, ...b]; const w = all.findIndex(c => c.id === want); if (w > 0) all.unshift(all.splice(w, 1)[0]); return all; };

// ---------- liens : sur Android, on vise l'appli X directement ----------
const ANDROID = /Android/i.test(navigator.userAgent);
const APP = { 'x.com': 'com.twitter.android' };
const link = u => {
  u = okUrl(u); if (!u) return 'href="#"';
  let host = ''; try { host = new URL(u).host; } catch { return 'href="#"'; }
  if (ANDROID && APP[host]) return `href="${esc('intent://' + u.slice(8) + '#Intent;scheme=https;package=' + APP[host] + ';S.browser_fallback_url=' + encodeURIComponent(u) + ';end')}"`;
  return `href="${esc(u)}" target="_blank" rel="noopener"`;
};

// Post inconnu : on ouvre dans X les derniers posts du compte sur ce lot, au lieu de tout son profil.
const cible = c => {
  const m = okPost(c.x?.post) ? null : /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})$/.exec(c.url ?? ''); if (!m) return c.url;
  return 'https://x.com/search?q=' + encodeURIComponent(`from:${m[1]} ${typeof c.mot === 'string' && c.mot ? c.mot + ' ' : ''}since:${back(c.daily ? 0 : 21)}`) + '&f=live';
};

// ---------- écrans ----------
const whenTxt = n => n < 0 ? 'Vient de finir' : n === 0 ? 'Finit ce soir' : n === 1 ? 'Finit demain' : `Encore ${n} jours`;
const chips = () => `<div class="chips" role="group" aria-label="Thèmes"><button data-cat="all" aria-pressed="${S.cat === 'all'}" style="--c:var(--ink);--on:var(--bg)">Tout ${pool('all').length}</button>${KEYS.map(k => [k, pool(k).length]).filter(([k, n]) => n || k === S.cat).map(([k, n]) => `<button data-cat="${k}" aria-pressed="${S.cat === k}" style="${tint(k)}">${cat(k)[0]} ${n}</button>`).join('')}</div>`;

const filtres = () => { const f = [S.noami && ['noami', 'Sans identifier d\'amis']].filter(Boolean); return f.length ? `<div class="wrap flt">${f.map(([k, t]) => `<button class="b" data-off="${k}" aria-label="Retirer le filtre ${t}">${t}<svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>`).join('')}</div>` : ''; };
// Comptes demandés par les concours encore à jouer, sans doublon.
const comptes = () => { const m = new Map(); for (const c of data?.liste ?? []) if (left(c.end) >= 0 && Array.isArray(c.x?.suivre)) for (const u of c.x.suivre) if (okUser(u)) m.set(u.toLowerCase(), u); return [...m.values()].sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1); };
const vComptes = () => { const l = comptes(), n = l.filter(follows).length; return l.length ? `<details id="fol"><summary>Comptes X déjà suivis<span class="nb">${n} sur ${l.length}</span></summary><div><p class="soft">Coche ceux que tu suis : l'appli ne te les proposera plus. Touche un nom pour vérifier dans X.</p>${n < l.length ? '<button class="main" data-a="tous">Tout cocher</button>' : ''}<div>${l.map(u => `<div class="cp"><a ${link('https://x.com/' + u)}>@${esc(u)}</a><label class="sw"><input type="checkbox" data-sw="${esc(u)}" aria-label="Déjà suivi : @${esc(u)}" ${follows(u) ? 'checked' : ''}></label></div>`).join('')}</div></div></details>` : ''; };
const ticket = (c, nx) => {
  const x = c.x ?? {}, post = okPost(x.post), us = (Array.isArray(x.suivre) ? x.suivre : []).filter(okUser), todo = us.filter(u => !follows(u)), ok = us.filter(follows), n = left(c.end);
  const steps = post ? [x.like && [ICO.like, 'Aimer'], x.rt && [ICO.rt, 'Repartager'], x.texte && [ICO.com, 'Commenter']].filter(Boolean) : [];
  const on = opened === c.id, deja = c.daily && (on ? avant : joue(c));
  return `<article class="tk" data-id="${esc(c.id)}" style="${tint(c.cat)}"><div class="up">
<div class="art">${art(c.cat)}<span class="when${n < 2 ? ' hot' : ''}">${whenTxt(n)}</span></div>
<div class="txt"><h2>${lot(c.lot)}</h2><p class="who">${esc(c.org)}, sur X${deja ? '. <b>Déjà joué un autre jour</b>, tu peux retenter aujourd\'hui' : c.daily ? '. Rejouable chaque jour' : ''}</p>
${steps.length ? `<div class="do">${steps.map(([i, t]) => `<span>${i}${t}</span>`).join('')}</div>` : ''}
${!steps.length || /ami/.test(c.how) ? `<p class="say">${esc(c.how)}</p>` : ''}
${post && x.texte ? `<p class="say">À coller en commentaire : « ${esc(x.texte.trim())} »</p>` : ''}
${us.length ? `<div class="fo">${todo.map(u => `<div><a class="b" ${link('https://x.com/intent/follow?screen_name=' + u)} data-f="${esc(u)}">Suivre @${esc(u)}</a><button data-ok="${esc(u)}">Déjà suivi</button></div>`).join('')}${todo.length > 1 ? `<button data-a="okall">Tous déjà suivis</button>` : ''}${ok.length ? `<span class="ok">Déjà suivis :${ok.map(u => `<button data-un="${esc(u)}">@${esc(u)}</button>`).join('')}</span>` : ''}</div>` : ''}
</div></div><div class="st">${on
    ? `<div class="act"><button data-a="done">C'est joué</button>${nx ? `<a class="b main" ${link(cible(nx))} data-a="next">Joué, au suivant</a>` : '<button class="main" data-a="done">Terminer</button>'}</div><div class="two"><a class="b again" ${link(cible(c))} data-a="go">Rouvrir</a><button class="again" data-a="annul">Pas joué</button></div><p class="say nx">Enregistré dans tes participations.</p>${nx ? `<p class="say nx">Suivant : ${lot(nx.lot)}. ${esc(nx.how)}</p>` : ''}`
    : `<div class="act"><button data-a="skip">Passer</button><a class="b main" ${link(cible(c))} data-a="go">Participer</a></div><button class="again" data-a="done">J'ai déjà joué</button>`}</div></article>`;
};

const vJouer = () => {
  const l = queue(), n = l.length, hot = l.filter(c => left(c.end) === 0).length;
  const auj = Object.values(S.played).filter(p => iso(new Date(p.at)) === today()).length;
  const head = `<div class="top"><div><h1>${n ? (n > 1 ? n + ' concours à jouer' : 'Dernier concours') : 'Tout est joué'}</h1><p class="soft">${hot ? hot + (hot > 1 ? ' finissent' : ' finit') + ' ce soir' : n ? 'Aucune urgence ce soir' : 'De nouveaux concours arrivent chaque matin'}${auj ? `, ${auj} ${auj > 1 ? 'joués' : 'joué'} aujourd'hui` : ''}</p></div></div>`;
  if (!n) return head + chips() + filtres() + `<div class="empty"><h2>Rien à jouer ici</h2><p class="soft">${S.cat !== 'all' ? 'Regarde les autres thèmes, ou cherche directement sur X depuis la liste.' : 'Reviens demain matin, ou cherche directement sur X depuis la liste.'}</p>${S.cat !== 'all' ? '<button class="main" data-cat="all">Voir tous les thèmes</button>' : '<button class="main" data-v="liste">Ouvrir la liste</button>'}</div>`;
  return head + chips() + filtres() + `<div id="deck">${l[1] ? `<div class="peek" style="${tint(l[1].cat)}"></div>` : ''}${ticket(l[0], l[1])}</div>`;
};

const SEARCH = [['PC gamer', '("PC gamer" OR "PC portable" OR RTX)'], ['Consoles', '(PS5 OR Switch OR Xbox)'], ['Téléphones', '(iPhone OR Galaxy OR Pixel OR Nothing)'], ['IA', '(ChatGPT OR Claude OR Gemini)'], ['Clim et chauffage', '(climatiseur OR climatisation OR radiateur)'], ['Maison connectée', '("maison connectée" OR domotique OR "Philips Hue")'], ['Bricolage', '(bricolage OR outillage OR perceuse)'], ['Voyages', '(voyage OR séjour OR "billets d\'avion")'], ['Boxe et muscu', '(boxe OR musculation OR haltères)'], ['Randonnée', '(randonnée OR trail OR bivouac)']];
const sx = t => 'https://x.com/search?q=' + encodeURIComponent(`(concours OR "à gagner") (RT OR follow) ${t} lang:fr -filter:replies -filter:retweets -crypto -NFT since:${back(3)}`) + '&f=live';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const rows = () => {
  const l = pool().filter(c => !isDone(c)).filter(c => !q || norm(c.lot + ' ' + c.org).includes(norm(q)));
  const G = [['Ce soir', n => n === 0], ['Demain', n => n === 1], ['Cette semaine', n => n > 1 && n < 8], ['Plus tard', n => n > 7]];
  return G.map(([t, f]) => { const g = l.filter(c => f(left(c.end))); return g.length ? `<h2 class="grp">${t}<span>${g.length}</span></h2>` + g.map(c => `<button class="li" data-open="${esc(c.id)}" style="${tint(c.cat)}"><i>${art(c.cat, '80 0 200 200')}</i><span><b>${lot(c.lot)}</b><small>${esc(c.org)}${okPost(c.x?.post) ? '' : ', post à trouver'}${joue(c) ? ', déjà joué un autre jour' : ''}</small></span><em>${left(c.end) < 2 ? '' : left(c.end) + ' j'}</em></button>`).join('') : ''; }).join('') || `<p class="soft" style="padding:26px 0">Aucun concours ne correspond. Efface la recherche ou change de thème.</p>`;
};
const pistes = () => { const l = (Array.isArray(data?.pistes) ? data.pistes : []).filter(p => p && typeof p.lot === 'string' && typeof p.q === 'string' && /^\d{4}-\d\d-\d\d$/.test(p.end) && left(p.end) >= 0); return l.length ? `<h2 class="grp">Pistes à chercher<span>${l.length}</span></h2><p class="soft" style="font-size:14px">Concours repérés, mais dont le compte n'est pas connu. Un appui lance la recherche dans X.</p>${l.map(p => `<a class="li ps" ${link('https://x.com/search?q=' + encodeURIComponent(p.q + ' since:' + back(21)) + '&f=live')}><span><b>${lot(p.lot)}</b><small>Finit le ${long(p.end)}</small></span><em>Chercher</em></a>`).join('')}` : ''; };
const vListe = () => `<div class="top"><h1>Tous les concours</h1></div>${chips()}<div class="find"><input id="q" type="search" placeholder="Chercher un lot ou une marque" aria-label="Chercher" value="${esc(q)}"><label class="sw"><input type="checkbox" id="noami" ${S.noami ? 'checked' : ''}>Sans identifier d'amis</label></div><div id="rows">${rows()}</div>
${pistes()}<h2 class="grp">Chercher en direct sur X</h2><div class="wrap">${SEARCH.map(([t, s]) => `<a class="b" ${link(sx(s))}>${t}</a>`).join('')}</div>
<p class="soft" style="margin-top:22px;font-size:14px">Liste du ${data ? long(data.maj) : ''}. Vérifie le règlement avant de jouer.</p>`;

const kind = p => p.status !== 'play' ? p.status : p.end && p.end < today() ? 'check' : 'play';
const SEG = [['play', 'En cours'], ['check', 'À vérifier'], ['won', 'Gagnés'], ['lost', 'Perdus']];
const vSuivi = () => {
  const l = Object.entries(S.played).map(([id, p]) => ({ id, ...p })), by = k => l.filter(p => kind(p) === k);
  const cur = by(seg).sort((a, b) => (a.end || '9') < (b.end || '9') ? -1 : 1);
  return `<div class="top"><h1>Mes participations</h1></div>
<div class="score"><div><b class="num">${l.length}</b><small>jouées</small></div><div><b class="num">${by('check').length}</b><small>à vérifier</small></div><div><b class="num">${by('won').length}</b><small>${by('won').length > 1 ? 'gagnées' : 'gagnée'}</small></div></div>
<div class="seg">${SEG.map(([k, t]) => `<button data-seg="${k}" aria-pressed="${k === seg}">${t}</button>`).join('')}</div>
${cur.map(p => { const m = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})(\/|$)/.exec(p.url ?? ''); const k = p.cat || data?.liste.find(c => c.id === p.id)?.cat || 'tech'; return `<article class="pl" data-id="${esc(p.id)}"><i style="${tint(k)}">${art(k, '80 0 200 200')}</i><div><h3>${lot(p.lot || 'Lot non précisé')}</h3><p class="soft">${esc(p.org)}${p.end ? ', fin le ' + long(p.end) : ''}</p></div><div class="wrap">${okUrl(p.url) ? `<a class="b" ${link(p.url)}>Voir</a>` : ''}${p.status === 'play' ? `${m && kind(p) === 'check' ? `<a class="b find1" ${link('https://x.com/search?q=' + encodeURIComponent(`from:${m[1]} (gagnant OR gagnants OR bravo OR félicitations OR résultat)${p.end ? ' since:' + p.end : ''}`) + '&f=live')}>Chercher le résultat</a>` : ''}<button data-p="won">Gagné</button><button data-p="lost">Perdu</button>` : '<button data-p="play">Remettre en cours</button>'}<button data-p="del">Retirer</button></div></article>`; }).join('') || `<p class="soft" style="padding:26px 0">${{ play: 'Les concours que tu valides arrivent ici.', check: "Un concours arrive ici quand sa date de fin est passée.", won: 'Ton premier lot gagné sera ici.', lost: 'Aucun concours perdu.' }[seg]}</p>`}
${vComptes()}<details id="add"><summary>Ajouter un concours trouvé sur X</summary><div><p class="soft">Dans X, touche Partager et choisis Chasseur, ou colle le lien ici.</p><input id="al" inputmode="url" placeholder="https://x.com/…/status/…" aria-label="Lien du post"><input id="ap" placeholder="Lot à gagner" aria-label="Lot à gagner" maxlength="100"><label>Date de fin, si tu la connais<input id="ad" type="date"></label><button class="main" data-a="add">Ajouter</button></div></details>
<details><summary>Repérer un faux concours</summary><div><p>Un vrai organisateur ne demande jamais de frais, de carte bancaire, de mot de passe ni de code reçu par SMS. Si on t'annonce un gain, vérifie que le message vient exactement du compte qui a publié le concours.</p></div></details>
<details><summary>Sauvegarder mes participations</summary><div><p class="soft">Elles restent sur ce téléphone. Copie la sauvegarde avant d'en changer.</p><button data-a="exp">Copier la sauvegarde</button><input id="im" placeholder="Coller une sauvegarde" aria-label="Sauvegarde à restaurer"><button data-a="imp">Restaurer</button></div></details>`;
};

const render = () => {
  document.querySelectorAll('nav.bar button').forEach(b => b.dataset.v === view ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  const chip = $('.chips')?.scrollLeft ?? 0;
  if (!data && view !== 'suivi') { $('#app').innerHTML = err ? `<div class="empty"><h2>Liste indisponible</h2><p class="soft">${err}</p><button class="main" data-a="reload">Réessayer</button></div>` : '<p class="soft">Chargement des concours…</p>'; return; }
  const A = document.activeElement, foc = A?.id ? '#' + A.id : ['cat', 'seg', 'a'].filter(k => A?.dataset?.[k]).map(k => `#app [data-${k}="${A.dataset[k]}"]`)[0];
  const champs = ['al', 'ap', 'ad', 'im'].map(i => [i, $('#' + i)?.value]), ouvert = ['add', 'fol'].filter(i => $('#' + i)?.open);
  $('#app').innerHTML = view === 'jouer' ? vJouer() : view === 'liste' ? vListe() : vSuivi();
  const cs = $('.chips'); if (cs) { cs.scrollLeft = chip; const r = cs.querySelector('[aria-pressed=true]').getBoundingClientRect(); if (r.left < 16 || r.right > innerWidth - 16) cs.scrollLeft += r.left - (innerWidth - r.width) / 2; }
  if (view === 'suivi') { champs.forEach(([i, v]) => { if (v) $('#' + i).value = v; }); ouvert.forEach(i => { if ($('#' + i)) $('#' + i).open = true; }); }
  if (foc) $(foc)?.focus({ preventScroll: true });
  const c = queue()[0]; const nav = $('nav.bar'); nav.style.cssText = view === 'jouer' && c ? tint(c.cat) : '';
  if (data) { const n = pool('all').filter(c => left(c.end) === 0).length; try { n ? navigator.setAppBadge?.(n)?.catch(() => {}) : navigator.clearAppBadge?.()?.catch(() => {}); } catch {} }
};

let tt, tapP = 0;
function toast(t, act) { const e = $('#toast'); e.textContent = ''; const s = document.createElement('span'); s.textContent = t; e.append(s); if (act) { const b = document.createElement('button'); b.textContent = act[0]; b.onclick = () => { e.hidden = true; act[1](); }; e.append(b); } e.hidden = false; clearTimeout(tt); tt = setTimeout(() => { e.hidden = true; }, 5000); }
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const leave = (cls, then) => { if (busy) return; busy = true; const k = $('.tk'); if (k && !calm) k.classList.add(cls); setTimeout(() => { busy = false; then(); $('.tk')?.classList.add('in'); }, calm ? 0 : cls === 'out' ? 290 : 250); };
const copy = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };

const prep = c => { const m = okPost(c.x?.post) && c.x.texte; if (m) copy(m.trim()).then(ok => toast(ok ? 'Commentaire copié. Colle-le sous le post.' : 'Copie refusée. Écris : ' + m.trim())); };
const mark = c => { S.played[c.id] = { lot: c.lot, org: c.org, cat: c.cat, end: c.end, url: c.url, status: 'play', at: Date.now() }; return save(); };
const play = c => leave('out', () => {
  const old = opened === c.id ? avant : S.played[c.id];
  const ok = mark(c); opened = want = ''; render(); scrollTo(0, 0);
  if (ok) toast('Ticket joué. Bonne chance !', ['Annuler', () => { if (old) S.played[c.id] = old; else delete S.played[c.id]; want = c.id; save(); render(); }]);
});
// Enregistré dès l'ouverture dans X : rien n'est perdu si le téléphone ferme l'appli.
const ouvre = c => { if (opened !== c.id) { avant = S.played[c.id] ?? null; mark(c); } opened = want = c.id; prep(c); };
const annul = c => { if (avant) S.played[c.id] = avant; else delete S.played[c.id]; save(); skip(c); };
const skip = c => leave('skip', () => { skipped.delete(c.id); if (pool().every(x => x.id === c.id || skipped.has(x.id))) skipped.clear(); skipped.add(c.id); opened = want = ''; render(); scrollTo(0, 0); });

const aller = v => {
  if (v === 'jouer' && view !== v && history.state?.v) return history.back();
  if (v !== view) history[history.state?.v ? 'replaceState' : 'pushState']({ v }, '');
  view = v; render(); scrollTo(0, 0);
};
addEventListener('popstate', e => { view = e.state?.v ?? 'jouer'; render(); scrollTo(0, 0); });
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if (d.v) return aller(d.v);
  if (d.cat) { S.cat = d.cat; want = opened = ''; save(); render(); return; }
  if (d.off) { S[d.off] = false; want = opened = ''; save(); render(); return; }
  if (d.open) { want = d.open; opened = ''; return aller('jouer'); }
  if (d.seg) { seg = d.seg; render(); return; }
  if (d.f || d.ok) { S.follow[(d.f ?? d.ok).toLowerCase()] = 1; save(); d.f ? setTimeout(render, 900) : render(); return; }
  if (d.un) { delete S.follow[d.un.toLowerCase()]; save(); render(); return; }
  if (d.p) { if (Date.now() - tapP < 500) return; tapP = Date.now(); const id = t.closest('.pl').dataset.id, p = S.played[id]; if (d.p === 'del') { delete S.played[id]; save(); render(); toast('Participation retirée.', ['Annuler', () => { S.played[id] = p; save(); render(); }]); } else { p.status = d.p; save(); render(); toast(d.p === 'won' ? 'Bravo ! Rangé dans tes gains.' : 'Mis à jour.'); } return; }
  const c = data?.liste.find(x => x.id === t.closest('.tk')?.dataset.id);
  if (d.a === 'next' && c) { if (opened !== c.id) return; const nx = queue()[1]; if (!nx) return play(c); ouvre(nx); setTimeout(() => { render(); scrollTo(0, 0); }, 900); return; }
  if (d.a === 'go' && c) { ouvre(c); setTimeout(render, 900); return; }
  if (d.a === 'done' && c) return play(c);
  if (d.a === 'skip' && c) return skip(c);
  if (d.a === 'annul' && c && opened === c.id && !busy) return annul(c);
  if (d.a === 'reload') return load();
  if (d.a === 'tous' || d.a === 'okall') {
    const l = (d.a === 'tous' ? comptes() : (c?.x?.suivre ?? []).filter(okUser)).filter(u => !follows(u)).map(u => u.toLowerCase());
    l.forEach(u => { S.follow[u] = 1; }); save(); render();
    return toast(l.length > 1 ? l.length + ' comptes cochés.' : 'Compte coché.', ['Annuler', () => { l.forEach(u => delete S.follow[u]); save(); render(); }]);
  }
  if (d.a === 'exp') return toast(await copy(JSON.stringify({ played: S.played, follow: S.follow })) ? 'Sauvegarde copiée. Garde-la dans une note.' : 'Copie refusée par le téléphone.');
  if (d.a === 'imp') { try { const s = JSON.parse($('#im').value); if (!s.played || typeof s.played !== 'object') throw 0; const n = {}; for (const [k, p] of Object.entries(s.played)) if (p && typeof p === 'object') n[k] = { cat: KEYS.includes(p.cat) ? p.cat : '', lot: String(p.lot ?? ''), org: String(p.org ?? ''), end: /^\d{4}-\d\d-\d\d$/.test(p.end) ? p.end : '', url: okUrl(p.url), status: ['play', 'won', 'lost'].includes(p.status) ? p.status : 'play', at: +p.at || Date.now() }; S.played = { ...n, ...S.played }; S.follow = { ...S.follow, ...(s.follow ?? {}) }; $('#im').value = ''; save(); render(); toast('Sauvegarde restaurée.'); } catch { toast("Ce texte n'est pas une sauvegarde de l'appli."); } return; }
  if (d.a === 'add') {
    const m = /(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)/i.exec($('#al').value); if (!m) return toast('Ce lien ne mène pas à un post X. Il doit contenir /status/.');
    const known = data?.liste.find(x => x.x?.post === m[2]), id = known?.id ?? 't' + m[2]; if (S.played[id]) return toast('Tu as déjà joué ce concours.');
    S.played[id] = { lot: $('#ap').value.trim() || known?.lot || '', org: known?.org ?? '@' + m[1], end: $('#ad').value || known?.end || '', url: `https://x.com/${m[1]}/status/${m[2]}`, status: 'play', at: Date.now() }; seg = 'play'; $('#al').value = $('#ap').value = $('#ad').value = ''; save(); render(); toast('Ajouté à tes participations.');
  }
});
document.addEventListener('input', e => { const w = e.target.dataset?.sw; if (w) { if (e.target.checked) S.follow[w.toLowerCase()] = 1; else delete S.follow[w.toLowerCase()]; save(); const l = comptes(); $('.nb').textContent = `${l.filter(follows).length} sur ${l.length}`; return; } if (e.target.id === 'q') { q = e.target.value; $('#rows').innerHTML = rows(); } if (e.target.id === 'noami') { S.noami = e.target.checked; want = opened = ''; save(); render(); } });

// Glisser le ticket vers la gauche : passer.
let g = null;
document.addEventListener('touchstart', e => { const k = e.target.closest('.tk'); g = k && !busy ? { k, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0 } : null; }, { passive: true });
document.addEventListener('touchmove', e => { if (!g) return; const dx = e.touches[0].clientX - g.x, dy = e.touches[0].clientY - g.y; if (!g.on && Math.abs(dy) > Math.abs(dx)) { if (Math.abs(dy) > 10) g = null; return; } if (Math.abs(dx) > 12) g.on = true; if (g.on) { g.dx = Math.min(0, dx); g.k.style.transform = `translateX(${g.dx}px) rotate(${g.dx / 45}deg)`; } }, { passive: true });
const drop = () => { if (!g) return; const { k, dx } = g; g = null; k.style.transform = ''; if (dx < -90) { const c = data.liste.find(x => x.id === k.dataset.id); if (c) opened === c.id ? play(c) : skip(c); } };
document.addEventListener('touchend', drop); document.addEventListener('touchcancel', () => { if (g) g.k.style.transform = ''; g = null; });

async function load() {
  err = '';
  try { const r = await fetch('concours.json', { cache: 'no-cache' }); if (!r.ok) throw 0; const d = await r.json(); if (!Array.isArray(d.liste)) throw 0; d.liste = d.liste.filter(c => c && c.id && c.lot && /^\d{4}-\d\d-\d\d$/.test(c.end)).map(c => ({ ...c, x: { ...c.x, texte: typeof c.x?.texte === 'string' ? c.x.texte : '', suivre: [].concat(c.x?.suivre ?? []).filter(u => typeof u === 'string') } })); d.maj = /^\d{4}-\d\d-\d\d$/.test(d.maj) ? d.maj : today(); data = d; }
  catch { if (!data) err = 'Vérifie ta connexion, puis réessaie.'; }
  render();
}
let day = today(), at = Date.now();
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (day !== today() || Date.now() - at > 36e5) { day = today(); at = Date.now(); skipped.clear(); load(); } });

// Changement de jour avec l'appli ouverte : on rafraîchit les dates.
setInterval(() => { if (!document.hidden && day !== today() && document.activeElement?.tagName !== 'INPUT') { day = today(); at = Date.now(); load(); } }, 6e4);

const u = new URLSearchParams(location.search), shared = [u.get('url'), u.get('text'), u.get('title')].filter(Boolean).join(' ');
if (KEYS.includes(u.get('theme'))) S.cat = u.get('theme');
if (location.search) history.replaceState(null, '', location.pathname);
if (shared) view = 'suivi'; else if (history.state?.v) view = history.state.v;
load().then(() => { if (!shared || view !== 'suivi') return; const m = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/\w+\/status\/\d+/i.exec(shared); $('#add').open = true; $('#al').value = m ? m[0] : ''; $('#add').scrollIntoView(); toast(m ? 'Lien reçu. Ajoute le lot, puis valide.' : "Ce partage ne contient pas de lien vers un post X."); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
