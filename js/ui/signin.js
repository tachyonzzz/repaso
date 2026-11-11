/* Repaso — sign-in. Profiles are local to this browser: a name and an optional 4-digit PIN.
   There are no accounts, emails or passwords, and nothing leaves the device. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui;
  const HUES = ['sun', 'coral', 'sky', 'mint', 'lilac', 'rose'];

  RP.avatar = function (p, size) {
    return h('span.avatar.hue-' + HUES[(p.hue || 0) % 6] + (size === 'lg' ? '.avatar--lg' : ''), { 'aria-hidden': 'true' }, (p.name || '?').trim().charAt(0).toUpperCase());
  };

  RP.signin = function (root) {
    const S = RP.store;
    const enter = function () { RP.applyTheme(); if (/^#\/(play|results|arcade|map)/.test(location.hash)) location.hash = '#/learn'; RP.render(); };
    const wrap = h('div.signin');
    const card = h('div.signin__card');
    wrap.appendChild(card);
    root.appendChild(wrap);

    function pinField(label) {
      return h('input.field.field--pin', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '4', autocomplete: 'off', 'aria-label': label, placeholder: '••••' });
    }

    function chooser() {
      U.clear(card);
      const list = S.profiles.list.slice().sort((a, b) => (b.last || b.created) - (a.last || a.created));
      card.appendChild(h('div.signin__brand', h('span.brand__mark', 'ñ'), h('span', 'Repaso')));
      card.appendChild(h('h1', list.length ? 'Who is studying?' : 'Welcome'));
      card.appendChild(h('p.muted', list.length ? 'Pick your profile, or add a new one.'
        : 'A Spanish study tool for Capítulos 1 to 6: lessons, review, timed challenges and a final. Add your name to start.'));
      if (list.length) {
        card.appendChild(h('ul.profiles', list.map(p => h('li', h('button.profile', { type: 'button', onclick: () => open(p) },
          RP.avatar(p), h('span.profile__text', h('b', p.name), h('span.muted', 'Level ' + (p.level || 1) + ' · ' + U.fmt(Math.max(0, p.xp || 0)) + ' XP')),
          p.pin ? UI.icon('lock', 18) : UI.icon('chevron', 18))))));
      }
      const name = h('input.field', { type: 'text', maxlength: '24', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'Your name', placeholder: 'Your first name' });
      const pin = pinField('Optional 4-digit PIN');
      const err = h('p.signin__err', { role: 'alert', hidden: true });
      const fail = function (text, el) { err.textContent = text; err.hidden = false; if (el) el.focus(); };
      const create = function (e) {
        if (e) e.preventDefault();
        const n = name.value.trim();
        if (n.length < 2) return fail('Type a name with at least 2 letters.', name);
        if (S.nameTaken(n)) return fail('There is already a profile called ' + n + ' on this device. Pick it from the list or use a different name.', name);
        if (pin.value && !/^\d{4}$/.test(pin.value)) return fail('A PIN is exactly 4 digits. Leave it empty for no PIN.', pin);
        S.createProfile(n, pin.value);
        enter();
      };
      const form = h('form.signin__form', { onsubmit: create, novalidate: true },
        list.length ? h('h2', 'New profile') : null,
        h('label.signin__label', h('span', 'Name'), name),
        h('label.signin__label', h('span', 'PIN ', h('span.muted', '(optional, 4 digits)')), pin),
        err,
        h('button.btn.btn--primary.btn--block', { type: 'submit' }, h('span', list.length ? 'Add profile' : 'Start studying')));
      card.appendChild(form);
      card.appendChild(h('p.muted.small', 'Profiles and progress are saved in this browser on this device. There is no account, email or password, and nothing is sent anywhere. A PIN only keeps other people on a shared computer out of your profile.'));
      if (!list.length) setTimeout(() => name.focus(), 50);
    }

    function open(p) {
      if (!p.pin) { S.signIn(p.id, ''); return enter(); }
      U.clear(card);
      const pin = pinField('PIN for ' + p.name);
      const err = h('p.signin__err', { role: 'alert', hidden: true });
      const go = function (e) {
        if (e) e.preventDefault();
        if (S.signIn(p.id, pin.value)) return enter();
        err.textContent = 'That PIN does not match. Try again.'; err.hidden = false;
        pin.value = ''; pin.focus();
      };
      const forget = function () {
        UI.confirm('Delete ' + p.name + '?', 'A forgotten PIN cannot be recovered, because nothing is stored outside this browser. Deleting the profile erases its progress on this device for good.', 'Delete profile', 'bad')
          .then(function (yes) { if (yes) { S.deleteProfile(p.id); chooser(); } });
      };
      card.appendChild(h('div.signin__who', RP.avatar(p, 'lg'), h('h1', p.name)));
      card.appendChild(h('form.signin__form', { onsubmit: go, novalidate: true },
        h('label.signin__label', h('span', 'Enter your PIN'), pin), err,
        h('button.btn.btn--primary.btn--block', { type: 'submit' }, h('span', 'Unlock'))));
      card.appendChild(h('div.signin__links', h('button.textlink', { type: 'button', onclick: chooser }, UI.icon('left', 16), 'Back'),
        h('button.textlink', { type: 'button', onclick: forget }, 'Forgot PIN')));
      setTimeout(() => pin.focus(), 50);
    }

    chooser();
    return null;
  };
})(window.RP);
