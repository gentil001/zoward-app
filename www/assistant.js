// Zoward assistant widget.
//
// Two layers, in this order:
//   1. the knowledge base in assistant-data.js answers what it recognises
//   2. anything it does not recognise goes to a Supabase Edge Function, IF one is
//      configured, which calls a model server-side
//
// Layer 2 is off until site-config.js has a Supabase URL and the assistant
// function is deployed. There is no model key in this file and there must never
// be one: everything here ships to the browser and is readable by anyone.
//
// If layer 2 is unavailable the assistant says it does not know and offers the
// team's email, which is the honest outcome for a credibility platform.

(function () {
  'use strict';

  if (typeof ZOWARD_ASSISTANT_TOPICS === 'undefined') { return; }

  var lang = (document.documentElement.lang === 'fr') ? 'fr' : 'en';
  var t = ZOWARD_ASSISTANT_STRINGS[lang];
  var open = false;
  var busy = false;
  var history = [];          // [{role, text}] kept only for this page view
  var askedForLead = false;

  // ---------- matching ----------

  // Cheap stemming so "applying" matches "apply" and plurals match singulars.
  // Accents are folded so "critères" and "criteres" both match, whichever way
  // the visitor types it and whichever keyboard they are on.
  var ACCENTS = {'à':'a','â':'a','ä':'a','ç':'c','è':'e','é':'e','ê':'e','ë':'e',
                 'î':'i','ï':'i','ô':'o','ö':'o','ù':'u','û':'u','ü':'u','ÿ':'y'};
  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[’']/g, '')
      .replace(/[à-ÿ]/g, function (c) { return ACCENTS[c] || c; })
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function stem(w) {
    return w.replace(/(ing|ed|es|s)$/, '');
  }
  // Words too generic to identify a topic. Without this, "who" alone pulled
  // "who won last year" onto the what-is topic, and "need" pulled "what evidence
  // do you need" onto the gap topic. Phrase triggers are matched against the raw
  // question, so dropping these never weakens a multi-word trigger.
  var STOP = {'the':1,'a':1,'an':1,'is':1,'are':1,'do':1,'does':1,'did':1,'i':1,'to':1,'of':1,
              'for':1,'what':1,'how':1,'can':1,'could':1,'would':1,'should':1,'will':1,'you':1,
              'your':1,'me':1,'my':1,'and':1,'in':1,'on':1,'it':1,'at':1,'by':1,'or':1,'but':1,
              'who':1,'need':1,'tell':1,'about':1,'this':1,'that':1,'there':1,'have':1,'has':1,
              'get':1,'want':1,'know':1,'with':1,'from':1,'be':1,'was':1,'were':1,'we':1,'us':1,
              'they':1,'hello':1,'hi':1,'please':1,'any':1,'some':1,
              'le':1,'la':1,'les':1,'un':1,'une':1,'de':1,'des':1,'du':1,'est':1,'sont':1,'je':1,
              'vous':1,'nous':1,'que':1,'qui':1,'quoi':1,'comment':1,'pour':1,'et':1,'dans':1,
              'sur':1,'avec':1,'votre':1,'mon':1,'ma':1,'bonjour':1,'quel':1,'quelle':1,'quels':1};

  function score(query, topic) {
    var q = norm(query);
    var qWords = q.split(' ').filter(function (w) { return w.length > 1 && !STOP[w]; }).map(stem);
    if (!qWords.length) { return 0; }
    var best = 0;
    // Both languages, always — not just the page's current one. Visitors switch
    // the site to French and still type in English, and the reverse.
    topic.triggers.concat(topic.triggersFr || []).forEach(function (trig) {
      var tn = norm(trig);
      // a whole trigger phrase appearing in the question is the strongest signal
      if (tn.indexOf(' ') > -1 && q.indexOf(tn) > -1) {
        best = Math.max(best, 10 + tn.length / 20);
        return;
      }
      var tWords = tn.split(' ').filter(function (w) { return w.length > 1 && !STOP[w]; }).map(stem);
      if (!tWords.length) { return; }
      var hits = 0;
      tWords.forEach(function (tw) {
        if (qWords.some(function (qw) {
          return qw === tw || (tw.length > 3 && qw.indexOf(tw) === 0) || (qw.length > 3 && tw.indexOf(qw) === 0);
        })) { hits++; }
      });
      if (hits) { best = Math.max(best, hits / tWords.length * 3 + hits); }
    });
    return best;
  }

  function findTopic(query) {
    var ranked = ZOWARD_ASSISTANT_TOPICS
      .map(function (tp) { return { tp: tp, s: score(query, tp) }; })
      .sort(function (a, b) { return b.s - a.s; });
    return (ranked[0] && ranked[0].s >= 2.2) ? ranked[0].tp : null;
  }

  // ---------- markup ----------

  var root = document.createElement('div');
  root.className = 'zw-assist';
  root.innerHTML =
    '<button class="zw-assist-launch" type="button" aria-label="' + esc(t.open) + '" aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 3C6.98 3 3 6.58 3 11c0 2.34 1.13 4.43 2.92 5.86L5 21l4.3-1.9c.86.2 1.76.3 2.7.3 5.02 0 9-3.58 9-8s-3.98-8-9-8Z"/>' +
      '</svg>' +
    '</button>' +
    '<section class="zw-assist-panel" role="dialog" aria-modal="false" aria-label="' + esc(t.title) + '" hidden>' +
      '<header class="zw-assist-head">' +
        '<div><p class="zw-assist-title">' + esc(t.title) + '</p>' +
        '<p class="zw-assist-sub">' + esc(t.subtitle) + '</p></div>' +
        '<button class="zw-assist-x" type="button" aria-label="' + esc(t.close) + '">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"/></svg>' +
        '</button>' +
      '</header>' +
      '<div class="zw-assist-log" role="log" aria-live="polite" aria-atomic="false"></div>' +
      '<form class="zw-assist-form">' +
        '<label class="zw-assist-sronly" for="zw-assist-input">' + esc(t.placeholder) + '</label>' +
        '<input id="zw-assist-input" type="text" autocomplete="off" placeholder="' + esc(t.placeholder) + '">' +
        '<button type="submit" aria-label="' + esc(t.send) + '">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg>' +
        '</button>' +
      '</form>' +
      '<p class="zw-assist-note">' + esc(t.disclaimer) + '</p>' +
    '</section>';
  document.body.appendChild(root);

  var launch = root.querySelector('.zw-assist-launch');
  var panel  = root.querySelector('.zw-assist-panel');
  var log    = root.querySelector('.zw-assist-log');
  var form   = root.querySelector('.zw-assist-form');
  var input  = root.querySelector('#zw-assist-input');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ---------- rendering ----------

  function bubble(role, html) {
    var row = document.createElement('div');
    row.className = 'zw-msg zw-msg--' + role;
    row.innerHTML = '<div class="zw-bubble">' + html + '</div>';
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }

  function answerHtml(topic) {
    var html = '<p>' + esc(topic[lang]) + '</p>';
    if (topic.links && topic.links.length) {
      html += '<p class="zw-links">' + topic.links.map(function (l) {
        return '<a href="' + esc(l.href) + '">' + esc(l[lang]) + '</a>';
      }).join('') + '</p>';
    }
    if (topic.contact) {
      html += '<p class="zw-links"><a href="mailto:' + esc(ZOWARD_ASSISTANT_CONTACT) + '">' +
              esc(t.emailUs) + '</a></p>';
    }
    return html;
  }

  function showSuggestions() {
    var wrap = document.createElement('div');
    wrap.className = 'zw-suggest';
    ZOWARD_ASSISTANT_SUGGESTIONS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'zw-chip';
      b.textContent = s[lang];
      b.addEventListener('click', function () {
        wrap.remove();
        ask(s[lang]);
      });
      wrap.appendChild(b);
    });
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;
  }

  // ---------- lead capture ----------

  function showLeadForm() {
    if (askedForLead) { return; }
    askedForLead = true;
    var box = document.createElement('div');
    box.className = 'zw-lead';
    box.innerHTML =
      '<p>' + esc(t.leadIntro) + '</p>' +
      '<label class="zw-assist-sronly" for="zw-lead-name">' + esc(t.leadName) + '</label>' +
      '<input id="zw-lead-name" type="text" placeholder="' + esc(t.leadName) + '" autocomplete="name">' +
      '<label class="zw-assist-sronly" for="zw-lead-email">' + esc(t.leadEmail) + '</label>' +
      '<input id="zw-lead-email" type="email" placeholder="' + esc(t.leadEmail) + '" autocomplete="email">' +
      '<p class="zw-lead-err" hidden></p>' +
      '<button type="button" class="zw-lead-send">' + esc(t.leadSend) + '</button>';
    log.appendChild(box);
    log.scrollTop = log.scrollHeight;

    box.querySelector('.zw-lead-send').addEventListener('click', function () {
      var name = box.querySelector('#zw-lead-name').value.trim();
      var email = box.querySelector('#zw-lead-email').value.trim();
      var err = box.querySelector('.zw-lead-err');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
        err.textContent = t.leadBadEmail;
        err.hidden = false;
        box.querySelector('#zw-lead-email').focus();
        return;
      }
      err.hidden = true;
      zowardSaveLead({
        id: Date.now(),
        name: name,
        email: email,
        page: location.pathname.split('/').pop() || 'index.html',
        lang: lang,
        at: new Date().toISOString(),
        // the last thing they asked is the useful part for whoever follows up
        question: (history.filter(function (h) { return h.role === 'user'; }).pop() || {}).text || ''
      });
      box.remove();
      bubble('bot', '<p>' + esc(t.leadDone) + '</p>');
    });
  }

  // ---------- the model layer, when it exists ----------

  function remoteConfigured() {
    return typeof zowardApiAssistantAsk === 'function' && zowardApiAssistantAsk.available();
  }

  function ask(text) {
    if (busy) { return; }
    var q = (text || '').trim();
    if (!q) { return; }
    history.push({ role: 'user', text: q });
    bubble('user', '<p>' + esc(q) + '</p>');
    input.value = '';

    var topic = findTopic(q);
    if (typeof zowardTrackAsk === 'function') { zowardTrackAsk(q, !!topic); }
    if (topic) {
      history.push({ role: 'bot', text: topic[lang] });
      bubble('bot', answerHtml(topic));
      if (topic.offerLead) { showLeadForm(); }
      return;
    }

    if (!remoteConfigured()) {
      history.push({ role: 'bot', text: t.unknown });
      bubble('bot', '<p>' + esc(t.unknown) + '</p>' +
        '<p class="zw-links"><a href="mailto:' + esc(ZOWARD_ASSISTANT_CONTACT) + '">' +
        esc(t.emailUs) + '</a></p>');
      showLeadForm();
      return;
    }

    busy = true;
    var pending = bubble('bot', '<p class="zw-thinking">' + esc(t.thinking) + '</p>');
    zowardApiAssistantAsk(q, history.slice(-8), lang).then(function (reply) {
      pending.remove();
      busy = false;
      if (reply) {
        history.push({ role: 'bot', text: reply });
        bubble('bot', '<p>' + esc(reply) + '</p>');
      } else {
        bubble('bot', '<p>' + esc(t.unknown) + '</p>');
        showLeadForm();
      }
    }).catch(function () {
      pending.remove();
      busy = false;
      bubble('bot', '<p>' + esc(t.unknown) + '</p>' +
        '<p class="zw-links"><a href="mailto:' + esc(ZOWARD_ASSISTANT_CONTACT) + '">' +
        esc(t.emailUs) + '</a></p>');
      showLeadForm();
    });
  }

  // ---------- open / close ----------

  function setOpen(next) {
    open = next;
    panel.hidden = !open;
    launch.setAttribute('aria-expanded', open ? 'true' : 'false');
    root.classList.toggle('is-open', open);
    if (open) {
      if (!log.childElementCount) {
        bubble('bot', '<p>' + esc(t.greeting) + '</p>');
        showSuggestions();
      }
      input.focus();
    } else {
      launch.focus();
    }
  }

  launch.addEventListener('click', function () { setOpen(!open); });
  root.querySelector('.zw-assist-x').addEventListener('click', function () { setOpen(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open) { setOpen(false); }
  });

  // The language switcher re-renders the page; rebuild the labels to match.
  document.addEventListener('zoward:lang', function () {
    var next = (document.documentElement.lang === 'fr') ? 'fr' : 'en';
    if (next === lang) { return; }
    lang = next;
    t = ZOWARD_ASSISTANT_STRINGS[lang];
    root.querySelector('.zw-assist-title').textContent = t.title;
    root.querySelector('.zw-assist-sub').textContent = t.subtitle;
    root.querySelector('.zw-assist-note').textContent = t.disclaimer;
    input.placeholder = t.placeholder;
    launch.setAttribute('aria-label', t.open);
    log.innerHTML = '';
    askedForLead = false;
    if (open) { bubble('bot', '<p>' + esc(t.greeting) + '</p>'); showSuggestions(); }
  });
})();
