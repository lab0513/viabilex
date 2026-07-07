// Menú móvil + envío del formulario por correo (sin backend).
(function () {
  var boton = document.getElementById('abreMenu');
  var menu = document.getElementById('menuPrincipal');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('abierto');
        boton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var formulario = document.getElementById('formularioConsulta');
  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = document.getElementById('nombre').value.trim();
      var email = document.getElementById('email').value.trim();
      var tipo = document.getElementById('tipo').value;
      var mensaje = document.getElementById('mensaje').value.trim();
      var asunto = 'Consulta de viabilidad — ' + tipo;
      var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + email + '\nAsunto: ' + tipo + '\n\n' + mensaje;
      window.location.href = 'mailto:consultas@viabilex.es?subject=' +
        encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
    });
  }
})();
