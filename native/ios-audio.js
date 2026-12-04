/* Native release audio routing; the whitelist is generated from the Build 8 replacement ledger. */
(function () {
  'use strict';
  if (window.MIRU_NATIVE?.platform !== 'ios' || window.MIRU_AUDIO) return;
  const paths = /* MIRU_AUDIO_PATHS_START */[]/* MIRU_AUDIO_PATHS_END */;
  const known = new Set(paths);
  function localURL(value) {
    if (typeof value !== 'string' && !(value instanceof URL)) return value;
    let url;
    try { url = new URL(String(value), location.href); } catch (_) { return value; }
    const bundled = url.protocol === 'capacitor:' && url.hostname === 'localhost';
    const firstParty = url.protocol === 'https:' && (url.hostname === 'miru.plus' || url.hostname === 'www.miru.plus') && !url.port;
    if (!bundled && !firstParty) return value;
    let path;
    try { path = decodeURIComponent(url.pathname).replace(/^\//, '').replace(/^ios-assets\/[^/]+\//, ''); } catch (_) { return value; }
    if (!known.has(path) && typeof value === 'string' && /^(?:\.\/)*(?:art|scripts)\//.test(value)) {
      try { path = decodeURIComponent(value.split(/[?#]/, 1)[0].replace(/^(?:\.\/)+/, '')); } catch (_) { return value; }
    }
    return known.has(path) ? '/' + path + url.search + url.hash : value;
  }
  function rewriteJSON(value) {
    if (typeof value === 'string') return localURL(value);
    if (Array.isArray(value)) return value.map(rewriteJSON);
    if (value && typeof value === 'object') Object.keys(value).forEach(key => { value[key] = rewriteJSON(value[key]); });
    return value;
  }
  window.MIRU_AUDIO = Object.freeze({ version: 1, paths: Object.freeze(paths), localURL });

  // Preserve the WebKit getter and descriptor flags; delegate storage/coercion to the real setter.
  for (const Constructor of [window.HTMLMediaElement, window.HTMLSourceElement]) {
    if (!Constructor) continue;
    const descriptor = Object.getOwnPropertyDescriptor(Constructor.prototype, 'src');
    if (descriptor?.set && descriptor.configurable) Object.defineProperty(Constructor.prototype, 'src', Object.assign({}, descriptor, {
      set(value) { return descriptor.set.call(this, localURL(value)); }
    }));
  }
  if (window.Element) {
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'setAttribute');
    if (descriptor?.value && descriptor.configurable) Object.defineProperty(Element.prototype, 'setAttribute', Object.assign({}, descriptor, {
      value: function (name, value) {
        const media = (window.HTMLMediaElement && this instanceof HTMLMediaElement) || (window.HTMLSourceElement && this instanceof HTMLSourceElement);
        return descriptor.value.call(this, name, media && String(name).toLowerCase() === 'src' ? localURL(value) : value);
      }
    }));
  }
  if (window.Audio) {
    const argsFor = args => args.map((value, index) => index === 0 ? localURL(value) : value);
    window.Audio = new Proxy(window.Audio, {
      construct(target, args, newTarget) { return Reflect.construct(target, argsFor(args), newTarget); },
      apply(target, owner, args) { return Reflect.apply(target, owner, argsFor(args)); }
    });
  }
  if (window.Response) {
    const descriptor = Object.getOwnPropertyDescriptor(Response.prototype, 'json');
    if (descriptor?.value && descriptor.configurable) Object.defineProperty(Response.prototype, 'json', Object.assign({}, descriptor, {
      value: function () { return descriptor.value.apply(this, arguments).then(rewriteJSON); }
    }));
  }
  if (window.fetch) {
    const fetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      if (window.Request && input instanceof Request) {
        const mapped = localURL(input.url);
        if (mapped !== input.url) input = new Request(new URL(mapped, location.href).href, input);
      } else input = localURL(input);
      return fetch(input, init);
    };
  }
})();
