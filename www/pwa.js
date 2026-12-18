/* Zoward app shell behaviour: installs the service worker, tells the visitor
   when they are offline, and offers the new version once one is cached.

   Every message here is written on the page rather than through alert(), so it
   works the same in a browser tab and in the installed app, where dialogs are
   jarring and sometimes refused outright. */
(function () {
  'use strict';

  if (location.protocol === 'file:') { return; }   // a worker needs http(s)

  // ---------------------------------------------------------------- toast --
  var bar = null;

  function dismiss() {
    if (bar) { bar.classList.remove('is-open'); }
  }

  function toast(message, actionLabel, onAction) {
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'pwa-bar';
      bar.setAttribute('role', 'status');
      document.body.appendChild(bar);
    }
    bar.innerHTML = '';

    var text = document.createElement('span');
    text.className = 'pwa-bar-text';
    text.textContent = message;
    bar.appendChild(text);

    if (actionLabel) {
      var go = document.createElement('button');
      go.type = 'button';
      go.className = 'pwa-bar-action';
      go.textContent = actionLabel;
      go.addEventListener('click', function () { dismiss(); onAction(); });
      bar.appendChild(go);
    }

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'pwa-bar-close';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '\u00d7';
    close.addEventListener('click', dismiss);
    bar.appendChild(close);

    bar.classList.add('is-open');
    return bar;
  }

  // -------------------------------------------------------------- offline --
  // Shown only once the visitor loses the connection, never on a first load
  // that is simply slow: saying "offline" to someone who is online reads as a
  // broken site.
  function connectionWatch() {
    // Opening the installed app with no connection fires no 'offline' event,
    // because the connection was already gone. Without this the visitor sees a
    // page that works but cannot tell whether what it shows is current.
    if (navigator.onLine === false) {
      toast('You are offline. Showing the version saved on this device.');
    }
    window.addEventListener('offline', function () {
      toast('You are offline. Pages you have already opened still work.');
    });
    window.addEventListener('online', function () {
      if (bar && bar.classList.contains('is-open')) { dismiss(); }
    });
  }

  // --------------------------------------------------------------- update --
  function watchForUpdate(reg) {
    function offer(worker) {
      toast('A newer version of Zoward is ready.', 'Refresh', function () {
        worker.postMessage('zoward-skip-waiting');
      });
    }
    // Already waiting when this page loaded.
    if (reg.waiting && navigator.serviceWorker.controller) { offer(reg.waiting); }

    reg.addEventListener('updatefound', function () {
      var incoming = reg.installing;
      if (!incoming) { return; }
      incoming.addEventListener('statechange', function () {
        // A first install has no controller, so there is nothing to refresh
        // into and nothing worth interrupting the visitor for.
        if (incoming.state === 'installed' && navigator.serviceWorker.controller) {
          offer(incoming);
        }
      });
    });
  }

  // -------------------------------------------------------------- install --
  // Chrome and Edge on Android fire this; iOS Safari never does, where adding
  // to the Home Screen is a share-sheet action the page cannot trigger.
  function installPrompt() {
    var deferred = null;

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      if (sessionStorage.getItem('zoward_install_dismissed')) { return; }
      toast('Install Zoward on this device.', 'Install', function () {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; });
      });
      if (bar) {
        bar.querySelector('.pwa-bar-close').addEventListener('click', function () {
          try { sessionStorage.setItem('zoward_install_dismissed', '1'); } catch (err) {}
        });
      }
    });

    window.addEventListener('appinstalled', function () { deferred = null; dismiss(); });
  }

  // ----------------------------------------------------------------- boot --
  if (!('serviceWorker' in navigator)) { connectionWatch(); return; }

  var refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (refreshing) { return; }
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      watchForUpdate(reg);
    })['catch'](function () {
      /* no offline support here; the site still works online */
    });
    connectionWatch();
    installPrompt();
  });
})();
