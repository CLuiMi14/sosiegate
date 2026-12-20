/* Configuración de mantenimiento de esta app: solo lo que coincide aquí se puede borrar. */
(function (r) {
  var C = {
    "label": "Sosiégate",
    "cache": "sosiegate-",
    "prefixes": [
      "sosiegate_"
    ],
    "keys": [],
    "idb": [
      "sosiegate"
    ],
    "aviso": "Tus audios propios no van en el respaldo: se borrarán para siempre."
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
  else { r.CL_MANT = C; if (r.CLMant) r.CLMant.auto(C); }
})(typeof window !== 'undefined' ? window : globalThis);
