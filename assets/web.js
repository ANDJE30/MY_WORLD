/* AI721_ASTRA_LUZ_2.0 : HTTPS forcé hors poste local, puis indicateur de la version hébergée */
(function () { var h = location.hostname; if (location.protocol === 'http:' && h !== 'localhost' && h !== '127.0.0.1') location.replace('https:' + location.href.slice(5)); })();
/* Anti-clickjacking : la page refuse d'être affichée dans le cadre d'un autre site */
(function () { if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; } } })();
window.ASTRA_WEB = true;
