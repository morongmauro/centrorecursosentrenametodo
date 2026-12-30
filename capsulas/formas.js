/* ══ LA FORMA DE CADA CÁPSULA (dic 2026) ══════════════════════════════════
   Todas comparten el marco (foto, la duda, «Llévate esto» y tu paso), pero
   arriba cada tema se cuenta con la forma que mejor lo explica. Así, leer
   varias seguidas no se siente como leer siempre la misma.

     cmp    ¿cuál?     dos columnas (l, r) o una tabla corta (tabla)
     pas    ¿cómo?     pasos numerados, unidos por una línea
     num    ¿cuánto?   un número grande y con qué compararlo
     mito   ¿es verdad? lo que se cree, tachado, y lo que es (usa `mito` de
                       profundidad.js / nuevas.js)
     tiempo ¿cuándo?   una línea de tiempo, o la semana en puntos

   `usa`: las pantallas de historias.js que ya quedan contadas aquí. Su
   párrafo sale debajo del dibujo: no se pierde ninguna explicación. */
(function () {
  window.CAPSULAS_FORMAS = {
    // ── ¿Cuál? ──
    'ent-13-dolor-bueno-malo': { f: 'cmp', usa: [1, 3], h: 'Uno se entrena. El otro se avisa.',
      l: { t: 'Normal', s: 'Sigue', c: 'si', i: ['Arde en la serie y se va al descansar', 'Agujetas: músculo sensible y difuso, de 24 a 72 horas', 'Baja con los días'] },
      r: { t: 'Alerta', s: 'Para y avísame', c: 'no', i: ['Punzante o eléctrico, de golpe en un movimiento', 'En la articulación: rodilla, hombro, codo o espalda baja', 'Hinchazón, pérdida de fuerza o una zona que no responde igual', 'Empeora con los días'] } },
    'ent-20-cardio-y-pesas': { f: 'cmp', usa: [2], h: '¿Qué va primero el mismo día?',
      l: { t: 'Pesas', s: 'Van primero', i: ['Si tu prioridad es ganar fuerza o músculo', 'El cardio va después'] },
      r: { t: 'Cardio', s: 'Va primero', i: ['Si preparas una carrera', 'Las pesas van después'] } },
    'nut-23-hambre-saciedad': { f: 'cmp', usa: [3], h: '¿Tienes hambre o es un antojo?',
      l: { t: 'Hambre', s: 'Come', c: 'si', i: ['Llega de a poco', 'Cualquier comida te sirve'] },
      r: { t: 'Antojo', s: 'Espera 10 minutos', c: 'no', i: ['Llega de golpe', 'Pide algo específico, casi siempre dulce o salado'] }, sinP: true,
      p: 'Un vaso de agua y esperar diez minutos ayuda a distinguirlos.' },
    'ent-01-capacidades': { f: 'cmp', usa: [4], h: 'Las cinco, y cuánto de cada una',
      tabla: [['Fuerza', '2 a 4 veces por semana', 'Sostiene músculo, huesos y articulaciones'], ['Movilidad', 'A diario', 'El rango que controlas'], ['Resistencia', '150 min por semana', 'Te recupera entre series y sesiones'], ['Potencia', '1 a 2 veces por semana', 'La primera que se pierde con la edad'], ['Coordinación', 'Cada sesión', 'Moverte con buena técnica']] },
    'nut-08-grasa-y-musculo': { f: 'cmp', usa: [4], h: 'Tres caminos, según lo que buscas',
      tabla: [['Déficit', '10 a 25 % menos', 'Cuando hay grasa que reducir'], ['Recomposición', 'Tu mantenimiento, ±5 %', 'Ganas músculo y pierdes grasa a la vez'], ['Superávit', '5 a 15 % más', 'Cuando buscas ganar tamaño']] },
    'nut-09-comer-sin-pesar': { f: 'cmp', usa: [2], h: 'Tu mano es la medida',
      tabla: [['Palma', 'Proteína', 'Unos 20 a 30 g'], ['Puño cerrado', 'Verduras', ''], ['Mano ahuecada', 'Carbohidrato', 'Unos 20 a 30 g'], ['Pulgar', 'Grasa', 'La que acompaña la comida']] },
    // ── ¿Cómo? ──
    'ent-21-poco-tiempo': { f: 'pas', usa: [1], h: 'Si tienes la mitad del tiempo',
      pasos: [['Haz los dos o tres primeros ejercicios', 'Son los grandes, los que más resultado dan.'], ['Con todas sus series', 'Como siempre, sin recortar.'], ['Deja los últimos', 'Para otro día, o sáltalos esta vez.']] },
    'ent-05-orden-sesion': { f: 'pas', usa: [4], h: 'De mayor a menor capacidad',
      pasos: [['Compuestos pesados', 'Descansa de 2 a 3 minutos.'], ['El resto de compuestos', 'Descansa de 90 a 120 segundos.'], ['Aislamiento', 'Descansa de 60 a 90 segundos.']] },
    'nut-07-cada-macro': { f: 'pas', usa: [7], h: 'El orden en que se fijan',
      pasos: [['Primero, la proteína', '1,6 a 2,2 g por kilo. Se protege incluso cuando bajan las calorías.'], ['Después, la grasa', 'En su mínimo: 0,5 a 0,8 g por kilo.'], ['El carbohidrato', 'Ocupa lo que queda.']] },
    'ent-14-respirar-al-levantar': { f: 'pas', usa: [1], h: 'Una repetición, cuatro momentos',
      pasos: [['Toma aire hacia la barriga', 'Por la nariz. Que se expanda también hacia los lados y la espalda.'], ['Aprieta el abdomen', 'Como si te fueran a dar un golpe, sin hundirlo ni sacarlo.'], ['Sostén en la parte difícil', 'Bajas y subes con el tronco firme.'], ['Suelta el aire al terminar', 'Y vuelves a empezar en la siguiente repetición.']] },
    'ent-15-graba-tu-video': { f: 'pas', usa: [3], h: 'Grábalo en cuatro pasos',
      pasos: [['Apoya el teléfono a 2 o 3 metros', 'En un banco, un estante o una botella. No en la mano.'], ['Gíralo según el ejercicio', 'Vertical si estás de pie, horizontal si es acostado.'], ['Cuerpo completo en el cuadro', 'De los pies a la cabeza, con el peso a la vista.'], ['Graba la última serie, completa', 'Ahí se ve lo que pasa con el cansancio.']] },
    'nut-22-comer-fuera': { f: 'pas', usa: [2], h: 'Cómo pedir en el restaurante',
      pasos: [['Elige primero la proteína', 'Pollo, pescado, carne o huevo.'], ['Pide verdura o ensalada', 'Que llene medio plato.'], ['Un carbohidrato, no tres', 'Pan, arroz o papa: elige uno.'], ['Salsas y fritos, aparte', 'O en poca cantidad: suman más de lo que parece.']] },
    // ── ¿Cuánto? ── (barras: [rótulo, qué significa, largo de 0 a 1, tono])
    'ent-04-subir-peso': { f: 'num', usa: [2], n: '2 a 3', nl: 'repeticiones que te sobran al terminar la serie',
      barras: [['Te sobran 5', 'El peso va liviano', .26], ['Te sobran 2 o 3', 'Es tu peso', .72, 'ok'], ['No llegas al mínimo', 'El peso va muy alto', 1, 'no']], pie: 'La barra es qué tan cerca estás de tu límite.' },
    'ent-06-entiende-rutina': { f: 'num', usa: [1], n: 'RIR 2', nl: 'paraste cuando te sobraban dos repeticiones',
      barras: [['RIR 5', 'Muy cómodo', .3], ['RIR 2', 'Exigente y con control', .78, 'ok'], ['RIR 0', 'No podías hacer otra', 1, 'no']], pie: 'La barra es qué tan cerca estás de tu límite.' },
    'ent-18-descanso-series': { f: 'num', usa: [1, 2], n: '2 a 3 min', nl: 'entre series de un ejercicio grande',
      barras: [['Pequeños', '1 a 2 min', .4], ['Grandes', '2 a 3 min', .6, 'ok'], ['Muy pesados', '3 a 5 min', 1]], tit: ['Grandes: sentadilla, peso muerto, press y remo pesados', 'Pequeños: bíceps, tríceps, elevaciones y máquinas'] },
    'nut-24-agua-y-sal': { f: 'num', usa: [2], n: '30 a 35 ml', nl: 'por cada kilo que pesas, al día, como punto de partida',
      barras: [['Si pesas 60 kg', '1,8 a 2,1 litros', .7, 'agua'], ['Si pesas 70 kg', '2,1 a 2,5 litros', .82, 'agua'], ['Si pesas 80 kg', '2,4 a 2,8 litros', .94, 'agua']] },
    'bie-27-semana-mala': { f: 'num', usa: [1], n: '2 días', nl: 'seguidos sin tu hábito: ese es el límite',
      barras: [['Faltas un día', 'No pasa nada', .33], ['Vuelves al siguiente', 'Sigues en ritmo', .66, 'ok'], ['Dos seguidos', 'Ahí se empieza a soltar', 1, 'no']] },
    // ── ¿Es verdad? ──
    'ent-02-crece-musculo': { f: 'mito', dato: ['10 a 20', 'series por músculo a la semana es lo que sí cuenta'] },
    'ent-03-lenguaje-rutina': { f: 'mito' },
    'bie-11-muevete-fuera': { f: 'mito', dato: ['+1.000', 'pasos sobre tu promedio es un buen primer escalón'] },
    'bie-25-estres-progreso': { f: 'mito' },
    // ── ¿Cuándo? ── (línea: [cuándo, qué, por qué])
    'bie-10-dormir-mejor': { f: 'tiempo', usa: [4], h: 'Tu día decide tu noche', tono: 'dia',
      linea: [['Al levantarte', 'La misma hora cada día', 'Es lo que más rinde y menos cuesta.'], ['En la mañana', '10 minutos de luz', 'Ya anclan tu reloj.'], ['En la tarde', 'El último café', 'Seis horas antes de dormir, o lo que puedas.'], ['En la noche', 'Cuarto oscuro', 'Suma, pero va de último.']] },
    'ent-12-fases-repeticion': { f: 'tiempo', usa: [1], h: 'Una repetición, por dentro',
      linea: [['Bajas en 2 a 3 segundos', 'Excéntrica', 'El músculo se alarga mientras frena el peso: bajar en la sentadilla, bajar la barra al pecho.'], ['Pausa de 1 a 2 segundos', 'Isométrica', 'Hace fuerza sin cambiar de largo, como en una plancha.'], ['Subes con decisión', 'Concéntrica', 'Se acorta y mueve el peso: subir de la sentadilla, empujar la barra.']] },
    'ent-17-calentamiento': { f: 'tiempo', usa: [1], h: 'Antes de tu primera serie',
      linea: [['3 a 5 minutos', 'Sube el pulso', 'Caminar rápido, bici, remo o saltar la cuerda.'], ['Dos o tres movimientos', 'Las articulaciones de hoy', 'Pierna: tobillo y cadera. Tren superior: hombro y columna torácica.'], ['Series de aproximación', 'El primer ejercicio, con poco peso', 'Subiendo hasta llegar al de trabajo.'], ['Ahora sí', 'Tu primera serie de trabajo', 'Llegas con tu fuerza completa.']] },
    'ent-19-semana-descarga': { f: 'tiempo', usa: [4], h: 'Dónde va la descarga',
      linea: [['De 4 a 8 semanas', 'Entrenas normal', 'La fatiga se acumula aunque no la notes.'], ['Una semana', 'Descarga', 'De 40 a 60 % menos series y más margen en cada una.'], ['La siguiente', 'Vuelves a tus pesos', 'Y suelen salir mejor.']] },
    'bie-26-ciclo-menstrual': { f: 'tiempo', usa: [1], h: 'Lo que puedes notar en cada fase',
      linea: [['Menstruación', 'Cansancio o cólicos', 'A algunas les pasa, a otras no.'], ['Después del sangrado', 'Más energía', 'Así se sienten muchas.'], ['Mitad del ciclo', 'Energía alta', 'También para muchas.'], ['Antes del sangrado', 'Más hambre o cansancio', 'Y retención de líquido, que mueve la báscula.']] },
    'nut-16-peso-sube-baja': { f: 'tiempo', usa: [3], h: 'Una semana cualquiera en la báscula',
      puntos: [['L', 70.4], ['M', 71.1, 'cena salada'], ['X', 70.6], ['J', 70.2], ['V', 70.9], ['S', 69.9], ['D', 70.1]], prom: 70.5, pie: 'El martes subió por una cena salada. La línea amarilla es el promedio de la semana: 70,5 kg.' },
  };
})();
