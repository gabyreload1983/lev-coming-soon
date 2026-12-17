// Contador hasta el lanzamiento. La fecha sale del atributo data-lanzamiento
// de #contador en index.html (con la zona horaria de Argentina, -03:00).
(function () {
  var contador = document.getElementById("contador");
  var fechaTexto = document.getElementById("fecha-texto");
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = String(new Date().getFullYear());
  if (!contador) return;

  var lanzamiento = new Date(contador.getAttribute("data-lanzamiento"));
  if (isNaN(lanzamiento.getTime())) return;

  // El texto con la fecha se arma desde el mismo atributo, para no repetirla.
  if (fechaTexto) {
    var formato = new Intl.DateTimeFormat("es-AR", {
      day: "numeric", month: "long", year: "numeric",
      timeZone: "America/Argentina/Buenos_Aires"
    });
    fechaTexto.textContent = "Lanzamiento estimado: " + formato.format(lanzamiento) + ".";
  }

  var celdas = {};
  ["dias", "horas", "minutos", "segundos"].forEach(function (u) {
    celdas[u] = contador.querySelector('[data-unidad="' + u + '"]');
  });

  function dosDigitos(n) { return n < 10 ? "0" + n : String(n); }

  var intervalo;
  function actualizar() {
    var resto = Math.max(0, lanzamiento.getTime() - Date.now());
    if (resto === 0) {
      clearInterval(intervalo);
      contador.hidden = true;
      if (fechaTexto) fechaTexto.textContent = "¡Ya falta muy poco! Estamos dando los últimos retoques.";
      return;
    }
    var s = Math.floor(resto / 1000);
    celdas.dias.textContent = String(Math.floor(s / 86400));
    celdas.horas.textContent = dosDigitos(Math.floor((s % 86400) / 3600));
    celdas.minutos.textContent = dosDigitos(Math.floor((s % 3600) / 60));
    celdas.segundos.textContent = dosDigitos(s % 60);
  }

  contador.hidden = false;
  actualizar();
  intervalo = setInterval(actualizar, 1000);
})();
