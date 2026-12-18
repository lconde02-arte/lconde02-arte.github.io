/* ═══════════════════════════════════════════════════════════════════════
   Analítica privada del sitio · Luis Alexander Conde Solano
   ───────────────────────────────────────────────────────────────────────
   Las cifras las ves solo tú, en un panel propio. La página queda limpia:
   aquí no se muestra ningún número al visitante.

   SIN COOKIES, SIN DATOS PERSONALES. GoatCounter guarda la página vista,
   la fecha, el navegador y el país; descarta la IP tras calcular el país.
   Por eso cumple el RGPD sin banner de consentimiento.

   ╔═══════════════════════════════════════════════════════════════════╗
   ║  PARA ACTIVARLO, UN SOLO PASO                                     ║
   ║                                                                   ║
   ║  1. Entra en https://www.goatcounter.com y crea una cuenta        ║
   ║     gratuita. Te pedirá un código; elige, por ejemplo,            ║
   ║     «conde-solano».                                               ║
   ║  2. Escribe ese código entre las comillas de la línea de abajo.   ║
   ║  3. Sube este archivo. Tu panel queda en                          ║
   ║     https://TU-CODIGO.goatcounter.com                             ║
   ║                                                                   ║
   ║  Mientras las comillas estén vacías, el sitio funciona igual y    ║
   ║  no envía ni una sola petición.                                   ║
   ╚═══════════════════════════════════════════════════════════════════╝ */

var GOATCOUNTER_CODE = "";

/* ───────────────────────────────────────────────────────────────────────
   Contador de usos: cada una de estas páginas registra, además de la
   visita, un «uso» con nombre propio. Así distingues en el panel entre
   quien pasa por la web y quien abre de verdad una herramienta.
   Para añadir otra, basta con una línea más.
   ─────────────────────────────────────────────────────────────────────── */

var USOS = {
  "corrector.html":             "uso/profesor-asistente",
  "regletas-ritmicas.html":     "uso/modulo-8-regletas-ritmicas",
  "figuras-geometricas-que-suenan.html": "uso/modulo-9-figuras-que-suenan",
  "figuras-y-silencios.html":   "uso/figuras-y-silencios",
  "del-trazo-a-la-funcion.html":"uso/del-trazo-a-la-funcion"
};

var TITULOS = {
  "uso/profesor-asistente":        "Uso · Profesor Asistente (EduCorrector)",
  "uso/modulo-8-regletas-ritmicas":"Uso · Módulo VIII, Regletas Rítmicas",
  "uso/figuras-y-silencios":       "Uso · Figuras y Silencios",
  "uso/del-trazo-a-la-funcion":    "Uso · Del trazo a la función"
};

(function () {
  "use strict";
  if (!GOATCOUNTER_CODE) { return; }

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.setAttribute("data-goatcounter",
    "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");

  script.onload = function () {
    var archivo = (location.pathname.split("/").pop() || "index.html");
    var ruta = USOS[archivo];
    if (!ruta || !window.goatcounter || !window.goatcounter.count) { return; }
    try {
      window.goatcounter.count({
        path:  ruta,
        title: TITULOS[ruta] || ruta,
        event: true
      });
    } catch (e) { /* la analítica jamás interrumpe la página */ }
  };

  script.onerror = function () { /* sin red o con bloqueador: seguimos */ };

  (document.head || document.documentElement).appendChild(script);
})();
