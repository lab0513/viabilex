// Personaliza la página de gracias según el plan pagado (?plan=...).
(function () {
  var planes = {
    orientacion: {
      nombre: 'de orientación jurídica preliminar (49 €)',
      plazo: 'Recibirá nuestra opinión preliminar por escrito en un máximo de 48 horas desde que nos envíe su caso.',
      asunto: 'Mi caso — Orientación preliminar (pagada)'
    },
    informe: {
      nombre: 'del informe de viabilidad jurídica (149 €)',
      plazo: 'Recibirá su informe de viabilidad en un máximo de 5 días hábiles desde que nos envíe su caso completo.',
      asunto: 'Mi caso — Informe de viabilidad (pagado)'
    },
    estrategia: {
      nombre: 'del informe de viabilidad + estrategia (249 €)',
      plazo: 'Recibirá su informe con hoja de ruta en un máximo de 7 días hábiles desde que nos envíe su caso completo.',
      asunto: 'Mi caso — Informe + estrategia (pagado)'
    }
  };
  var clave = new URLSearchParams(window.location.search).get('plan');
  var plan = planes[clave];
  if (!plan) return;
  document.getElementById('nombrePlan').textContent = plan.nombre;
  document.getElementById('plazoPlan').textContent = plan.plazo;
  document.getElementById('botonCorreo').href =
    'mailto:consultas@viabilex.es?subject=' + encodeURIComponent(plan.asunto);
})();
