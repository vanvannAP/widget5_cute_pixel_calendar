document.addEventListener('DOMContentLoaded', function() {
  const mesAnyoEl = document.getElementById('mes-anyo');
  const gridDias = document.getElementById('grid-dias');
  const frutaDiaEl = document.getElementById('fruta-dia');
  const btnAnterior = document.getElementById('btn-mes-anterior');
  const btnSiguiente = document.getElementById('btn-mes-siguiente');

  // Lista de frutas (emojis) para cada mes (opcional, puedes personalizar)
  const frutasPorMes = [
    '🍎', // Enero
    '🍌', // Febrero
    '🍇', // Marzo
    '🍊', // Abril
    '🍓', // Mayo
    '🍑', // Junio
    '🍒', // Julio
    '🍉', // Agosto
    '🍋', // Septiembre
    '🍐', // Octubre
    '🥝', // Noviembre
    '🍈'  // Diciembre
  ];

  const nombresMeses = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  let fechaActual = new Date();
  let mesActual = fechaActual.getMonth();
  let añoActual = fechaActual.getFullYear();

  function renderizarCalendario(mes, año) {
    // Limpiar grid
    gridDias.innerHTML = '';

    // Actualizar cabecera
    mesAnyoEl.textContent = `${nombresMeses[mes]} ${año}`;

    // Fruta del mes actual
    frutaDiaEl.textContent = `${frutasPorMes[mes]} Today's fruit`;

    // Primer día del mes (0 = domingo, 1 = lunes...)
    const primerDia = new Date(año, mes, 1).getDay(); // 0=domingo
    // Ajustar para que la semana empiece en lunes (1=lunes, ..., 7=domingo)
    let inicio = primerDia === 0 ? 7 : primerDia; // si es domingo (0) -> 7

    // Número de días del mes
    const diasMes = new Date(año, mes + 1, 0).getDate();

    // Días del mes anterior para rellenar
    const diasMesAnterior = new Date(año, mes, 0).getDate();
    const diasAnteriores = inicio - 1; // cuántos días del mes anterior se muestran

    // Día actual para resaltar
    const hoy = new Date();
    const diaActual = (hoy.getMonth() === mes && hoy.getFullYear() === año) ? hoy.getDate() : null;

    // Rellenar días del mes anterior
    for (let i = diasAnteriores - 1; i >= 0; i--) {
      const dia = diasMesAnterior - i;
      const div = document.createElement('div');
      div.className = 'dia otro-mes';
      div.textContent = dia;
      gridDias.appendChild(div);
    }

    // Rellenar días del mes actual
    for (let d = 1; d <= diasMes; d++) {
      const div = document.createElement('div');
      div.className = 'dia';
      if (diaActual === d) {
        div.classList.add('actual');
      }
      div.textContent = d;
      gridDias.appendChild(div);
    }

    // Rellenar días del mes siguiente para completar la última semana
    const totalCeldas = Math.ceil((diasAnteriores + diasMes) / 7) * 7;
    const celdasRestantes = totalCeldas - (diasAnteriores + diasMes);
    for (let i = 1; i <= celdasRestantes; i++) {
      const div = document.createElement('div');
      div.className = 'dia otro-mes';
      div.textContent = i;
      gridDias.appendChild(div);
    }
  }

  function cambiarMes(delta) {
    mesActual += delta;
    if (mesActual < 0) {
      mesActual = 11;
      añoActual--;
    } else if (mesActual > 11) {
      mesActual = 0;
      añoActual++;
    }
    renderizarCalendario(mesActual, añoActual);
  }

  // Eventos
  btnAnterior.addEventListener('click', () => cambiarMes(-1));
  btnSiguiente.addEventListener('click', () => cambiarMes(1));

  // Inicializar
  renderizarCalendario(mesActual, añoActual);
});