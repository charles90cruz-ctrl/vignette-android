// Puente para la app de Android: el editor guarda sus exportaciones con
// claude.use('downloads').save(...). Aquí lo cumplimos con el menú Compartir de Android.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform() || window.claude) return;
  function toBase64(blob) {
    return new Promise(function (ok, bad) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { bad(r.error); };
      r.readAsDataURL(blob);
    });
  }
  function err(code, message) { var e = new Error(message); e.code = code; return e; }
  var downloads = Object.freeze({
    save: async function (req) {
      var P = C.Plugins || {}, FS = P.Filesystem, SH = P.Share;
      if (!FS || !SH) throw err('unavailable', 'Plugins no disponibles');
      var data = req && req.data;
      if (!data) throw err('bad_request', 'Sin datos');
      var blob = data instanceof Blob ? data : new Blob([data]);
      var name = String(req.filename || 'vignette').replace(/[\\/:*?"<>|]/g, '_');
      var path = 'export/' + Date.now() + '-' + name;
      var w = await FS.writeFile({ path: path, data: await toBase64(blob), directory: 'CACHE', recursive: true });
      try {
        await SH.share({ title: name, files: [w.uri], dialogTitle: 'Guardar o compartir ' + name });
      } catch (e) {
        if (/cancel/i.test(String(e && e.message))) throw err('declined', 'Cancelado');
        throw err('unavailable', String(e && e.message));
      }
      return { status: 'saved' };
    }
  });
  window.claude = Object.freeze({
    use: function (name) { return Promise.resolve(name === 'downloads' ? downloads : null); }
  });
})();
