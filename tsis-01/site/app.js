(function (global) {
  'use strict';

  var SUPPORTED_LANGS = ['en', 'ru', 'kk'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'dk_portfolio_lang';

  function isSupportedLang(lang) {
    return typeof lang === 'string' && SUPPORTED_LANGS.indexOf(lang) !== -1;
  }

  function readQueryLang() {
    try {
      if (typeof global.URLSearchParams === 'function' && global.location && global.location.search) {
        var params = new global.URLSearchParams(global.location.search);
        var raw = params.get('lang');
        return raw ? raw.trim().toLowerCase() : null;
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  function safeReadStorage(key) {
    try {
      if (typeof global.localStorage !== 'undefined' && global.localStorage) {
        return global.localStorage.getItem(key);
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  function safeWriteStorage(key, value) {
    try {
      if (typeof global.localStorage !== 'undefined' && global.localStorage) {
        global.localStorage.setItem(key, value);
        return true;
      }
    } catch (err) {
      return false;
    }
    return false;
  }

  function getNestedValue(obj, dotPath) {
    if (!obj || typeof dotPath !== 'string') {
      return undefined;
    }
    var parts = dotPath.split('.');
    var current = obj;
    for (var i = 0; i < parts.length; i += 1) {
      if (current && Object.prototype.hasOwnProperty.call(current, parts[i])) {
        current = current[parts[i]];
      } else {
        return undefined;
      }
    }
    return current;
  }

  function getDict(lang) {
    var translations = global.PORTFOLIO_TRANSLATIONS || {};
    var targetLang = isSupportedLang(lang) ? lang : DEFAULT_LANG;
    return translations[targetLang] || translations[DEFAULT_LANG] || null;
  }

  function updateMetadata(dict) {
    if (dict.meta && typeof dict.meta.title === 'string') {
      document.title = dict.meta.title;
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta && typeof dict.meta.description === 'string') {
      metaDesc.setAttribute('content', dict.meta.description);
    }
  }

  function updateNodes(dict) {
    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i += 1) {
      var el = textNodes[i];
      var value = getNestedValue(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        el.textContent = value;
      }
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaNodes.length; j += 1) {
      var ariaEl = ariaNodes[j];
      var ariaValue = getNestedValue(dict, ariaEl.getAttribute('data-i18n-aria'));
      if (typeof ariaValue === 'string') {
        ariaEl.setAttribute('aria-label', ariaValue);
      }
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var k = 0; k < altNodes.length; k += 1) {
      var altEl = altNodes[k];
      var altValue = getNestedValue(dict, altEl.getAttribute('data-i18n-alt'));
      if (typeof altValue === 'string') {
        altEl.setAttribute('alt', altValue);
      }
    }
  }

  function applyTranslations(lang) {
    var targetLang = isSupportedLang(lang) ? lang : DEFAULT_LANG;
    var dict = getDict(targetLang);

    if (!dict) {
      return targetLang;
    }

    document.documentElement.setAttribute('lang', targetLang);
    updateMetadata(dict);
    updateNodes(dict);

    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    for (var i = 0; i < langButtons.length; i += 1) {
      var btn = langButtons[i];
      var isActive = btn.getAttribute('data-lang') === targetLang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    return targetLang;
  }

  function resolveInitialState() {
    var queryLang = readQueryLang();
    var hasInvalidQuery = queryLang !== null && !isSupportedLang(queryLang);

    if (queryLang && isSupportedLang(queryLang)) {
      safeWriteStorage(STORAGE_KEY, queryLang);
      return { lang: queryLang, noticeKey: null };
    }

    var saved = safeReadStorage(STORAGE_KEY);
    if (isSupportedLang(saved)) {
      return {
        lang: saved,
        noticeKey: hasInvalidQuery ? 'validation.unsupportedLanguage' : null
      };
    }

    var htmlLang = document.documentElement.getAttribute('lang');
    if (isSupportedLang(htmlLang)) {
      return {
        lang: htmlLang,
        noticeKey: hasInvalidQuery ? 'validation.unsupportedLanguage' : null
      };
    }

    return {
      lang: DEFAULT_LANG,
      noticeKey: hasInvalidQuery ? 'validation.unsupportedLanguage' : null
    };
  }

  function initPortfolio() {
    var initial = resolveInitialState();
    var currentLang = applyTranslations(initial.lang);

    var noticeEl = document.getElementById('runtime-notice');
    var noticeTextEl = document.getElementById('runtime-notice-text');
    var noticeCloseEl = document.getElementById('runtime-notice-close');
    var liveRegionEl = document.getElementById('lang-live-region');

    function showNotice(noticeKey) {
      if (!noticeEl || !noticeTextEl || !noticeKey) {
        return;
      }
      var dict = getDict(currentLang);
      var msg = dict ? getNestedValue(dict, noticeKey) : null;
      if (typeof msg === 'string') {
        noticeTextEl.setAttribute('data-i18n', noticeKey);
        noticeTextEl.textContent = msg;
        noticeEl.removeAttribute('hidden');
      }
    }

    if (initial.noticeKey) {
      showNotice(initial.noticeKey);
    }

    if (noticeCloseEl && noticeEl) {
      noticeCloseEl.addEventListener('click', function () {
        noticeEl.setAttribute('hidden', '');
        if (noticeTextEl) {
          noticeTextEl.removeAttribute('data-i18n');
          noticeTextEl.textContent = '';
        }
      });
    }

    var menuToggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');

    function syncMenuToggleLabel(lang) {
      if (!menuToggle) {
        return;
      }
      var dict = getDict(lang);
      if (!dict || !dict.nav) {
        return;
      }
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', isOpen ? dict.nav.menuClose : dict.nav.menuOpen);
    }

    function setMobileMenuOpen(open) {
      if (!menuToggle || !mobileNav) {
        return;
      }
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        mobileNav.removeAttribute('hidden');
      } else {
        mobileNav.setAttribute('hidden', '');
      }
      syncMenuToggleLabel(currentLang);
    }

    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    for (var i = 0; i < langButtons.length; i += 1) {
      langButtons[i].addEventListener('click', function () {
        var nextLang = this.getAttribute('data-lang');
        if (!isSupportedLang(nextLang)) {
          showNotice('validation.unsupportedLanguage');
          return;
        }
        if (nextLang === currentLang) {
          return;
        }

        currentLang = applyTranslations(nextLang);
        var stored = safeWriteStorage(STORAGE_KEY, currentLang);
        if (!stored) {
          showNotice('validation.storageUnavailable');
        }
        syncMenuToggleLabel(currentLang);

        if (liveRegionEl) {
          var dict = getDict(currentLang);
          if (dict && dict.validation && typeof dict.validation.languageChanged === 'string') {
            liveRegionEl.textContent = dict.validation.languageChanged;
          }
        }
      });
    }

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenuOpen(!isOpen);
      });

      var mobileLinks = mobileNav.querySelectorAll('a');
      for (var m = 0; m < mobileLinks.length; m += 1) {
        mobileLinks[m].addEventListener('click', function () {
          setMobileMenuOpen(false);
        });
      }

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
          setMobileMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    syncMenuToggleLabel(currentLang);
    initMediaFallbacks();
    var brandMark = document.querySelector('.brand-mark');

if (brandMark) {
  function hideBrokenLogo() {
    brandMark.hidden = true;
  }

  brandMark.addEventListener('error', hideBrokenLogo);

  if (brandMark.complete && brandMark.naturalWidth === 0) {
    hideBrokenLogo();
  }
}
  }

  function initMediaFallbacks() {
    var frames = document.querySelectorAll('[data-media-frame]');
    for (var i = 0; i < frames.length; i += 1) {
      (function (frame) {
        var img = frame.querySelector('img');
        var fallback = frame.querySelector('.media-fallback');
        if (!img || !fallback) {
          return;
        }

        function setMissing(missing) {
          if (missing) {
            frame.classList.add('is-missing');
            fallback.removeAttribute('aria-hidden');
          } else {
            frame.classList.remove('is-missing');
            fallback.setAttribute('aria-hidden', 'true');
          }
        }

        img.addEventListener('error', function () {
          setMissing(true);
        });

        img.addEventListener('load', function () {
          setMissing(img.naturalWidth === 0);
        });

        if (img.complete && img.naturalWidth === 0) {
          setMissing(true);
        }
      })(frames[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})(window);
