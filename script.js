// Los cinco retos mixtos están en formulario.html. Cada misión usa esos mismos
// grupos de botones de opción y cambia el enunciado, las respuestas y la pista.
function reto(enunciado, opciones, respuesta, pista, explicacion) {
  return { enunciado, opciones, respuesta, pista, explicacion };
}

const misiones = {
  sumas: {
    titulo: 'Sumas',
    descripcion: 'Ayúdame a juntar objetos. Cada vez que añadas uno, el total crecerá.',
    retos: [
      reto('Tengo 2 borradores y encuentro 3 más. ¿Cuántos tengo ahora?', [5, 4, 6], 5,
        'Cuenta tres pasos después del 2.', '2 + 3 = 5. Ahora tengo 5 borradores.'),
      reto('En mi estante hay 6 cuentos. Si guardo 4 más, ¿cuántos quedan en el estante?', [9, 11, 10], 10,
        'Empieza en 6 y levanta un dedo por cada cuento que añades.', '6 + 4 = 10. El estante tiene 10 cuentos.'),
      reto('Recojo 8 hojas verdes y 5 amarillas. ¿Cuántas hojas recogí?', [12, 13, 14], 13,
        'De las 5 hojas amarillas, usa 2 para llegar a 10 y suma las otras 3.', '8 + 5 = 13. Recogí 13 hojas.'),
      reto('Ana tiene 14 fichas y yo tengo 9. Si las juntamos, ¿cuántas hay?', [23, 22, 24], 23,
        'Añade 6 a las 14 fichas para llegar a 20. ¿Cuántas de las 9 faltan?', '14 + 9 = 23. Juntos tenemos 23 fichas.'),
      reto('Traigo 12 lápices, Ana trae 8 y Leo trae 5. ¿Cuántos tenemos entre los tres?', [20, 24, 25], 25,
        'Junta primero los 12 lápices con los 8 de Ana. Luego añade los de Leo.', '12 + 8 + 5 = 25. Tenemos 25 lápices.')
    ]
  },
  restas: {
    titulo: 'Restas',
    descripcion: 'Averigua cuánto queda cuando quitamos objetos y qué diferencia hay entre dos grupos.',
    retos: [
      reto('Tengo 5 globos y regalo 2. ¿Cuántos globos me quedan?', [2, 3, 7], 3,
        'Imagina cinco globos y tacha dos.', '5 − 2 = 3. Me quedan 3 globos.'),
      reto('Hay 10 fresas en mi plato. Si como 4, ¿cuántas quedan?', [5, 6, 7], 6,
        'Cuenta cuatro pasos hacia atrás desde 10.', '10 − 4 = 6. Quedan 6 fresas.'),
      reto('Tenía 15 hojas y usé 7 para dibujar. ¿Cuántas hojas me quedan?', [7, 9, 8], 8,
        'Quita primero 5 para llegar a 10. Todavía faltan 2 por quitar.', '15 − 7 = 8. Me quedan 8 hojas.'),
      reto('Mi torre tiene 18 bloques y la tuya tiene 11. ¿Cuántos bloques más tiene la mía?', [7, 8, 29], 7,
        'Imagina las torres juntas y cuenta los bloques por encima del bloque 11.', '18 − 11 = 7. Mi torre tiene 7 bloques más.'),
      reto('Tengo 24 pegatinas. Regalo 6 a Ana y 4 a Leo. ¿Cuántas conservo?', [10, 16, 14], 14,
        'Junta las pegatinas que regalé y quita ese total de 24.', '6 + 4 = 10 y 24 − 10 = 14. Conservo 14 pegatinas.')
    ]
  },
  multiplicaciones: {
    titulo: 'Multiplicaciones',
    descripcion: 'Forma grupos del mismo tamaño y cuenta varios objetos a la vez.',
    retos: [
      reto('Tengo 2 bolsas con 3 canicas en cada una. ¿Cuántas canicas hay?', [5, 6, 9], 6,
        'Piensa en dos grupos: tres canicas y otras tres.', '2 × 3 = 6. Las dos bolsas tienen 6 canicas.'),
      reto('Preparo 3 platos con 4 fresas en cada uno. ¿Cuántas fresas uso?', [7, 12, 16], 12,
        'Suma 4 una vez por cada plato.', '3 × 4 = 12. Uso 12 fresas.'),
      reto('Planto 4 filas de 5 semillas. ¿Cuántas semillas planto?', [20, 9, 25], 20,
        'Cuenta de cinco en cinco una vez por cada fila.', '4 × 5 = 20. Planto 20 semillas.'),
      reto('En cada página caben 6 fotos. ¿Cuántas fotos caben en 4 páginas?', [10, 18, 24], 24,
        'Suma 6 + 6 para dos páginas y duplica esa cantidad.', '4 × 6 = 24. Caben 24 fotos.'),
      reto('Lleno 3 cajas con 6 lápices en cada una y dejo 2 lápices fuera. ¿Cuántos lápices tengo en total?', [18, 20, 24], 20,
        'Calcula los lápices de las tres cajas y después añade los dos que están fuera.', '3 × 6 = 18 y 18 + 2 = 20. Tengo 20 lápices.')
    ]
  },
  divisiones: {
    titulo: 'Divisiones',
    descripcion: 'Reparte objetos en partes iguales y descubre cuántos le tocan a cada uno.',
    retos: [
      reto('Reparto 6 galletas por igual entre 2 amigos. ¿Cuántas recibe cada uno?', [2, 3, 4], 3,
        'Entrega una galleta a cada amigo en cada turno.', '6 ÷ 2 = 3. Cada amigo recibe 3 galletas.'),
      reto('Guardo 12 fichas por igual en 3 cajas. ¿Cuántas pongo en cada caja?', [3, 6, 4], 4,
        'Busca el número que sumado tres veces da 12.', '12 ÷ 3 = 4. Pongo 4 fichas en cada caja.'),
      reto('Formo equipos de 4 con 20 estudiantes. ¿Cuántos equipos completos puedo formar?', [4, 5, 6], 5,
        'Cuenta de cuatro en cuatro hasta 20. Cada salto representa un equipo.', '20 ÷ 4 = 5. Puedo formar 5 equipos.'),
      reto('Distribuyo 24 libros por igual en 6 estantes. ¿Cuántos van en cada estante?', [4, 6, 8], 4,
        'Piensa qué número multiplicado por 6 da 24.', '24 ÷ 6 = 4. Van 4 libros en cada estante.'),
      reto('Tengo 18 mandarinas. Guardo 3 para mí y reparto el resto entre 5 amigos por igual. ¿Cuántas recibe cada uno?', [5, 3, 6], 3,
        'Primero quita las 3 mandarinas que guardo. Reparte solo las que quedan.', '18 − 3 = 15 y 15 ÷ 5 = 3. Cada amigo recibe 3 mandarinas.')
    ]
  }
};

