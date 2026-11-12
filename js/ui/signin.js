/* Repaso — sign-in.
   With cloud accounts configured: email + password, progress follows the person to any
   device. Always available: "this device only" profiles (a name and an optional 4-digit
   PIN) that live in this browser and are never sent anywhere. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui;
  const HUES = ['sun', 'coral', 'sky', 'mint', 'lilac', 'rose'];

  RP.avatar = function (p, size) {
    return h('span.avatar.hue-' + HUES[(p.hue || 0) % 6] + (size === 'lg' ? '.avatar--lg' : ''), { 'aria-hidden': 'true' }, (p.name || '?').trim().charAt(0).toUpperCase());
  };

  RP.signin = function (root) {
    const S = RP.store, cloudOn = RP.cloud.configured();
    const enter = function () { RP.applyTheme(); if (/^#\/(play|results|arcade|map)/.test(location.hash)) location.hash = '#/learn'; RP.render(); };
    const wrap = h('div.signin');
    const card = h('div.signin__card');
    wrap.appendChild(card);
    root.appendChild(wrap);
    const brand = () => h('div.signin__brand', h('span.brand__mark', 'ñ'), h('span', 'Repaso'));
    const pinField = label => h('input.field.field--pin', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '4', autocomplete: 'off', 'aria-label': label, placeholder: '••••' });

    /* ---------- account: sign in / create ---------- */
    function account(mode, note) {
      U.clear(card);
      const up = mode === 'up';
      const email = h('input.field', { type: 'email', autocomplete: 'username', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Email', placeholder: 'you@example.com' });
      const pw = h('input.field', { type: 'password', autocomplete: up ? 'new-password' : 'current-password', 'aria-label': 'Password', placeholder: up ? 'At least 8 characters' : 'Password' });
      const pw2 = up ? h('input.field', { type: 'password', autocomplete: 'new-password', 'aria-label': 'Repeat the password', placeholder: 'Repeat the password' }) : null;
      const msg = h('p.signin__err', { role: 'alert', hidden: !note }, note || '');
      const say = function (text, good) { msg.textContent = text; msg.hidden = false; msg.classList.toggle('is-good', !!good); };
      const btn = h('button.btn.btn--primary.btn--block', { type: 'submit' }, h('span', up ? 'Create account' : 'Sign in'));
      if (note) msg.classList.add('is-good');
      const submit = async function (e) {
        e.preventDefault();
        const em = email.value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return say('Type a full email address, like name@school.edu.'), email.focus();
        if (!pw.value) return say('Type your password.'), pw.focus();
        if (up) {
          if (pw.value.length < 8) return say('Use at least 8 characters for the password.'), pw.focus();
          if (pw.value !== pw2.value) return say('The two passwords are not the same.'), pw2.focus();
        }
        btn.disabled = true; btn.lastChild.textContent = up ? 'Creating…' : 'Signing in…'; msg.hidden = true;
        try {
          if (up) {
            const r = await RP.cloud.signUp(em, pw.value);
            if (r.needsConfirm) return account('in', 'Almost done. We emailed ' + em + ' a confirmation link. Open it, then sign in here.');
          } else await RP.cloud.signIn(em, pw.value);
          btn.lastChild.textContent = 'Loading your progress…';
          const online = await RP.cloud.enter();
          if (!online) UI.toast('You are offline: showing what is saved on this device.', { icon: 'info', ms: 4200 });
          enter();
        } catch (err) {
          say(err.message);
          btn.disabled = false; btn.lastChild.textContent = up ? 'Create account' : 'Sign in';
        }
      };
      const tabs = h('div.seg', { role: 'group', 'aria-label': 'Sign in or create an account' }, [['in', 'Sign in'], ['up', 'Create account']].map(function (o) {
        return h('button.seg__btn' + (mode === o[0] ? '.is-on' : ''), { type: 'button', 'aria-pressed': mode === o[0] ? 'true' : 'false', onclick: () => account(o[0]) }, o[1]);
      }));
      card.appendChild(brand());
      card.appendChild(h('h1', up ? 'Create your account' : 'Welcome back'));
      card.appendChild(h('p.muted', up ? 'Your progress is saved to your account, so you can pick up on any phone or computer.' : 'Sign in to load your progress on this device.'));
      card.appendChild(tabs);
      card.appendChild(h('form.signin__form', { onsubmit: submit, novalidate: true },
        h('label.signin__label', h('span', 'Email'), email), h('label.signin__label', h('span', 'Password'), pw),
        up ? h('label.signin__label', h('span', 'Repeat the password'), pw2) : null, msg, btn));
      card.appendChild(h('div.signin__links', h('button.textlink', { type: 'button', onclick: () => local() }, 'Use a profile on this device only')));
      card.appendChild(h('p.muted.small', 'Your email and progress are stored with the site\'s hosting provider so they can follow you between devices. Passwords are never visible to the site owner.'));
      setTimeout(() => email.focus(), 50);
    }

    /* ---------- this device only ---------- */
    function local() {
      U.clear(card);
      const list = S.profiles.list.filter(p => !p.cloud).sort((a, b) => (b.last || b.created) - (a.last || a.created));
      card.appendChild(brand());
      card.appendChild(h('h1', list.length ? 'Who is studying?' : cloudOn ? 'This device only' : 'Welcome'));
      card.appendChild(h('p.muted', list.length ? 'Pick your profile, or add a new one.'
        : cloudOn ? 'A profile here stays in this browser. It will not follow you to another device.'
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
      card.appendChild(h('form.signin__form', { onsubmit: create, novalidate: true },
        list.length ? h('h2', 'New profile') : null,
        h('label.signin__label', h('span', 'Name'), name),
        h('label.signin__label', h('span', 'PIN ', h('span.muted', '(optional, 4 digits)')), pin),
        err,
        h('button.btn.btn--primary.btn--block', { type: 'submit' }, h('span', list.length ? 'Add profile' : 'Start studying'))));
      if (cloudOn) card.appendChild(h('div.signin__links', h('button.textlink', { type: 'button', onclick: () => account('in') }, UI.icon('left', 16), 'Sign in with an account instead')));
      card.appendChild(h('p.muted.small', 'This profile is saved in this browser on this device only. Nothing is sent anywhere. A PIN only keeps other people on a shared computer out of your profile.'));
      if (!list.length && !cloudOn) setTimeout(() => name.focus(), 50);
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
          .then(function (yes) { if (yes) { S.deleteProfile(p.id); local(); } });
      };
      card.appendChild(h('div.signin__who', RP.avatar(p, 'lg'), h('h1', p.name)));
      card.appendChild(h('form.signin__form', { onsubmit: go, novalidate: true },
        h('label.signin__label', h('span', 'Enter your PIN'), pin), err,
        h('button.btn.btn--primary.btn--block', { type: 'submit' }, h('span', 'Unlock'))));
      card.appendChild(h('div.signin__links', h('button.textlink', { type: 'button', onclick: local }, UI.icon('left', 16), 'Back'),
        h('button.textlink', { type: 'button', onclick: forget }, 'Forgot PIN')));
      setTimeout(() => pin.focus(), 50);
    }

    if (cloudOn) account('in'); else local();
    return null;
  };
})(window.RP);
