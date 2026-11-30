/* ═══════════════════════════════════════════════════════════════════════
   CÁPSULAS NUEVAS (30 nov) · los otros once temas
   ═══════════════════════════════════════════════════════════════════════
   Mismo formato que capsulas/nuevas.js: texto (historias), capa de coach
   (profundidad), «En 30 segundos», dos preguntas con lo que cree quien
   falla, y su entrada en la lista. Mientras Mauro las revisa, solo las ve
   él (soloCoach). Va DESPUÉS de capsulas/nuevas.js.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  var H = window.CAPSULAS_HISTORIAS = window.CAPSULAS_HISTORIAS || {};
  var X = window.CAPSULAS_PROFUNDIDAD = window.CAPSULAS_PROFUNDIDAD || {};
  var L = window.CAPSULAS_DATA = window.CAPSULAS_DATA || [];
  function nueva(c, h, x) {
    if (!L.some(function (y) { return y.id === c.id; })) {
      c.file = 'capsulas/portadas/' + c.id + '.jpg'; c.nuevo = true; c.soloCoach = true; L.push(c);
    }
    H[c.id] = h; X[c.id] = x;
  }

  nueva({ id: 'ent-17-calentamiento', cat: 'Entrenamiento', title: 'El calentamiento que sí sirve', nota: 'De 5 a 10 minutos que preparan la sesión sin cansarte.' }, {
    sub: 'De 5 a 10 minutos que preparan la sesión, no que te cansan.',
    pantallas: [
      { k: 'La idea', ico: 'pulso', h: 'Calentar es preparar lo que vas a usar, no cansarte antes de empezar.',
        p: 'Un buen calentamiento sube tu temperatura, despierta las articulaciones del ejercicio del día y te deja llegar a la primera serie de trabajo con tu fuerza completa.' },
      { k: 'Las dos partes', pasos: [
        { t: 'General · 3 a 5 minutos', d: 'algo suave que suba el pulso: caminar rápido, bici, remo o saltar la cuerda' },
        { t: 'Específico · las series de aproximación', d: 'el primer ejercicio del día con poco peso, subiendo hasta llegar al de trabajo' } ],
        p: 'La parte específica es la que más rinde: ensaya el movimiento exacto y le avisa a tu cuerpo lo que viene.' },
      { k: 'Series de aproximación · un ejemplo', filas: [
        { t: 'Serie 1', v: 'cerca del 40 % del peso de trabajo × 8 a 10' },
        { t: 'Serie 2', v: 'cerca del 60 % × 5' },
        { t: 'Serie 3', v: 'cerca del 80 % × 2 a 3' },
        { t: 'Después', v: 'tus series de trabajo' } ],
        p: 'Con 60 kg de trabajo: 25 kg × 10, 35 kg × 5 y 50 kg × 3. Pocas repeticiones a medida que sube el peso, para no gastar energía.' },
      { k: 'Movilidad · solo la que necesitas hoy', ico: 'ciclo', h: 'Dos o tres movimientos para las articulaciones del día.',
        p: 'Si hoy es pierna: tobillo y cadera. Si es tren superior: hombro y columna torácica. Movimientos activos, no estiramientos largos sostenidos.' },
      { k: 'Los estiramientos largos, mejor al final', ico: 'reloj', h: 'Sostener un estiramiento más de un minuto justo antes puede restarte fuerza.',
        p: 'Si te gusta estirar, hazlo al final o en otro momento del día. Estiramientos cortos, de menos de 30 segundos, dentro del calentamiento no causan problema.' },
      { k: 'Cómo lo aplicas', lista: [
        'Empieza con 3 a 5 minutos suaves hasta sentir el cuerpo tibio.',
        'Haz 2 o 3 series de aproximación en el primer ejercicio, subiendo el peso.',
        'En los siguientes ejercicios basta una serie liviana si el movimiento es nuevo.',
        'Si llegas tarde, recorta la parte general, nunca las aproximaciones.' ] },
      { regla: ['Calienta lo que vas a usar,', 'con el movimiento que vas a hacer.'],
        fuente: 'Fradkin et al. (2010), Journal of Strength and Conditioning Research · Behm et al. (2016), Applied Physiology, Nutrition, and Metabolism' },
    ] }, {
    logro: ['Calentar en 5 a 10 minutos sin cansarte.', 'Llegar a la primera serie con toda tu fuerza.'],
    tesuena: { cita: '«Hago 20 minutos de cardio para calentar y llego cansado a la sentadilla.»', p: 'Un calentamiento largo gasta la energía que necesitas para lo importante.' },
    criterio: '**Si tienes más de 40 años o una molestia vieja,** dale un par de minutos más a la parte general. **Si entrenas temprano o hace frío,** tu cuerpo tarda más en calentarse. **Si un ejercicio es nuevo,** una serie liviana extra para aprender el movimiento.',
    mito: { cree: 'Hay que estirar mucho antes de levantar.', real: 'Los estiramientos largos rinden mejor al final; antes van movimientos activos y series livianas.' },
    hoy: { t: 'En tu primer ejercicio, haz tres series de aproximación.', p: 'Sube el peso en cada una y haz pocas repeticiones: ensayas sin cansarte.' },
    caso: { q: 'Tu primer ejercicio es sentadilla con 60 kg. ¿Cómo calientas?', op: ['20 minutos de cardio y directo a 60 kg', '5 minutos suaves y series de 25, 35 y 50 kg con pocas repeticiones', 'Estiro las piernas 5 minutos y empiezo con 60 kg'], ok: 1, por: 'Pulso arriba en pocos minutos y aproximaciones: llegas preparado y sin cansarte.', err: ['Calienta de más y llega cansado', '', 'Cambia las aproximaciones por estiramientos largos'] },
    caso2: { q: 'Hoy entrenas tren superior. ¿Qué movilidad haces antes?', op: ['Tobillo y cadera, por si acaso', 'Hombro y columna torácica, con movimientos activos', 'Ninguna, solo cardio'], ok: 1, por: 'Movilidad de las articulaciones que vas a usar hoy, en movimiento.', err: ['Moviliza articulaciones que no va a usar', '', 'Se salta la preparación de las articulaciones del día'] },
    resumen: ['3 a 5 minutos suaves para subir el pulso.', 'Series de aproximación en el primer ejercicio: poco peso que va subiendo.', 'Los estiramientos largos, mejor al final.'],
    pregunta: '¿cuánto tiempo calientas hoy y qué haces?', sigue: 'ent-18-descanso-series',
  });

  nueva({ id: 'ent-18-descanso-series', cat: 'Entrenamiento', title: 'Cuánto descansar entre series', nota: 'Descansar bien también es parte del entrenamiento.' }, {
    sub: 'Descansar bien también es parte del entrenamiento.',
    pantallas: [
      { k: 'La idea', ico: 'reloj', h: 'El descanso decide cuánto rindes en la serie siguiente.',
        p: 'Si descansas poco, la siguiente serie sale con menos repeticiones o menos peso. Para ganar fuerza y músculo, descansar lo suficiente suele rendir más que apurarte.' },
      { k: 'Ejercicios grandes', ico: 'reloj', n: '2 a 3 min', nl: 'en sentadilla, peso muerto, press y remo pesados',
        p: 'Mueven mucho peso y muchos músculos: necesitan más tiempo para que la siguiente serie salga igual de bien. En series muy pesadas, hasta 3 a 5 minutos.' },
      { k: 'Ejercicios pequeños', ico: 'reloj', n: '1 a 2 min', nl: 'en aislamiento: bíceps, tríceps, elevaciones y máquinas',
        p: 'Trabajan un músculo pequeño y se recuperan antes. Aquí sí puedes acortar el descanso para ganar tiempo.' },
      { k: 'Cómo saber si descansaste suficiente', pasos: [
        { t: 'Tu respiración volvió a la normalidad', d: 'ya no jadeas' },
        { t: 'Sientes que puedes repetir la serie anterior', d: 'con el mismo peso y las mismas repeticiones' },
        { t: 'Tu técnica no se va a romper', d: 'llegas firme a la primera repetición' } ],
        p: 'Si al empezar todavía jadeas, dale 30 segundos más.' },
      { k: 'Si tienes poco tiempo', ico: 'rayo', h: 'Acorta el descanso solo en lo pequeño, o alterna ejercicios.',
        p: 'Puedes alternar dos ejercicios que no compitan, por ejemplo un empuje y una tracción, y descansar mientras haces el otro. Ahorras tiempo sin quitarle calidad a los grandes.' },
      { k: 'Cómo lo aplicas', lista: [
        'Usa el cronómetro: el descanso «a ojo» suele quedarse corto o pasarse.',
        '2 a 3 minutos en los ejercicios grandes, 1 a 2 en los pequeños.',
        'Si tu rutina dice un descanso, ese es el que te pido cumplir.',
        'Con poco tiempo, alterna ejercicios en vez de recortar el descanso de los grandes.' ] },
      { regla: ['Descansar no es perder tiempo:', 'es lo que deja salir bien la siguiente serie.'],
        fuente: 'Schoenfeld et al. (2016), Journal of Strength and Conditioning Research · Grgic et al. (2018), Sports Medicine' },
    ] }, {
    logro: ['Saber cuánto descansar en cada tipo de ejercicio.', 'Ahorrar tiempo sin restarle resultado a la sesión.'],
    tesuena: { cita: '«Descanso poco para sudar más y que el entreno valga.»', p: 'Sudar más no es más estímulo: si la siguiente serie sale peor, el músculo recibe menos trabajo.' },
    criterio: '**Si buscas fuerza,** descansa del lado largo: 3 minutos o más en lo pesado. **Si entrenas con poco tiempo,** recorta en lo pequeño y alterna ejercicios. **Si te mareas o te cuesta recuperar el aliento,** dale más descanso y avísame.',
    mito: { cree: 'Descansar menos siempre quema más grasa.', real: 'La grasa la decide tu balance de calorías; descansar poco en lo pesado solo te quita repeticiones.' },
    hoy: { t: 'Usa el cronómetro en tu próximo ejercicio grande.', p: 'Dos minutos y medio entre series. Nota si la segunda sale igual que la primera.' },
    caso: { q: 'En la sentadilla, tu segunda serie salió con 4 repeticiones menos que la primera, después de 60 segundos de descanso. ¿Qué cambias?', op: ['Nada: así sudo más', 'Descanso 2 a 3 minutos para que la siguiente salga igual', 'Bajo el peso a la mitad'], ok: 1, por: 'En un ejercicio grande, 60 segundos se quedan cortos: con más descanso la serie sale completa.', err: ['Prefiere sudar a rendir', '', 'Baja el peso en vez de descansar lo necesario'] },
    caso2: { q: 'Terminaste una serie de curl de bíceps. ¿Cuánto descansas?', op: ['5 minutos', '1 a 2 minutos', 'Nada'], ok: 1, por: 'Un músculo pequeño se recupera rápido: 1 a 2 minutos alcanzan.', err: ['Descansa de más en un ejercicio pequeño', '', 'No descansa nada entre series'] },
    resumen: ['En los ejercicios grandes, 2 a 3 minutos entre series.', 'En los pequeños, 1 a 2 minutos.', 'Con poco tiempo, alterna ejercicios en vez de recortar el descanso de los grandes.'],
    pregunta: '¿cuánto descansas hoy entre series, de verdad?', sigue: 'ent-05-orden-sesion',
  });

  nueva({ id: 'ent-19-semana-descarga', cat: 'Entrenamiento', title: 'La semana de descarga', nota: 'Bajar un poco a propósito para volver a subir.' }, {
    sub: 'Bajar un poco a propósito para volver a subir.',
    pantallas: [
      { k: 'La idea', ico: 'ciclo', h: 'Una semana más liviana deja que tu cuerpo asimile lo que entrenaste.',
        p: 'La fatiga se acumula semana a semana aunque no la notes. Bajar la carga de forma planeada la limpia, y después rindes mejor.' },
      { k: 'Qué cambia', cols: [
        { t: 'Semana normal', v: 'Tu volumen de siempre', d: 'series cerca del fallo' },
        { t: 'Descarga', v: '40 a 60 % menos series', d: 'más margen en cada serie', fuerte: true } ],
        p: 'Mismos ejercicios y misma técnica, con menos series y menos esfuerzo. No es dejar de entrenar.' },
      { k: 'Cada cuánto', ico: 'calendario', n: '4 a 8 semanas', nl: 'de entrenamiento suelen ir antes de una descarga',
        p: 'Depende de tu nivel, tu sueño y cuánto estrés tienes. Por eso la programo yo: tú solo la sigues cuando aparece en tu rutina.' },
      { k: 'Señales de que te hace falta', pasos: [
        { t: 'El peso de siempre se siente más pesado', d: 'varias sesiones seguidas' },
        { t: 'Llevas 2 o 3 semanas sin mejorar', d: 'aunque entrenas igual' },
        { t: 'Duermes peor o te cuesta recuperarte', d: 'llegas cansado al entreno' },
        { t: 'Molestias en las articulaciones o pocas ganas', d: 'más de lo normal' } ],
        p: 'Si reconoces varias, escríbeme: a veces conviene adelantar la descarga.' },
      { k: 'Después de la descarga', ico: 'escalera', h: 'Vuelves a tus pesos y suelen salir mejor.',
        p: 'Es normal sentirte más fuerte y con más ganas la semana siguiente. Ese es el objetivo.' },
      { k: 'Cómo lo aplicas', lista: [
        'Cuando tu rutina diga descarga, haz menos series, no menos técnica.',
        'Deja 3 o 4 repeticiones de margen en cada serie esa semana.',
        'No la conviertas en semana libre: moverte ayuda a recuperar.',
        'Si notas varias señales de fatiga, avísame antes de esperar a la descarga.' ] },
      { regla: ['Bajar a propósito', 'es parte de subir.'], fuente: 'Bell et al. (2023), Sports Medicine – Open' },
    ] }, {
    logro: ['Entender por qué a veces bajamos la carga.', 'Reconocer cuándo te hace falta descansar más.'],
    tesuena: { cita: '«Me toca semana de descarga y siento que pierdo el tiempo.»', p: 'Es al revés: esa semana convierte el trabajo acumulado en progreso.' },
    criterio: '**Si duermes mal o tienes una semana de mucho estrés,** puede que la adelantemos. **Si eres principiante,** suele hacer falta con menos frecuencia. **Si te sientes muy bien,** hazla igual: la fatiga no siempre se siente.',
    mito: { cree: 'Si bajo la carga una semana, pierdo lo que gané.', real: 'En una semana no se pierde fuerza ni músculo; se recupera la capacidad de seguir subiendo.' },
    hoy: { t: 'Revisa cómo llegas a tu entreno de hoy.', p: '¿El peso de siempre se siente más pesado? Si lleva así varias sesiones, cuéntamelo en la nota.' },
    caso: { q: 'Tu rutina dice semana de descarga. ¿Qué haces?', op: ['La salto y entreno normal: me siento bien', 'Mismos ejercicios, menos series y más margen', 'No entreno nada esa semana'], ok: 1, por: 'Descarga es menos volumen y menos esfuerzo, no dejar de entrenar ni ignorarla.', err: ['Se salta la descarga', '', 'Convierte la descarga en semana libre'] },
    caso2: { q: 'Llevas tres semanas sin mejorar, duermes peor y el peso de siempre se siente pesado. ¿Qué haces?', op: ['Subo el peso para forzar el progreso', 'Te escribo: puede que convenga adelantar la descarga', 'Entreno el doble'], ok: 1, por: 'Son señales de fatiga acumulada: a veces conviene descargar antes.', err: ['Responde a la fatiga con más carga', '', 'Responde a la fatiga entrenando más'] },
    resumen: ['La fatiga se acumula aunque no la notes; la descarga la limpia.', 'Mismos ejercicios, 40 a 60 % menos series y más margen.', 'Suele tocar cada 4 a 8 semanas; la programo yo.'],
    pregunta: '¿cómo te has sentido de energía en tus últimas sesiones?', sigue: 'ent-04-subir-peso',
  });

  nueva({ id: 'ent-20-cardio-y-pesas', cat: 'Entrenamiento', title: 'Cardio y pesas juntos', nota: 'Cuánto cardio suma, y en qué orden hacerlo.' }, {
    sub: 'Cuánto cardio suma, y en qué orden hacerlo.',
    pantallas: [
      { k: 'La idea', ico: 'pulso', h: 'El cardio y las pesas se llevan bien si los dosificas.',
        p: 'El cardio cuida tu corazón, tu recuperación y tu gasto del día. En cantidades razonables no le quita resultados a tus pesas.' },
      { k: 'La dosis', ico: 'calendario', n: '150 min', nl: 'a la semana de cardio moderado: la referencia para la salud',
        p: 'Moderado es poder hablar, pero no cantar. Puedes repartirlo en caminatas, bici o natación a lo largo de la semana.' },
      { k: 'El orden en el mismo día', cols: [
        { t: 'Pesas primero', v: 'Si tu prioridad es fuerza o músculo', d: 'el cardio va después', fuerte: true },
        { t: 'Cardio primero', v: 'Si preparas una carrera', d: 'las pesas van después' } ],
        p: 'Lo que haces primero sale con más energía. Un cardio suave de calentamiento no cuenta: ese sí va antes.' },
      { k: 'Cuándo sí estorba', ico: 'rayo', h: 'Mucho cardio intenso justo antes de entrenar pierna.',
        p: 'Correr fuerte o hacer intervalos antes de la sentadilla te quita fuerza en esa sesión. Si puedes, sepáralos varias horas o deja el cardio intenso para otro día.' },
      { k: 'El cardio más fácil de sostener', ico: 'huellas', h: 'Caminar.',
        p: 'No cansa las piernas para la siguiente sesión, se recupera rápido y lo puedes hacer todos los días. Por eso suele ser mi primera opción para sumar movimiento.' },
      { k: 'Cómo lo aplicas', lista: [
        'Si tu prioridad son las pesas, haz el cardio después o en otro momento.',
        'Los días de pierna, prefiere caminar o bici suave.',
        'El cardio intenso, mejor en otro día o con varias horas de diferencia.',
        'Sigue el cardio que te pongo en la rutina: ya está calculado con tus pesas.' ] },
      { regla: ['El cardio no te quita músculo:', 'lo que estorba es la dosis y el orden.'],
        fuente: 'Wilson et al. (2012), Journal of Strength and Conditioning Research · Organización Mundial de la Salud (2020), recomendaciones de actividad física' },
    ] }, {
    logro: ['Combinar cardio y pesas sin restarle a ninguno.', 'Saber qué hacer primero según tu objetivo.'],
    tesuena: { cita: '«Si hago cardio, ¿pierdo músculo?»', p: 'No en cantidades razonables. Lo que puede estorbar es mucho cardio intenso justo antes de las pesas.' },
    criterio: '**Si tu objetivo es bajar grasa,** el cardio ayuda, pero el balance de calorías manda. **Si preparas una carrera,** el orden cambia y lo ajustamos. **Si tienes poco tiempo,** prioriza las pesas y suma pasos en el día.',
    mito: { cree: 'El cardio se come el músculo.', real: 'Con dosis razonables y buena proteína, cardio y pesas se suman.' },
    hoy: { t: 'Mira tu semana: ¿cuántos minutos de cardio moderado llevas?', p: 'Súmalos. Si estás lejos de 150, una caminata de 20 minutos ya es un buen paso.' },
    caso: { q: 'Quieres ganar músculo y hoy tienes pesas y 30 minutos de bici. ¿En qué orden?', op: ['Bici fuerte primero y pesas después', 'Pesas primero y bici después', 'Da igual el orden'], ok: 1, por: 'Lo prioritario va primero, con toda la energía.', err: ['Pone el cardio intenso antes de su prioridad', '', 'No tiene en cuenta el orden'] },
    caso2: { q: 'Hoy toca sentadilla pesada. ¿Qué cardio haces antes?', op: ['Intervalos de carrera a tope', '5 minutos suaves para calentar', 'Una hora de bici'], ok: 1, por: 'Antes de pesas, solo un cardio suave de calentamiento: lo intenso te quita fuerza.', err: ['Hace cardio intenso antes de las pesas', '', 'Hace cardio largo antes de las pesas'] },
    resumen: ['El cardio no te quita músculo si lo dosificas.', 'La referencia es de 150 minutos moderados a la semana.', 'Si tu prioridad son las pesas, van primero; el cardio intenso, en otro momento.'],
    pregunta: '¿qué tipo de cardio disfrutas más?', sigue: 'bie-11-muevete-fuera',
  });

  nueva({ id: 'ent-21-poco-tiempo', cat: 'Entrenamiento', title: 'Poco tiempo o un día perdido', nota: 'Tu versión mínima, y cómo retomar si faltaste.' }, {
    sub: 'Tu versión mínima, y cómo retomar si faltaste.',
    pantallas: [
      { k: 'La idea', ico: 'calendario', h: 'Una sesión corta vale más que ninguna.',
        p: 'La constancia de muchas semanas pesa más que una sesión perfecta. Cuando el tiempo no alcanza, se recorta con criterio.' },
      { k: 'Si tienes la mitad del tiempo', pasos: [
        { t: 'Haz los dos o tres primeros ejercicios', d: 'son los grandes, los que más resultado dan' },
        { t: 'Con todas sus series', d: 'como siempre' },
        { t: 'Deja los últimos', d: 'para otro día, o sáltalos esta vez' } ],
        p: 'Se recorta por el final, nunca por el principio.' },
      { k: 'Si solo tienes 20 minutos', ico: 'reloj', n: '20 min', nl: 'alcanzan para lo esencial',
        p: 'Calentamiento corto, dos ejercicios grandes con 2 o 3 series cada uno, y listo. Si te pasa seguido, avísame: ajustamos la rutina a tu tiempo real.' },
      { k: 'Si te saltaste una sesión', cols: [
        { t: 'No la recuperes doble', v: 'Dos sesiones en un día', d: 'más cansancio, peor calidad' },
        { t: 'Retómala', v: 'La que faltó, en tu próximo día', d: 'y sigues el orden', fuerte: true } ],
        p: 'Haz la sesión que te faltó en tu próximo día disponible y sigue desde ahí. La semana se corre, no se pierde.' },
      { k: 'Si te saltaste una semana', ico: 'escalera', h: 'Vuelve con un poco menos de peso.',
        p: 'La primera sesión, algo menos de carga o una serie menos. En dos o tres sesiones estás donde estabas.' },
      { k: 'Cómo lo aplicas', lista: [
        'Con poco tiempo, haz los primeros ejercicios completos y recorta el final.',
        'No hagas dos sesiones el mismo día para ponerte al día.',
        'Retoma la sesión que faltó y sigue el orden.',
        'Si te pasa seguido, escríbeme y ajustamos tu rutina a tu semana real.' ] },
      { regla: ['Mejor poco que nada,', 'y mejor constante que perfecto.'] },
    ] }, {
    logro: ['Saber qué recortar cuando no te alcanza el tiempo.', 'Retomar después de faltar sin perder el ritmo.'],
    tesuena: { cita: '«Hoy solo tengo 25 minutos, mejor no voy.»', p: 'Veinticinco minutos bien usados mantienen tu progreso; no ir corta la racha.' },
    criterio: '**Si te falta tiempo casi todas las semanas,** la rutina no está medida para tu vida: la ajustamos. **Si faltaste por enfermedad,** vuelve más suave y avísame. **Si faltaste por un viaje,** una sesión con lo que tengas también cuenta.',
    mito: { cree: 'Si no puedo hacer toda la sesión, no vale la pena.', real: 'Los primeros ejercicios dan la mayor parte del resultado: una sesión corta sí cuenta.' },
    hoy: { t: 'Marca en tu rutina tus dos primeros ejercicios.', p: 'Esa es tu versión mínima para los días con poco tiempo.' },
    caso: { q: 'Te saltaste el entreno del martes. Hoy es miércoles y te tocaba otra rutina. ¿Qué haces?', op: ['Hago las dos hoy', 'Hago la del martes hoy y sigo el orden desde ahí', 'Me salto la del martes y sigo como si nada'], ok: 1, por: 'Retomas la que faltó y la semana se corre un día.', err: ['Intenta recuperar dos sesiones en un día', '', 'Se salta sesiones sin retomarlas'] },
    caso2: { q: 'Hoy tienes 30 minutos y tu sesión tiene 6 ejercicios. ¿Qué haces?', op: ['Los 6 con una sola serie cada uno', 'Los dos o tres primeros con todas sus series', 'Solo los de brazos, que son rápidos'], ok: 1, por: 'Los primeros son los grandes: completos dan la mayor parte del resultado.', err: ['Reparte un poco de todo en vez de priorizar', '', 'Elige lo fácil en vez de lo prioritario'] },
    resumen: ['Una sesión corta vale más que ninguna.', 'Con poco tiempo, haz los primeros ejercicios completos y recorta el final.', 'Si faltaste, retoma la sesión que te tocaba; nunca dos el mismo día.'],
    pregunta: '¿cuánto tiempo real tienes para entrenar en una semana normal?', sigue: 'bie-27-semana-mala',
  });

  nueva({ id: 'nut-22-comer-fuera', cat: 'Nutrición', title: 'Comer fuera y fines de semana', nota: 'Disfrutar sin borrar lo que hiciste en la semana.' }, {
    sub: 'Disfrutar sin borrar lo que hiciste en la semana.',
    pantallas: [
      { k: 'La idea', ico: 'plato', h: 'Una comida libre no arruina tu semana. Tres días sin plan, sí.',
        p: 'Del viernes en la noche al domingo pasa casi la mitad de tus comidas. Lo que pase ahí cuenta tanto como lo de lunes a jueves.' },
      { k: 'Por qué el fin de semana pesa', ico: 'calendario', n: '≈ 40 %', nl: 'de tus comidas de la semana son de viernes en la noche a domingo',
        p: 'Si de lunes a jueves llevas un pequeño déficit, un fin de semana muy por encima puede borrarlo entero. No hace falta comer perfecto: hace falta no perder el norte.' },
      { k: 'En el restaurante', pasos: [
        { t: 'Elige primero la proteína', d: 'pollo, pescado, carne, huevo' },
        { t: 'Pide verdura o ensalada de acompañante', d: 'que llene medio plato' },
        { t: 'Un carbohidrato, no tres', d: 'pan, arroz o papa: elige uno' },
        { t: 'Salsas y fritos, aparte o en poca cantidad', d: 'suman más de lo que parece' } ],
        p: 'Con el plato y la mano de «Comer bien sin pesar» calculas sin báscula.' },
      { k: 'El alcohol', ico: 'gota', h: 'Suma calorías y abre el apetito.',
        p: 'Cada trago tiene calorías y además baja el control sobre lo que comes después. No hace falta eliminarlo: decide antes cuántos y alterna con agua.' },
      { k: 'Un plan sencillo', cols: [
        { t: 'Se planea', v: 'Una comida libre', d: 'la disfrutas sin culpa', fuerte: true },
        { t: 'Se evita', v: 'Tres días libres', d: 'el fin de semana entero' } ],
        p: 'Una comida libre y el resto del fin de semana como tu semana normal. Si una comida se pasó, la siguiente vuelve a lo de siempre, sin compensar con ayunos.' },
      { k: 'Cómo lo aplicas', lista: [
        'Decide antes qué comida del fin de semana va a ser la libre.',
        'En el restaurante, proteína primero y verdura de acompañante.',
        'Si vas a tomar, decide cuántos y alterna con agua.',
        'Si te pasaste, vuelve a tu plan en la siguiente comida: no compenses sin comer.' ] },
      { regla: ['Disfruta una comida,', 'no el fin de semana entero.'] },
    ] }, {
    logro: ['Comer fuera sin perder lo que hiciste en la semana.', 'Disfrutar el fin de semana con un plan.'],
    tesuena: { cita: '«De lunes a viernes voy perfecto y el lunes peso lo mismo.»', p: 'El fin de semana suele explicar por qué la semana no se nota.' },
    criterio: '**Si tu objetivo es bajar grasa,** una comida libre a la semana suele ser el punto justo. **Si estás en mantenimiento,** hay más margen. **Si el fin de semana te genera ansiedad,** no lo resolvemos prohibiendo: lo planeamos juntos.',
    mito: { cree: 'Si me pasé el sábado, el domingo no como para compensar.', real: 'Saltarte comidas suele terminar en más hambre y otro exceso: lo mejor es volver al plan en la siguiente comida.' },
    hoy: { t: 'Piensa en tu próximo fin de semana.', p: '¿Qué comida va a ser la libre? Decidirlo antes hace que el resto sea fácil.' },
    caso: { q: 'El sábado en la noche comiste de más en una fiesta. ¿Qué haces el domingo?', op: ['No como nada hasta la noche', 'Vuelvo a mi plan normal desde el desayuno', 'Ya se dañó la semana: sigo comiendo libre'], ok: 1, por: 'Una comida no arruina nada; volver al plan es lo que lo protege.', err: ['Compensa dejando de comer', '', 'Cree que un exceso arruina la semana'] },
    caso2: { q: 'En el restaurante te ofrecen pan, arroz y papa con tu pollo. ¿Qué haces?', op: ['Como de los tres', 'Elijo uno y pido verdura', 'Dejo el pollo'], ok: 1, por: 'Un carbohidrato y verdura: comes rico sin triplicar las calorías.', err: ['Acumula varios carbohidratos', '', 'Recorta la proteína en vez del carbohidrato'] },
    resumen: ['Casi el 40 % de tus comidas son del fin de semana: cuentan.', 'En el restaurante: proteína primero, verdura y un solo carbohidrato.', 'Una comida libre, no el fin de semana entero; si te pasas, vuelve al plan en la siguiente.'],
    pregunta: '¿qué es lo que más se te complica del fin de semana?', sigue: 'nut-09-comer-sin-pesar',
  });

  nueva({ id: 'nut-23-hambre-saciedad', cat: 'Nutrición', title: 'Hambre y saciedad', nota: 'Comer tus calorías y quedar satisfecho.' }, {
    sub: 'Comer tus calorías y quedar satisfecho.',
    pantallas: [
      { k: 'La idea', ico: 'plato', h: 'Con las mismas calorías puedes quedar con hambre o satisfecho.',
        p: 'Depende de qué comes. Algunos alimentos llenan mucho por pocas calorías y otros al revés. Elegir bien hace que tu plan se sostenga.' },
      { k: 'Lo que más llena', pasos: [
        { t: 'Proteína', d: 'es el macro que más sacia' },
        { t: 'Fibra', d: 'verduras, frutas, legumbres y granos integrales' },
        { t: 'Volumen y agua', d: 'mucha cantidad por pocas calorías: verduras, frutas, sopas' },
        { t: 'Comida poco procesada', d: 'se mastica más y se come más despacio' } ] },
      { k: 'Las mismas calorías', cols: [
        { t: '500 kcal de galletas', v: 'Un paquete pequeño', d: 'en una hora tienes hambre' },
        { t: '500 kcal de comida', v: 'Pollo, arroz, verduras y una fruta', d: 'te llena por horas', fuerte: true } ] },
      { k: 'Hambre real o antojo', ico: 'pulso', h: 'El hambre real llega de a poco y cualquier comida te sirve.',
        p: 'El antojo llega de golpe y pide algo específico, casi siempre dulce o salado. Un vaso de agua y esperar diez minutos ayuda a distinguirlos.' },
      { k: 'El sueño también cuenta', ico: 'luna', h: 'Dormir poco sube el hambre.',
        p: 'Con poco sueño tu cuerpo pide más comida, y más calórica. Si una semana tienes más hambre, mira primero cómo dormiste.' },
      { k: 'Cómo lo aplicas', lista: [
        'Pon proteína en cada comida.',
        'Llena la mitad del plato con verdura.',
        'Come despacio: la señal de lleno tarda unos 20 minutos.',
        'Ten a mano fruta o yogur para el hambre entre comidas.' ] },
      { regla: ['No se trata de comer menos,', 'sino de elegir lo que más te llena.'],
        fuente: 'Holt et al. (1995), European Journal of Clinical Nutrition · Rolls (2009), Physiology & Behavior' },
    ] }, {
    logro: ['Comer tus calorías sin quedarte con hambre.', 'Distinguir hambre real de antojo.'],
    tesuena: { cita: '«Estoy en mis calorías pero me la paso con hambre.»', p: 'Muchas veces no es la cantidad: es qué tan poco te llena lo que eliges.' },
    criterio: '**Si tienes hambre en la tarde,** sube la proteína del almuerzo. **Si tienes hambre en la noche,** revisa si comiste suficiente durante el día. **Si el hambre es constante y fuerte,** escríbeme: puede que tu déficit sea muy grande.',
    mito: { cree: 'Tener hambre todo el día es parte de bajar grasa.', real: 'Un poco de hambre es normal; hambre constante suele indicar un déficit muy grande o comidas que llenan poco.' },
    hoy: { t: 'En tu próxima comida, empieza por la verdura y la proteína.', p: 'Come despacio y nota si quedas lleno con menos.' },
    caso: { q: 'Siempre tienes hambre a las 4 de la tarde. ¿Qué ajustas primero?', op: ['Tomo café para quitarme el hambre', 'Sumo proteína y verdura al almuerzo', 'Me aguanto hasta la cena'], ok: 1, por: 'Un almuerzo con más proteína y fibra te sostiene hasta la tarde.', err: ['Tapa el hambre en vez de resolverla', '', 'Cree que aguantar el hambre es la solución'] },
    caso2: { q: 'Tienes 200 kcal para una merienda. ¿Qué te llena más?', op: ['Un chocolate pequeño', 'Un yogur griego con una fruta', 'Una gaseosa'], ok: 1, por: 'Proteína y fibra: más volumen y más saciedad por las mismas calorías.', err: ['Elige lo que menos llena', '', 'Toma calorías líquidas que no llenan'] },
    resumen: ['Con las mismas calorías puedes quedar con hambre o satisfecho.', 'Proteína, fibra y volumen son lo que más llena.', 'El antojo llega de golpe; el hambre real, de a poco.'],
    pregunta: '¿en qué momento del día te da más hambre?', sigue: 'nut-07-cada-macro',
  });

  nueva({ id: 'nut-24-agua-y-sal', cat: 'Nutrición', title: 'Agua y sal cuando entrenas', nota: 'Hidratarte bien sin complicarte.' }, {
    sub: 'Hidratarte bien sin complicarte.',
    pantallas: [
      { k: 'La idea', ico: 'gota', h: 'Un poco de deshidratación ya se nota en el entreno.',
        p: 'Perder alrededor del 2 % de tu peso en agua puede bajar tu rendimiento y hacerte sentir más cansado. No hace falta medirlo todo: hace falta llegar hidratado.' },
      { k: 'La señal más simple', ico: 'gota', h: 'El color de tu orina.',
        p: 'Amarillo claro: vas bien. Amarillo oscuro: te falta agua. Si casi no vas al baño en la mañana, también es una señal.' },
      { k: 'Cuánto tomar', ico: 'gota', n: '30 a 35 ml', nl: 'por kilo de peso al día, como punto de partida',
        p: 'Para 70 kg, unos 2 a 2,5 litros, contando lo que viene en la comida. Más si hace calor o sudas mucho.' },
      { k: 'Alrededor del entreno', pasos: [
        { t: 'Antes', d: 'uno o dos vasos en las dos horas previas' },
        { t: 'Durante', d: 'sorbos según tu sed; con calor o sesiones de más de una hora, de forma regular' },
        { t: 'Después', d: 'repón lo que sudaste hasta que tu orina vuelva a amarillo claro' } ] },
      { k: 'La sal', ico: 'gota', h: 'Si sudas mucho, también pierdes sal.', fijo: true,
        p: 'En sesiones largas o con mucho calor, una comida con sal o una bebida con electrolitos ayuda a recuperar. En un entreno normal de una hora, el agua alcanza. Si tienes presión alta o un problema del riñón, consulta con tu médico antes de sumar sal.' },
      { k: 'Cómo lo aplicas', lista: [
        'Lleva una botella al entreno y tómala durante la sesión.',
        'Usa el color de tu orina como guía diaria.',
        'Con calor o mucho sudor, suma sal en la comida o electrolitos.',
        'Si tienes presión alta o un problema del riñón, sigue lo que te indique tu médico.' ] },
      { regla: ['Llega hidratado,', 'y deja que la sed y el color te guíen.'],
        fuente: 'Sawka et al. (2007), American College of Sports Medicine, Exercise and Fluid Replacement · EFSA (2010), Dietary Reference Values for Water' },
    ] }, {
    logro: ['Hidratarte bien sin contar cada vaso.', 'Saber cuándo sumar sal.'],
    tesuena: { cita: '«Me mareo o me duele la cabeza en mitad del entreno.»', p: 'Muchas veces es agua o comida que faltó antes. Revisa cómo llegaste.' },
    criterio: '**Si entrenas en la mañana,** toma agua apenas despiertes. **Si entrenas con mucho calor,** suma electrolitos. **Si tienes presión alta o un problema del riñón,** la sal y el agua las define tu médico.',
    mito: { cree: 'Mientras más agua, mejor.', real: 'El exceso también es un problema: guíate por la sed y el color de la orina.' },
    hoy: { t: 'Mira el color de tu orina hoy.', p: 'Si está oscuro, suma dos vasos de agua antes de entrenar.' },
    caso: { q: 'Entrenas 90 minutos con calor y sudas muchísimo. ¿Qué tomas?', op: ['Nada, para no ir al baño', 'Agua durante la sesión y algo con sal o electrolitos después', 'Solo café'], ok: 1, por: 'Con mucho sudor pierdes agua y sal: repón las dos.', err: ['No se hidrata durante el entreno', '', 'Usa café en vez de hidratarse'] },
    caso2: { q: 'Antes de entrenar, tu orina está amarillo oscuro. ¿Qué significa?', op: ['Que estoy bien hidratado', 'Que me falta agua', 'Que tomé demasiada agua'], ok: 1, por: 'Amarillo oscuro indica que te falta agua: toma un par de vasos.', err: ['No reconoce la señal de deshidratación', '', 'Interpreta al revés el color'] },
    resumen: ['Un poco de deshidratación ya baja tu rendimiento.', 'Orina amarillo claro: vas bien.', 'Con calor o mucho sudor, repón también la sal.'],
    pregunta: '¿cuánta agua tomas en un día normal?', sigue: 'nut-16-peso-sube-baja',
  });

  nueva({ id: 'bie-25-estres-progreso', cat: 'Bienestar general', title: 'Estrés y progreso', nota: 'Por qué las semanas difíciles se notan en el entreno.' }, {
    sub: 'Por qué las semanas difíciles se notan en el entreno.',
    pantallas: [
      { k: 'La idea', ico: 'pulso', h: 'Tu cuerpo no separa el estrés del trabajo del estrés del entreno.',
        p: 'Todo sale de la misma reserva. En una semana pesada de trabajo, familia o sueño, tienes menos para recuperarte del entrenamiento.' },
      { k: 'Lo que notas', pasos: [
        { t: 'Menos fuerza o menos ganas', d: 'el peso de siempre pesa más' },
        { t: 'Más hambre o antojos', d: 'sobre todo de lo dulce y salado' },
        { t: 'Duermes peor', d: 'te cuesta dormir o te despiertas' },
        { t: 'Más molestias o cansancio', d: 'tardas más en recuperarte' } ] },
      { k: 'No es falta de disciplina', ico: 'capas', h: 'Es información para ajustar.',
        p: 'Si una semana entrenas peor, mirar tu estrés y tu sueño suele explicar más que cambiar la rutina.' },
      { k: 'Qué ajustar esas semanas', cols: [
        { t: 'Se mantiene', v: 'Ir al entreno', d: 'aunque sea más corto', fuerte: true },
        { t: 'Se baja', v: 'El esfuerzo', d: 'más margen en cada serie' } ],
        p: 'Ir y hacer una versión más liviana protege tu constancia, que es lo que más pesa en el largo plazo.' },
      { k: 'Lo que ayuda a bajarlo', pasos: [
        { t: 'Caminar al aire libre', d: 'aunque sean 15 minutos' },
        { t: 'Dormir a horas parecidas', d: 'la palanca más barata' },
        { t: 'Respirar lento unos minutos', d: 'exhalar más largo de lo que inhalas' },
        { t: 'Hablarlo', d: 'también conmigo' } ] },
      { k: 'Cómo lo aplicas', lista: [
        'En semanas difíciles, ve al entreno aunque sea en su versión corta.',
        'Deja más margen en las series si te sientes sin energía.',
        'Cuida el sueño antes que cualquier otra cosa.',
        'Si el estrés se mantiene, cuéntame: ajustamos la rutina a tu momento.' ] },
      { regla: ['En las semanas difíciles,', 'lo importante es no soltar el hábito.'],
        fuente: 'Stults-Kolehmainen y Bartholomew (2012), Medicine & Science in Sports & Exercise' },
    ] }, {
    logro: ['Entender por qué el estrés frena tu progreso.', 'Saber cómo entrenar en semanas difíciles.'],
    tesuena: { cita: '«Esta semana todo me pesa y no levanto lo de siempre.»', p: 'No es que hayas retrocedido: tu cuerpo está atendiendo otras cargas.' },
    criterio: '**Si el estrés es puntual,** mantén el hábito con una versión más liviana. **Si dura semanas,** ajustamos el volumen. **Si sientes ansiedad o tristeza que no se va,** busca apoyo de un profesional de salud mental: también es cuidar tu salud.',
    mito: { cree: 'Si no rindo, es porque no me esfuerzo lo suficiente.', real: 'El estrés y el sueño cambian lo que puedes rendir; ajustar es inteligente, no débil.' },
    hoy: { t: 'Califica tu estrés de esta semana del 1 al 10.', p: 'Anótalo en la nota de tu entreno: me ayuda a leer tus números.' },
    caso: { q: 'Semana de cierre en el trabajo y duermes 5 horas. ¿Qué haces con el entreno?', op: ['Lo cancelo toda la semana', 'Voy, con una versión más corta y más margen', 'Entreno más duro para descargar el estrés'], ok: 1, por: 'Mantienes el hábito y le das al cuerpo lo que puede recuperar.', err: ['Suelta el hábito en semanas difíciles', '', 'Suma carga cuando el cuerpo recupera menos'] },
    caso2: { q: 'Esta semana levantas menos que la anterior y estás con mucho estrés. ¿Qué concluyes?', op: ['Retrocedí: la rutina no sirve', 'Es normal: el estrés baja lo que puedo rendir', 'Debo entrenar el doble'], ok: 1, por: 'Una semana floja con estrés alto no es retroceso: es la carga total.', err: ['Culpa a la rutina de una semana floja', '', 'Responde al bajón con más volumen'] },
    resumen: ['El estrés del día y el del entreno salen de la misma reserva.', 'En semanas difíciles, entrena más corto y con más margen, pero entrena.', 'Cuida el sueño primero: es lo que más ayuda a recuperar.'],
    pregunta: '¿qué es lo que más te está estresando en esta época?', sigue: 'bie-10-dormir-mejor',
  });

  nueva({ id: 'bie-26-ciclo-menstrual', cat: 'Bienestar general', title: 'Entrenar con tu ciclo menstrual', nota: 'Escucha tu cuerpo, sin dejar de entrenar.' }, {
    sub: 'Escucha tu cuerpo, sin dejar de entrenar.',
    pantallas: [
      { k: 'La idea', ico: 'calendario', h: 'Puedes entrenar en todas las fases de tu ciclo.',
        p: 'Las diferencias de rendimiento entre fases suelen ser pequeñas. Lo que más cambia de una mujer a otra son los síntomas: por eso se ajusta a ti, no a una regla general.' },
      { k: 'Las fases, en simple', filas: [
        { t: 'Menstruación', v: 'puede haber cansancio o cólicos' },
        { t: 'Después del sangrado', v: 'muchas se sienten con más energía' },
        { t: 'Mitad del ciclo', v: 'energía alta para muchas' },
        { t: 'Antes del sangrado', v: 'más hambre, retención de líquido o cansancio' } ],
        p: 'Cada ciclo es distinto: lo que importa es tu propio patrón.' },
      { k: 'Lo que dicen los estudios', ico: 'libro', h: 'El efecto de la fase en la fuerza es pequeño.',
        p: 'En promedio, el rendimiento cambia poco entre fases. Lo que sí marca la diferencia son tus síntomas de ese día: si te sientes bien, entrena normal.' },
      { k: 'Si tienes síntomas', pasos: [
        { t: 'Cólicos o dolor', d: 'moverte suave suele aliviar; baja la intensidad si hace falta' },
        { t: 'Cansancio', d: 'deja más margen en las series ese día' },
        { t: 'Hinchazón', d: 'es agua: se va sola, y también mueve la báscula' } ],
        fijo: true, p: 'Si el dolor es muy fuerte o tu ciclo cambia mucho, consulta a tu médico.' },
      { k: 'La báscula', ico: 'balanza', h: 'En los días previos es normal pesar más.',
        p: 'La retención de líquido puede sumar uno o dos kilos que se van solos. Compara tu peso con el mismo momento del ciclo anterior.' },
      { k: 'Cómo lo aplicas', lista: [
        'Anota en qué día de tu ciclo estás: en unas semanas verás tu patrón.',
        'Si te sientes bien, entrena normal en cualquier fase.',
        'Con síntomas, baja la intensidad en vez de saltarte la sesión.',
        'Si el dolor es muy fuerte o tu ciclo cambia mucho, consulta a tu médico.' ] },
      { regla: ['Tu ciclo no te impide entrenar:', 'te dice cómo ajustar el día.'],
        fuente: 'McNulty et al. (2020), Sports Medicine · Colenso-Semple et al. (2023), Frontiers in Sports and Active Living' },
    ] }, {
    logro: ['Entrenar bien en todas las fases de tu ciclo.', 'Ajustar el día según tus síntomas, no según una regla.'],
    tesuena: { cita: '«Cuando me llega el periodo no entreno en toda la semana.»', p: 'Muchas mujeres entrenan bien esos días; con síntomas, una versión más suave también suma.' },
    criterio: '**Si usas anticonceptivos hormonales,** las fases cambian o se aplanan: guíate por cómo te sientes. **Si tu dolor es fuerte o tu ciclo es muy irregular,** consulta a tu médico. **Si quieres,** cuéntame tus días y ajusto la rutina.',
    mito: { cree: 'Durante el periodo no se debe entrenar.', real: 'Se puede entrenar en todas las fases; con síntomas, se ajusta la intensidad.' },
    hoy: { t: 'Anota en qué día de tu ciclo estás.', p: 'En unas semanas tendrás tu propio patrón de energía.' },
    caso: { q: 'Estás en el segundo día de tu periodo, con cólicos leves. ¿Qué haces?', op: ['No entreno esta semana', 'Entreno con menos intensidad y veo cómo me siento', 'Entreno al máximo para olvidarme del dolor'], ok: 1, por: 'Moverte suave suele aliviar, y bajas la intensidad si hace falta.', err: ['Cree que el periodo impide entrenar', '', 'Ignora los síntomas'] },
    caso2: { q: 'La semana antes de tu periodo pesas 1,5 kg más. ¿Qué pasó?', op: ['Gané grasa', 'Es retención de líquido: se va sola', 'Debo comer menos'], ok: 1, por: 'Es agua de esa fase: compara con el mismo momento del ciclo anterior.', err: ['Confunde retención de líquido con grasa', '', 'Responde a la retención comiendo menos'] },
    resumen: ['Puedes entrenar en todas las fases de tu ciclo.', 'El efecto de la fase en la fuerza es pequeño: tus síntomas mandan.', 'Antes del periodo es normal pesar más por retención de líquido.'],
    pregunta: '¿notas cambios de energía durante tu ciclo?', sigue: 'nut-16-peso-sube-baja',
  });

  nueva({ id: 'bie-27-semana-mala', cat: 'Bienestar general', title: 'La semana mala', nota: 'Qué hacer cuando todo sale mal, para no abandonar.' }, {
    sub: 'Qué hacer cuando todo sale mal, para no abandonar.',
    pantallas: [
      { k: 'La idea', ico: 'escalera', h: 'Todos tienen semanas malas. Lo que cambia el resultado es cómo vuelves.',
        p: 'Una semana sin entrenar o comiendo distinto no borra meses de trabajo. Lo que sí los borra es convertirla en un mes.' },
      { k: 'La regla de los dos días', ico: 'calendario', n: '2 días', nl: 'seguidos sin tu hábito: ese es el límite',
        p: 'Puedes faltar un día; evita que sean dos seguidos. Esa sola regla sostiene más que cualquier motivación.' },
      { k: 'Tu versión mínima', pasos: [
        { t: 'Entreno', d: 'los dos primeros ejercicios' },
        { t: 'Comida', d: 'proteína en cada comida' },
        { t: 'Movimiento', d: 'una caminata de 15 minutos' },
        { t: 'Registro', d: 'anota aunque sea una comida' } ],
        p: 'En una semana mala no buscas progresar: buscas no soltar. Con esto basta.' },
      { k: 'Sin culpa, con datos', ico: 'libro', h: 'Anota qué pasó, no te castigues.',
        p: 'Viaje, trabajo, enfermedad o ánimo: saber qué te sacó te ayuda a prepararte la próxima vez.' },
      { k: 'Vuelve con lo de siempre', ico: 'ciclo', h: 'Sin compensar.',
        p: 'No hace falta entrenar el doble ni comer de menos para «pagar» la semana. Vuelves a tu plan normal en la siguiente comida y en la siguiente sesión.' },
      { k: 'Cómo lo aplicas', lista: [
        'Si faltaste un día, que no sean dos seguidos.',
        'En una semana difícil, haz tu versión mínima.',
        'No compenses: vuelve al plan normal.',
        'Escríbeme: te ayudo a armar tu semana de regreso.' ] },
      { regla: ['Lo que importa no es no caerse,', 'es volver rápido.'], fuente: 'Lally et al. (2010), European Journal of Social Psychology' },
    ] }, {
    logro: ['Atravesar una semana difícil sin abandonar.', 'Volver a tu plan sin culpa ni compensaciones.'],
    tesuena: { cita: '«Ya me salí de todo, mejor empiezo el lunes.»', p: 'Esperar al lunes convierte un mal día en una mala semana. La siguiente comida ya es un buen comienzo.' },
    criterio: '**Si la semana mala se repite seguido,** tu plan pide más de lo que tu vida da hoy: lo ajustamos. **Si fue por enfermedad,** vuelve más suave. **Si es tu ánimo,** cuéntamelo: lo tomamos en cuenta.',
    mito: { cree: 'Si fallé, tengo que empezar de cero el lunes.', real: 'No hay que empezar de cero: retomas en la siguiente comida o sesión.' },
    hoy: { t: 'Escribe tu versión mínima.', p: 'Dos ejercicios, proteína en cada comida y una caminata. Tenla lista para cuando la necesites.' },
    caso: { q: 'Llevas 4 días sin entrenar y comiendo fuera de tu plan. Es jueves. ¿Qué haces?', op: ['Espero al lunes para empezar bien', 'Hoy hago mi versión mínima y vuelvo al plan en la siguiente comida', 'Mañana entreno doble para compensar'], ok: 1, por: 'Retomas hoy, sin esperar y sin compensar.', err: ['Espera al lunes para retomar', '', 'Intenta compensar con el doble'] },
    caso2: { q: 'Faltaste el lunes al entreno. ¿Qué es lo más importante?', op: ['Que no falte también el martes', 'Compensar con dos sesiones el miércoles', 'Sentirme culpable para no repetirlo'], ok: 0, por: 'La regla de los dos días: que un fallo no se convierta en dos.', err: ['', 'Intenta compensar con sesiones dobles', 'Usa la culpa en vez de un plan'] },
    resumen: ['Una semana mala no borra meses de trabajo; un mes sí.', 'Que no sean dos días seguidos sin tu hábito.', 'Vuelve con tu versión mínima, sin culpa y sin compensar.'],
    pregunta: '¿qué suele sacarte de tu rutina?', sigue: 'ent-21-poco-tiempo',
  });

  // Mientras Mauro las revisa, solo las ve él (igual que en nuevas.js).
  var nombre = '';
  try { nombre = (JSON.parse(localStorage.getItem('em_client') || 'null') || {}).name || ''; } catch (e) {}
  if (!nombre) try { nombre = new URLSearchParams(location.search).get('mt_name') || ''; } catch (e) {}
  var esCoach = /^mauro moron\b/.test(String(nombre).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim());
  if (!esCoach) for (var i = L.length - 1; i >= 0; i--) if (L[i] && L[i].soloCoach) L.splice(i, 1);
})();