const formulario = document.getElementById('evaluationForm');
if (formulario) {
  iniciarFormulario(formulario);
}

function iniciarFormulario(formulario) {
  const preguntas = Array.from(formulario.querySelectorAll('.question'));
  const resultado = document.getElementById('result');
  const verPista = document.getElementById('ver-pista');
  const pista = document.getElementById('pista');
  const apoyoVisual = document.getElementById('apoyo-visual');
  const gatoApoyo = document.getElementById('gato-apoyo');

  function mostrarGato(estado) {
    apoyoVisual.hidden = !estado;
    if (estado) gatoApoyo.setAttribute('src', 'recursos/senor-gato-' + estado + '.webp');
  }
  const comentario = document.getElementById('comentario');
  const comprobar = document.getElementById('comprobar');
  const siguiente = document.getElementById('siguiente');
  const seleccion = new URLSearchParams(window.location.search).get('mision');
  let actual = 0;
  let respuestas = [];

  if (Object.hasOwn(misiones, seleccion)) {
    const mision = misiones[seleccion];
    document.getElementById('titulo-reto').textContent = mision.titulo;
    document.getElementById('descripcion-reto').textContent = mision.descripcion;
    document.title = mision.titulo + ' · MateAventura';
    preguntas.forEach((grupo, i) => {
      const ejercicio = mision.retos[i];
      grupo.querySelector('legend').textContent = ejercicio.enunciado;
      grupo.dataset.respuesta = ejercicio.respuesta;
      grupo.dataset.pista = ejercicio.pista;
      grupo.dataset.explicacion = ejercicio.explicacion;
      grupo.querySelectorAll('.choice').forEach((opcion, j) => {
        opcion.querySelector('input').value = ejercicio.opciones[j];
        opcion.querySelector('span').textContent = ejercicio.opciones[j];
      });
    });
  }

  function mostrarPregunta() {
    preguntas.forEach((grupo, i) => {
      grupo.hidden = i !== actual;
      // Solo la pregunta visible participa en la validación del navegador.
      grupo.disabled = i !== actual;
    });
    document.getElementById('progreso').textContent = 'Pregunta ' + (actual + 1) + ' de ' + preguntas.length;
    document.getElementById('avance').value = actual + 1;
    verPista.hidden = false;
    verPista.setAttribute('aria-expanded', 'false');
    verPista.textContent = 'Ver una pista';
    pista.textContent = preguntas[actual].dataset.pista;
    pista.hidden = true;
    comentario.hidden = true;
    mostrarGato(null);
    comprobar.hidden = false;
    siguiente.hidden = true;
  }

  verPista.addEventListener('click', () => {
    pista.hidden = !pista.hidden;
    verPista.setAttribute('aria-expanded', String(!pista.hidden));
    verPista.textContent = pista.hidden ? 'Ver una pista' : 'Ocultar pista';
    mostrarGato(pista.hidden ? null : 'pista');
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (respuestas.length > actual) return;
    const grupo = preguntas[actual];
    const elegida = grupo.querySelector('input:checked');
    if (!elegida) return;
    const acierto = elegida.value === grupo.dataset.respuesta;
    respuestas.push(acierto);
    grupo.disabled = true;
    comentario.classList.toggle('acierto', acierto);
    comentario.textContent = (acierto ? '¡Lo lograste! ' : 'Vamos paso a paso. ') + grupo.dataset.explicacion;
    comentario.hidden = false;
    mostrarGato(acierto ? 'logro' : 'pista');
    verPista.hidden = true;
    pista.hidden = true;
    comprobar.hidden = true;
    siguiente.textContent = actual === preguntas.length - 1 ? 'Ver mi resultado' : 'Siguiente pregunta';
    siguiente.hidden = false;
    comentario.focus();
  });

  siguiente.addEventListener('click', () => {
    if (actual === preguntas.length - 1) {
      calcularResultado();
      return;
    }
    actual += 1;
    mostrarPregunta();
    preguntas[actual].querySelector('legend').focus();
  });

  // El ejemplo de clase sumaba puntos por perfil. Aquí cada acierto vale un punto.
  function calcularResultado() {
    const total = respuestas.filter(Boolean).length;
    document.getElementById('puntaje').textContent = total + ' de ' + preguntas.length + ' aciertos';
    let mensaje = 'Cada intento cuenta. Repasa los pasos conmigo y prueba otra vez.';
    if (total === preguntas.length) {
      mensaje = '¡Resolviste los cinco retos! Ya puedes explorar otra misión.';
    } else if (total >= 3) {
      mensaje = '¡Vas por buen camino! Mira los retos que puedes volver a practicar.';
    }
    document.getElementById('mensaje-final').textContent = mensaje;
    const repaso = document.getElementById('repaso');
    repaso.replaceChildren();
    if (total < preguntas.length) {
      const titulo = document.createElement('h3');
      titulo.textContent = 'Practiquemos juntos';
      const lista = document.createElement('ul');
      preguntas.forEach((grupo, i) => {
        if (respuestas[i]) return;
        const item = document.createElement('li');
        const numero = document.createElement('strong');
        numero.textContent = 'Pregunta ' + (i + 1) + '. ';
        item.append(numero, grupo.dataset.explicacion);
        lista.append(item);
      });
      repaso.append(titulo, lista);
    }
    formulario.hidden = true;
    resultado.hidden = false;
    document.getElementById('resultado-titulo').focus();
  }

  document.getElementById('reintentar').addEventListener('click', () => {
    formulario.reset();
    actual = 0;
    respuestas = [];
    resultado.hidden = true;
    formulario.hidden = false;
    mostrarPregunta();
    preguntas[0].querySelector('legend').focus();
  });

  mostrarPregunta();
}
