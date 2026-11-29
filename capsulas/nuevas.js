/* ═══════════════════════════════════════════════════════════════════════
   CÁPSULAS NUEVAS (29 nov) · cinco temas + lo que suma el formato nuevo
   ═══════════════════════════════════════════════════════════════════════

   1. Cinco cápsulas nuevas: su texto (historias), su capa de coach
      (profundidad) y su entrada en la lista. Mientras Mauro las revisa,
      SOLO las ve él (soloCoach): a los clientes no les aparecen.

   2. Para las 16 cápsulas:
        resumen · «En 30 segundos»: las 3 ideas que se lleva, arriba.
        caso2   · una segunda pregunta de situación, a mitad de la lectura.
        err     · en cada pregunta, qué cree quien elige cada opción
                  equivocada (lo que el coach ve en el CRM si falla).

   Va DESPUÉS de capsulas.js, historias.js y profundidad.js.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  var H = window.CAPSULAS_HISTORIAS = window.CAPSULAS_HISTORIAS || {};
  var X = window.CAPSULAS_PROFUNDIDAD = window.CAPSULAS_PROFUNDIDAD || {};
  var L = window.CAPSULAS_DATA = window.CAPSULAS_DATA || [];

  // ── Las cinco nuevas: la lista ───────────────────────────────────────
  var NUEVAS = [
    { id: 'ent-12-fases-repeticion', cat: 'Entrenamiento', title: 'Las tres fases de cada repetición',
      nota: 'Excéntrica, isométrica y concéntrica: bajar, sostener y subir.', tag: 'Para leer el tempo de tu rutina' },
    { id: 'ent-13-dolor-bueno-malo', cat: 'Entrenamiento', title: 'Dolor bueno y dolor malo',
      nota: 'Cuándo seguir, cuándo ajustar y cuándo avisarme.', tag: 'Para entrenar sin lesionarte' },
    { id: 'ent-14-respirar-al-levantar', cat: 'Entrenamiento', title: 'Respira y aprieta al levantar',
      nota: 'El abdomen firme protege tu espalda y te deja mover más.' },
    { id: 'ent-15-graba-tu-video', cat: 'Entrenamiento', title: 'Graba tu video para que te corrija',
      nota: 'Ángulo, distancia y qué tiene que verse.' },
    { id: 'nut-16-peso-sube-baja', cat: 'Nutrición', title: 'Por qué tu peso sube y baja',
      nota: 'Lee la tendencia, no el número del día.', tag: 'Para no asustarte con la báscula' },
  ];
  NUEVAS.forEach(function (c) {
    if (L.some(function (y) { return y.id === c.id; })) return;
    c.file = 'capsulas/portadas/' + c.id + '.jpg';
    c.nuevo = true; c.soloCoach = true;
    L.push(c);
  });

  // ── Los textos ───────────────────────────────────────────────────────
  H['ent-12-fases-repeticion'] = {
    sub: 'Bajar, sostener y subir: las tres cuentan.',
    pantallas: [
      { k: 'La idea', ico: 'flechas', h: 'Cada repetición tiene tres fases, y las tres trabajan.',
        p: 'Excéntrica, isométrica y concéntrica. Saber cuál es cuál te deja leer el tempo de tu rutina y sacarle más a cada serie con el mismo peso.' },
      { k: 'Las tres fases', pasos: [
        { t: 'Excéntrica · bajar', d: 'el músculo se alarga mientras frena el peso (bajar en la sentadilla, bajar la barra al pecho)' },
        { t: 'Isométrica · sostener', d: 'el músculo hace fuerza sin cambiar de largo (una pausa abajo, una plancha)' },
        { t: 'Concéntrica · subir', d: 'el músculo se acorta y mueve el peso (subir de la sentadilla, empujar la barra)' } ],
        p: 'En casi todos los ejercicios el orden es el mismo: bajas, pausa y subes. En el peso muerto y en el remo se empieza subiendo.' },
      { k: 'Excéntrica · la bajada también construye', ico: 'flechas', n: '20 a 50 %', nl: 'más fuerza al bajar que al subir',
        p: 'Por eso puedes frenar con control un peso que no podrías subir. Bajar en 2 a 3 segundos mantiene la tensión en el músculo; dejar caer el peso desperdicia la mitad de la repetición. Es también la fase que más agujetas produce cuando un ejercicio es nuevo.' },
      { k: 'Isométrica · la pausa quita el rebote', ico: 'reloj', h: 'Una pausa de 1 a 2 segundos abajo.',
        p: 'Sin pausa, el rebote ayuda a subir. Con pausa, la subida sale solo de tu músculo, justo en la posición más difícil. Sirve para ganar control y corregir la técnica en el fondo del movimiento.' },
      { k: 'Concéntrica · sube con intención', ico: 'rayo', h: 'Mueve el peso con decisión, sin perder la postura.',
        p: 'Si el peso lo permite, la subida va firme y rápida. Cuando la serie se pone dura la velocidad baja sola, y eso está bien: es la señal de que te acercas al final.' },
      { k: 'Cómo se lee el tempo · 3-1-1-0', filas: [
        { t: 'Primer número', v: '3 s bajando (excéntrica)' },
        { t: 'Segundo número', v: '1 s de pausa abajo (isométrica)' },
        { t: 'Tercer número', v: '1 s subiendo (concéntrica)' },
        { t: 'Cuarto número', v: '0 s de pausa arriba' } ],
        p: 'Una X en el tercer número quiere decir: sube lo más rápido que puedas, con buena técnica.' },
      { k: 'Cómo lo aplicas', lista: [
        'Cuenta la bajada en tu cabeza: «uno, dos».',
        'Si tu rutina no dice tempo, baja en 2 segundos y sube con decisión.',
        'Usa la pausa abajo cuando un ejercicio se te desarma en el fondo.',
        'Si bajando lento no llegas al rango de repeticiones, baja un poco el peso, no el control.' ] },
      { regla: ['Baja con control, sostén si te lo piden', 'y sube con intención.'],
        fuente: 'Schoenfeld et al. (2015), Sports Medicine · Roig et al. (2009), British Journal of Sports Medicine' },
    ] };

  H['ent-13-dolor-bueno-malo'] = {
    sub: 'Cuándo seguir, cuándo ajustar y cuándo avisarme.',
    pantallas: [
      { k: 'La idea', ico: 'pulso', h: 'No todo lo que molesta es una lesión, ni todo se aguanta.',
        p: 'Entrenar incomoda: el músculo arde, se cansa y al día siguiente puede doler. Lo importante es saber leer qué tipo de molestia es.' },
      { k: 'Tres molestias distintas', cols: [
        { t: 'Ardor', v: 'Durante la serie', d: 'se va al descansar · normal' },
        { t: 'Agujetas', v: '24 a 72 h después', d: 'músculo sensible y difuso · normal' },
        { t: 'Dolor de alerta', v: 'Punzante o en la articulación', d: 'para y avísame', fuerte: true } ],
        p: 'Las dos primeras son parte de entrenar. La tercera es la que hay que escuchar.' },
      { k: 'Agujetas · normales, no obligatorias', ico: 'calendario', n: '24 a 72 h', nl: 'es cuando aparecen y se van',
        p: 'Son más fuertes con ejercicios nuevos o con mucha bajada lenta, y bajan a medida que tu cuerpo se acostumbra. No miden si la sesión sirvió: puedes progresar sin tenerlas. Moverte suave ayuda a que se vayan.' },
      { k: 'Las señales de alerta', pasos: [
        { t: 'Dolor punzante o eléctrico', d: 'aparece de golpe en un movimiento' },
        { t: 'En la articulación, no en el músculo', d: 'rodilla, hombro, codo o espalda baja' },
        { t: 'Hinchazón, o pérdida de fuerza', d: 'la zona no responde igual' },
        { t: 'Dolor que empeora con los días', d: 'en vez de ir bajando' } ],
        fijo: true,
        p: 'Con cualquiera de estas, para ese ejercicio y escríbeme: no lo entrenes encima. Si hubo un golpe o una caída, o no puedes apoyar, primero consulta a un médico.' },
      { k: 'El semáforo · del 0 al 10', filas: [
        { t: 'Verde · 0 a 3', v: 'Entrenas normal' },
        { t: 'Amarillo · 4 a 5', v: 'Ajustas: menos peso, menos rango u otro ejercicio' },
        { t: 'Rojo · 6 o más', v: 'Paras ese ejercicio y me avisas' } ],
        fijo: true,
        p: 'Califica la molestia antes, durante y al día siguiente. Si es leve, no sube durante la sesión y al día siguiente está igual o mejor, normalmente se puede seguir entrenando con ajustes.' },
      { k: 'Cómo lo aplicas', lista: [
        'Califica la molestia del 0 al 10 antes, durante y al día siguiente.',
        'En amarillo, ajusta el ejercicio en vez de saltarte toda la sesión.',
        'Con agujetas, entrena igual: moverte suave ayuda a que bajen.',
        'Ante una señal de alerta, anótala en la nota del ejercicio y escríbeme.' ] },
      { regla: ['El dolor que avisa no se entrena encima:', 'se ajusta o se consulta.'],
        fuente: 'Silbernagel et al. (2007), American Journal of Sports Medicine · Cheung, Hume y Maxwell (2003), Sports Medicine' },
    ] };

  H['ent-14-respirar-al-levantar'] = {
    sub: 'El abdomen firme protege tu espalda y te deja mover más.',
    pantallas: [
      { k: 'La idea', ico: 'pulso', h: 'Antes de cada repetición pesada: aire, abdomen firme y después mueves.',
        p: 'Tu tronco es la base de todos los ejercicios. Si está blando, la fuerza se pierde en el camino y la espalda absorbe lo que no le toca.' },
      { k: 'Cómo se hace', pasos: [
        { t: 'Toma aire por la nariz hacia la barriga', d: 'que se expanda el abdomen, también hacia los lados y la espalda, no solo el pecho' },
        { t: 'Aprieta el abdomen como si te fueran a dar un golpe', d: 'sin hundirlo ni sacarlo' },
        { t: 'Sostén el aire en la parte difícil', d: 'bajas y subes con el tronco firme' },
        { t: 'Suelta el aire al terminar la subida', d: 'y vuelves a empezar en la siguiente repetición' } ],
        p: 'Al principio se siente raro. Después de unas sesiones sale solo.' },
      { k: 'Por qué funciona', ico: 'capas', h: 'Un tronco firme transmite la fuerza.',
        p: 'Al llenar el abdomen y apretar, sube la presión dentro del tronco y la columna queda más estable. Por eso los ejercicios pesados se sienten más sólidos y la espalda no se arquea ni se redondea.' },
      { k: 'Cuándo usarlo', cols: [
        { t: 'Ejercicios pesados', v: 'Sentadilla, peso muerto, press, remo pesado', d: 'aire y tronco firme en cada repetición', fuerte: true },
        { t: 'Livianos o largos', v: 'Aislamiento, series de 15 o más', d: 'respira normal: exhala en el esfuerzo' } ] },
      { k: 'Con presión alta, problemas del corazón o embarazo', ico: 'pulso', h: 'No sostengas el aire.',
        fijo: true,
        p: 'Mantén el abdomen firme, pero respira de forma continua y exhala en el esfuerzo. Y avísame para ajustar las cargas.' },
      { k: 'El cinturón ayuda, pero no reemplaza esto', ico: 'disco', h: 'Es algo contra qué empujar el abdomen.',
        p: 'Sirve en series muy pesadas. Si no aprendes a hacerlo sin él, no le sacas provecho.' },
      { k: 'Cómo lo aplicas', lista: [
        'Practícalo sin peso: aire a la barriga, aprieta 5 segundos y suelta.',
        'Úsalo en cada repetición de tus series pesadas.',
        'Si te mareas, suelta el aire antes y descansa más entre series.',
        'En ejercicios livianos, respira normal: exhala al empujar.' ] },
      { regla: ['Primero aire y tronco firme,', 'después mueves el peso.'],
        fuente: 'Hackett y Chow (2013), Journal of Strength and Conditioning Research · McGill (2010), Strength and Conditioning Journal' },
    ] };

  H['ent-15-graba-tu-video'] = {
    sub: 'Ángulo, distancia y qué tiene que verse.',
    pantallas: [
      { k: 'La idea', ico: 'telefono', h: 'Un buen video me deja corregirte como si estuviera ahí.',
        p: 'Con un mal ángulo no se ve lo que importa. Treinta segundos bien grabados valen más que diez videos de frente y de lejos.' },
      { k: 'El ángulo que más muestra', ico: 'telefono', n: '45°', nl: 'de lado y un poco adelante',
        p: 'En casi todos los ejercicios, de lado o en diagonal se ven la profundidad, la espalda y el recorrido. De frente sirve para mirar rodillas y simetría.' },
      { k: 'Según el ejercicio', filas: [
        { t: 'Sentadilla y prensa', v: 'De lado, a la altura de la cadera' },
        { t: 'Peso muerto y remo', v: 'De lado, que se vea toda la espalda' },
        { t: 'Press de banca', v: 'En diagonal, desde la cabeza' },
        { t: 'Zancadas y búlgaras', v: 'Uno de lado y otro de frente' },
        { t: 'Hombros y brazos', v: 'De frente o en diagonal' } ] },
      { k: 'Cómo lo grabas', pasos: [
        { t: 'Cuerpo completo en el cuadro', d: 'de los pies a la cabeza, con el peso a la vista' },
        { t: 'A 2 o 3 metros, con el teléfono apoyado', d: 'en un banco, un estante o una botella, no en la mano' },
        { t: 'Vertical si estás de pie', d: 'horizontal si el ejercicio es acostado' },
        { t: 'Una serie completa', d: 'la última: ahí se ve lo que pasa con el cansancio' } ] },
      { k: 'Lo que me cuentas con el video', ico: 'libro', h: 'Peso, repeticiones y qué sentiste.',
        p: 'Dónde lo notaste y si algo molestó. Con eso veo el cuadro completo.' },
      { k: 'Cómo lo aplicas', lista: [
        'Prueba el encuadre con una repetición sin peso antes de grabar.',
        'Graba la última serie, no la primera.',
        'Si no tienes trípode, apoya el teléfono en un banco o una botella.',
        'Envíamelo por donde te lo pedí, con peso y repeticiones.' ] },
      { regla: ['Cuerpo completo, de lado,', 'y la última serie.'] },
    ] };

  H['nut-16-peso-sube-baja'] = {
    sub: 'Lee la tendencia, no el número del día.',
    pantallas: [
      { k: 'La idea', ico: 'balanza', h: 'Tu peso puede moverse 1 a 2 kg de un día a otro sin que cambie tu grasa.',
        p: 'La báscula pesa todo: agua, comida en tu intestino, glucógeno y grasa. Lo que cambia rápido casi nunca es grasa.' },
      { k: 'Lo que mueve la báscula', pasos: [
        { t: 'Sal', d: 'una comida salada retiene agua por 1 a 3 días' },
        { t: 'Carbohidratos', d: 'cada gramo de glucógeno se guarda con unos 3 gramos de agua' },
        { t: 'Comida y digestión', d: 'lo que está en tu intestino también pesa' },
        { t: 'Ciclo menstrual', d: 'en los días previos es común retener agua' },
        { t: 'Entrenamiento nuevo o intenso', d: 'el músculo en reparación retiene líquido' } ] },
      { k: 'Por qué un kilo de un día no es grasa', ico: 'llama', n: '≈ 7.700 kcal', nl: 'de más hacen falta para sumar 1 kg de grasa',
        p: 'Subir un kilo de grasa de un día para otro exigiría comer miles de calorías de más en un solo día. Lo que viste es agua y comida en tránsito.' },
      { k: 'Una semana real', barras: [
        { t: 'Lun', v: '70,4', d: '', alto: 0.56 }, { t: 'Mar', v: '71,1', d: 'cena salada', alto: 0.78 },
        { t: 'Mié', v: '70,6', d: '', alto: 0.62 }, { t: 'Jue', v: '70,2', d: '', alto: 0.5 },
        { t: 'Vie', v: '70,9', d: '', alto: 0.72 }, { t: 'Sáb', v: '69,9', d: '', alto: 0.42 },
        { t: 'Dom', v: '70,1', d: 'promedio 70,5', alto: 0.47, fuerte: true } ],
        p: 'El número de cada día sube y baja. El promedio de la semana, comparado con el de la semana anterior, es el que dice hacia dónde vas.' },
      { k: 'Cómo pesarte', pasos: [
        { t: 'Al despertar', d: 'después de ir al baño, antes de comer o beber' },
        { t: 'Con poca ropa, siempre igual', d: 'sin zapatos ni ropa pesada' },
        { t: 'La misma báscula, en el mismo sitio', d: 'sobre piso firme' },
        { t: '3 a 7 días por semana', d: 'más datos, promedio más confiable' } ] },
      { k: 'Cómo lo aplicas', lista: [
        'Compara promedios semanales, no días sueltos.',
        'Después de una comida salada o con muchos carbohidratos, espera 2 o 3 días antes de sacar conclusiones.',
        'Mira también tus medidas y tu composición: el peso es solo una parte.',
        'Si el promedio no se mueve en 2 o 3 semanas, ahí ajustamos.' ] },
      { regla: ['Un día no dice nada.', 'La tendencia de varias semanas lo dice todo.'],
        fuente: 'Hall et al. (2011), The Lancet · Kreitzman et al. (1992), American Journal of Clinical Nutrition' },
    ] };

  // ── La capa de coach de las nuevas ───────────────────────────────────
  X['ent-12-fases-repeticion'] = {
    logro: ['Leer el tempo de tu rutina sin dudar.', 'Sacarle más a cada repetición con el mismo peso.'],
    tesuena: { cita: '«Hago las repeticiones rápido para terminar la serie.»', p: 'Dejar caer el peso es saltarte la mitad del trabajo: la bajada también construye.' },
    criterio: '**Si estás aprendiendo un ejercicio,** baja más lento y haz una pausa abajo: ganas control. **Si buscas fuerza máxima,** la subida va con toda la intención. **Si tienes molestia en un tendón,** avísame antes de cambiar el tempo: lo ajustamos juntos.',
    mito: { cree: 'Lo que cuenta es subir el peso; bajar es solo volver.', real: 'La bajada controlada genera mucha tensión y es parte del estímulo.' },
    hoy: { t: 'En tu próximo ejercicio, cuenta la bajada.', p: 'Dos segundos bajando en cada repetición. Nota si el músculo se siente distinto.' },
    caso: { q: 'Con 40 kg haces 10 repeticiones dejando caer la barra. Bajando en 3 segundos solo llegas a 7. Tu rango es de 8 a 10. ¿Qué haces?', op: ['Vuelvo a bajar rápido para llegar a 10', 'Mantengo la bajada lenta y bajo un poco el peso', 'Hago 7 y listo'], ok: 1, por: 'El control se queda; lo que se ajusta es el peso, para cumplir el rango.' },
    pregunta: '¿en qué ejercicio vas a contar la bajada esta semana?',
    sigue: 'ent-04-subir-peso',
  };
  X['ent-13-dolor-bueno-malo'] = {
    logro: ['Distinguir una molestia normal de una señal de alerta.', 'Saber cuándo ajustar y cuándo parar.'],
    tesuena: { cita: '«Me duele la rodilla, pero lo aguanto para no perder la rutina.»', p: 'Aguantar un dolor de alerta suele costar más semanas que ajustar hoy.' },
    criterio: '**Si tienes una lesión previa,** cuéntamela antes de un bloque nuevo. **Si una molestia se repite siempre en el mismo ejercicio,** suele ser el ejercicio o la técnica: lo cambiamos. **Si hubo golpe, caída o no puedes apoyar,** primero un médico.',
    mito: { cree: 'Sin dolor no hay progreso.', real: 'El progreso viene de la tensión y la constancia; el dolor de alerta te saca del proceso.' },
    hoy: { t: 'Califica del 0 al 10 cómo llegas hoy.', p: 'Si algo molesta, anótalo en la nota del ejercicio. Con eso ajusto tu rutina.' },
    caso: { q: 'En el press de hombro sientes un pinchazo en la articulación, 6 de 10, que no se va al descansar. ¿Qué haces?', op: ['Sigo, ya casi termino', 'Paro ese ejercicio, lo anoto y te escribo', 'Me tomo algo para el dolor y sigo'], ok: 1, por: 'Punzante, en la articulación y en 6: es rojo. Se para y se consulta.' },
    pregunta: '¿hay alguna molestia que hayas venido aguantando?',
    sigue: 'ent-12-fases-repeticion',
  };
  X['ent-14-respirar-al-levantar'] = {
    logro: ['Respirar y apretar el tronco bien en tus ejercicios pesados.', 'Proteger tu espalda sin depender del cinturón.'],
    tesuena: { cita: '«En el peso muerto siento que se me arquea la espalda.»', p: 'Muchas veces no es falta de fuerza en la espalda: es un tronco blando que no sostiene la posición.' },
    criterio: '**Si eres principiante,** practícalo primero con poco peso hasta que salga solo. **Si tienes presión alta o una condición del corazón,** respira continuo y exhala en el esfuerzo. **Si te duele la espalda baja al entrenar,** revisamos la técnica antes de subir cargas.',
    mito: { cree: 'En lo pesado hay que botar el aire mientras subes.', real: 'En las repeticiones pesadas, sostener el aire con el abdomen firme da más estabilidad (salvo con presión alta).' },
    hoy: { t: 'Practica tres veces, sin peso.', p: 'De pie: aire a la barriga, aprieta como si te fueran a golpear, cuenta 5 y suelta.' },
    caso: { q: 'Tienes presión alta controlada. ¿Cómo respiras en la prensa pesada?', op: ['Sostengo el aire toda la serie', 'Abdomen firme, respiro continuo y exhalo al empujar', 'Suelto el abdomen para no hacer presión'], ok: 1, por: 'Con presión alta: tronco firme, sin sostener el aire.' },
    pregunta: '¿en qué ejercicio sientes que se te afloja el tronco?',
    sigue: 'ent-12-fases-repeticion',
  };
  X['ent-15-graba-tu-video'] = {
    logro: ['Grabar un video que me deje corregirte de verdad.', 'Saber qué ángulo usar en cada ejercicio.'],
    tesuena: { cita: '«Te mandé el video, pero se veía solo la mitad.»', p: 'Sin el cuerpo completo y un buen ángulo no puedo ver qué corregir.' },
    criterio: '**Si es un ejercicio nuevo,** mándame el video en la primera semana, antes de subir peso. **Si algo te molesta,** grábalo aunque no te lo haya pedido. **Si vas por un peso récord,** grábalo siempre.',
    mito: { cree: 'De frente se ve todo.', real: 'De frente no se ve la profundidad ni la espalda: para eso va de lado o en diagonal.' },
    hoy: { t: 'Busca dónde apoyar el teléfono en tu gimnasio.', p: 'Un banco, un estante o una botella. Prueba el cuadro con una repetición sin peso.' },
    caso: { q: '¿Qué serie grabas para mandarme?', op: ['La primera, cuando estoy fresco', 'La última, aunque salga peor', 'Una repetición suelta sin peso'], ok: 1, por: 'La última muestra qué pasa con el cansancio: ahí aparece lo que hay que corregir.' },
    pregunta: '¿qué ejercicio te gustaría que te revisara primero?',
    sigue: 'ent-04-subir-peso',
  };
  X['nut-16-peso-sube-baja'] = {
    logro: ['Entender por qué tu peso cambia de un día a otro.', 'Saber qué número mirar para saber si avanzas.'],
    tesuena: { cita: '«Ayer comí bien y hoy amanecí con un kilo más.»', p: 'Ese kilo es agua y comida en tránsito, no grasa. En dos o tres días suele bajar solo.' },
    criterio: '**Si estás en déficit,** espera bajar en promedio entre 0,5 y 1 % de tu peso por semana. **Si estás ganando músculo,** que el promedio suba poco a poco es parte del plan. **Si te angustia pesarte a diario,** con 3 veces por semana también funciona.',
    mito: { cree: 'Si la báscula sube, engordé.', real: 'Un kilo de grasa son unas 7.700 kcal de más: no aparece de un día para otro.' },
    hoy: { t: 'Mira tus últimos pesos en la app.', p: 'Saca el promedio de la semana y compáralo con el de la semana pasada. Ese es tu número.' },
    caso: { q: 'La semana pasada tu promedio fue 70,8 kg y esta semana 70,3 kg, aunque el jueves marcaste 71,0. ¿Cómo vas?', op: ['Mal: el jueves subí', 'Bien: el promedio bajó medio kilo', 'No se puede saber'], ok: 1, por: 'Manda el promedio. Un día alto dentro de una semana que baja es normal.' },
    pregunta: '¿cada cuánto te pesas y cómo te sientes cuando el número sube?',
    sigue: 'nut-08-grasa-y-musculo',
  };

  // ── Para las 16: resumen, segunda pregunta y qué cree quien falla ────
  var MAS = {
    'ent-01-capacidades': {
      resumen: ['Entrenas cinco capacidades a la vez: fuerza, movilidad, resistencia, potencia y coordinación.', 'La fuerza va 2 a 4 veces por semana; la movilidad, un poco cada día.', 'La capacidad más rezagada es la que te pone el techo.'],
      caso2: { q: 'Puedes hacer una sentadilla pesada, pero no bajas sin que se te levanten los talones. ¿Qué capacidad te frena ahí?', op: ['La fuerza', 'La movilidad', 'La potencia'], ok: 1, por: 'Es el rango que no controlas: movilidad de tobillo y cadera.', err: ['Cree que todo se arregla con más fuerza', '', 'Confunde movilidad con potencia'] },
      err: ['Cree que todo se arregla con más fuerza', '', 'Confunde resistencia con coordinación'] },
    'ent-02-crece-musculo': {
      resumen: ['El músculo crece por la tensión de series exigentes, no por el cansancio.', 'La dosis es de 10 a 20 series por músculo a la semana.', 'Una serie cuenta si termina con 0 a 3 repeticiones de margen.'],
      caso2: { q: 'Al día siguiente no te dolía nada. ¿La sesión sirvió?', op: ['No: sin agujetas no hubo estímulo', 'Puede que sí: las agujetas no miden el crecimiento', 'Solo si sudé mucho'], ok: 1, por: 'Las agujetas miden lo nuevo del ejercicio, no cuánto va a crecer el músculo.', err: ['Cree que las agujetas miden si la sesión sirvió', '', 'Cree que el sudor mide el estímulo'] },
      err: ['Sube peso aunque pierda la técnica', '', 'Cree que cambiar de ejercicio reemplaza el volumen'] },
    'ent-03-lenguaje-rutina': {
      resumen: ['«Duro» no describe nada: carga, volumen, densidad y tempo sí.', 'Cuando te estancas, mueves una variable a la vez.', 'Tu rutina ya te dice qué número cumplir en cada una.'],
      caso2: { q: 'Tu rutina dice 3 × 10 con 90 s de descanso. ¿Qué variable es el «90 s»?', op: ['La carga', 'La densidad', 'El tempo'], ok: 1, por: 'El descanso decide cuánto trabajo haces en cuánto tiempo: densidad.', err: ['Confunde el descanso con la carga', '', 'Confunde el descanso con el tempo'] },
      err: ['Sube el peso aunque no esté listo', '', 'Cambia varias cosas a la vez'] },
    'ent-04-subir-peso': {
      resumen: ['Mantener el peso y sumar una repetición ya es progresar.', 'El peso correcto te deja 2 a 3 repeticiones de margen.', 'Sube cuando cierras el tope del rango en todas las series.'],
      caso2: { q: 'Hiciste 12, 12 y 10 con 40 kg. Tu rango es de 10 a 12. ¿Qué haces la próxima vez?', op: ['Subo a 42,5 kg', 'Repito 40 kg e intento cerrar 12 en las tres', 'Bajo a 37,5 kg'], ok: 1, por: 'Todavía no cerraste el tope en todas las series: mismo peso, una repetición más ya es progresar.', err: ['Sube de peso antes de cerrar el rango', '', 'Baja el peso sin necesidad'] },
      err: ['', 'No sube aunque ya cerró el rango con margen', 'Sube de peso de golpe'] },
    'ent-05-orden-sesion': {
      resumen: ['Tu fuerza cae a lo largo de la sesión.', 'Los ejercicios compuestos van primero, con la fuerza intacta.', 'Si te falta tiempo, recorta por el final, nunca por el principio.'],
      caso2: { q: 'Quieres hacer extensiones de tríceps antes del press de banca «para calentar». ¿Qué pasa?', op: ['Nada: es un buen calentamiento', 'El tríceps llega cansado y la serie del press termina por él', 'Mejora el press'], ok: 1, por: 'El aislamiento previo cambia quién termina la serie: el pecho se queda sin el trabajo duro.', err: ['Cree que el aislamiento previo no afecta al compuesto', '', 'Cree que fatigar antes mejora el compuesto'] },
      err: ['', 'Recorta series en todo en vez de por el final', 'Cambia el orden por gusto'] },
    'ent-06-entiende-rutina': {
      resumen: ['RIR es cuántas repeticiones te sobraron.', 'RPE es qué tan duro se sintió, del 1 al 10.', 'Tu zona de trabajo suele estar en RPE 7 a 8, o RIR 2 a 3.'],
      caso2: { q: 'Tu rutina pide RIR 2 y terminaste la serie sin poder hacer ni una más. ¿Cómo te fue?', op: ['Perfecto: más duro, mejor', 'Fuiste más pesado de lo pedido: RIR 0', 'Fuiste liviano'], ok: 1, por: 'Sin ninguna de sobra es RIR 0. Para RIR 2, baja un poco el peso o haz menos repeticiones.', err: ['Cree que más cerca del fallo siempre es mejor', '', 'No sabe leer el RIR'] },
      err: ['', 'Confunde cuántas le sobraron', 'Confunde RIR con RPE'] },
    'nut-07-cada-macro': {
      resumen: ['Las calorías deciden hacia dónde se mueve tu peso.', 'La proteína va primero: 1,6 a 2,2 g por kilo de peso.', 'La grasa no baja de 0,5 g por kilo; el carbohidrato llena el resto.'],
      caso2: { q: 'Pesas 70 kg. ¿Cuánta proteína al día te pide el rango?', op: ['Unos 60 g', 'Entre 112 y 154 g', 'Más de 250 g'], ok: 1, por: '1,6 a 2,2 g por kilo: con 70 kg son de 112 a 154 g al día.', err: ['Se queda corto de proteína', '', 'Cree que más proteína siempre es mejor'] },
      err: ['Fija primero el carbohidrato', '', 'Fija primero la grasa'] },
    'nut-08-grasa-y-musculo': {
      resumen: ['El objetivo es la composición, no solo el peso.', 'En déficit, baja entre 0,5 y 1 % de tu peso por semana.', 'Para ganar músculo, superávit pequeño: 0,25 a 0,5 % por semana.'],
      caso2: { q: 'Llevas poco tiempo entrenando y tienes grasa para bajar. ¿Qué dirección suele servirte?', op: ['Superávit grande', 'Recomposición o un déficit moderado', 'Comer lo menos posible'], ok: 1, por: 'Al empezar, el cuerpo puede ganar músculo mientras baja grasa con un balance cercano o un déficit moderado.', err: ['Sube calorías cuando le sobra grasa', '', 'Cree que entre menos coma, mejor'] },
      err: ['Cree que bajar rápido siempre es mejor', '', 'Cambia de dirección sin motivo'] },
    'nut-09-comer-sin-pesar': {
      resumen: ['El plato decide la proporción: mitad verdura, un cuarto proteína, un cuarto carbohidrato.', 'Tu mano mide la cantidad: palma de proteína, puño de carbohidrato.', 'Son tu plan B cuando no puedes registrar.'],
      caso2: { q: 'En una reunión no puedes pesar nada. ¿Cómo calculas tu proteína?', op: ['A ojo, lo que se me antoje', 'Con la palma de mi mano: una o dos por comida', 'No como proteína ese día'], ok: 1, por: 'Una palma es una porción de proteína: el método de la mano.', err: ['Come sin ningún método fuera de casa', '', 'Se salta la proteína al comer fuera'] },
      err: ['Recorta la proteína en vez del carbohidrato', '', 'Deja de comer en vez de ajustar'] },
    'bie-10-dormir-mejor': {
      resumen: ['La referencia es de 7 a 9 horas, pero sumar 30 minutos ya ayuda.', 'Acostarte y levantarte a horas parecidas es la palanca más barata.', 'Dormir poco te quita fuerza y te da más hambre.'],
      caso2: { q: 'Dormiste 5 horas y hoy toca pierna. ¿Qué haces?', op: ['Entreno igual, a tope', 'Entreno, pero quizá con un poco menos de peso o de series', 'Siempre lo cancelo'], ok: 1, por: 'Con poco sueño baja la fuerza: entrenar ajustando es mejor que forzar o saltar.', err: ['No ajusta el entreno al sueño', '', 'Cancela el entreno por una mala noche'] },
      err: ['', 'Cree que compensar el fin de semana arregla el sueño', 'Usa café en vez de regularidad'] },
    'bie-11-muevete-fuera': {
      resumen: ['Todo lo que te mueves fuera del gimnasio se llama NEAT.', 'Se mide con los pasos: 8.000 a 10.000 antes de los 60 años.', 'Súbelos de a escalones de 1.000 a 1.500 pasos.'],
      caso2: { q: 'Entrenas una hora al día y el resto estás sentado. ¿Cuenta como vida activa?', op: ['Sí, ya entrené', 'No del todo: el resto del día también suma, y mucho', 'Solo si el entreno fue duro'], ok: 1, por: 'El NEAT puede gastar más que tu entrenamiento: moverte el resto del día también cuenta.', err: ['Cree que el entreno compensa estar sentado todo el día', '', 'Cree que solo cuenta el ejercicio intenso'] },
      err: ['Sube la meta de golpe', '', 'No se pone una meta'] },
    'ent-12-fases-repeticion': {
      resumen: ['Excéntrica es bajar, isométrica es sostener y concéntrica es subir.', 'Bajar en 2 a 3 segundos mantiene la tensión: no dejes caer el peso.', 'Tempo 3-1-1-0: bajas en 3, pausa de 1, subes en 1, sin pausa arriba.'],
      caso2: { q: 'Tu rutina dice tempo 3-1-1-0 en sentadilla. ¿Cómo haces cada repetición?', op: ['Bajo en 3 s, pauso 1 s abajo y subo en 1 s', 'Subo en 3 s y bajo en 1 s', 'Hago 3 repeticiones rápidas y una lenta'], ok: 0, por: 'El primer número es siempre la bajada; el segundo, la pausa abajo.', err: ['', 'Confunde el orden del tempo', 'No sabe leer el tempo'] },
      err: ['Sacrifica el control de la bajada por las repeticiones', '', 'No ajusta el peso al rango'] },
    'ent-13-dolor-bueno-malo': {
      resumen: ['El ardor en la serie y las agujetas de 24 a 72 h son normales.', 'Dolor punzante, en la articulación o que empeora: para y avísame.', 'Del 0 al 10: hasta 3 sigues, de 4 a 5 ajustas, 6 o más paras.'],
      caso2: { q: 'Al día siguiente de pierna te duelen los cuádriceps al bajar escaleras. ¿Qué es?', op: ['Agujetas: normal, puedo entrenar', 'Una lesión: no entreno esta semana', 'Señal de que la sesión no sirvió'], ok: 0, por: 'Dolor difuso en el músculo, 24 a 72 h después: agujetas. Moverte suave ayuda.', err: ['', 'Confunde agujetas con lesión', 'Cree que las agujetas dicen si la sesión sirvió'] },
      err: ['Entrena encima de un dolor de alerta', '', 'Tapa un dolor de alerta para seguir'] },
    'ent-14-respirar-al-levantar': {
      resumen: ['Antes de cada repetición pesada: aire a la barriga y abdomen firme.', 'Sostén el aire en la parte difícil y suéltalo al terminar la subida.', 'Con presión alta o embarazo, respira continuo y exhala en el esfuerzo.'],
      caso2: { q: 'Vas a hacer una sentadilla pesada. ¿Hacia dónde va el aire?', op: ['Al pecho, subiendo los hombros', 'A la barriga, expandiendo también los lados', 'Afuera: mejor con los pulmones vacíos'], ok: 1, por: 'A la barriga y a los lados: así sube la presión del tronco y la columna queda estable.', err: ['Lleva el aire al pecho', '', 'Cree que se levanta pesado sin aire'] },
      err: ['Sostiene el aire teniendo presión alta', '', 'No activa el tronco'] },
    'ent-15-graba-tu-video': {
      resumen: ['Cuerpo completo en el cuadro, a 2 o 3 metros, con el teléfono apoyado.', 'De lado o en diagonal (45°) se ve casi todo lo importante.', 'Graba la última serie y cuéntame peso, repeticiones y qué sentiste.'],
      caso2: { q: 'Te pido el video de tu sentadilla. ¿Cómo lo grabas?', op: ['De frente y de cerca, solo las piernas', 'De lado, a 2 o 3 m, cuerpo completo', 'Desde arriba, con el teléfono en la mano'], ok: 1, por: 'De lado y completo se ven la profundidad, la espalda y las rodillas.', err: ['Graba de frente y recortado', '', 'Graba en la mano y desde un ángulo que no sirve'] },
      err: ['Graba la primera serie, cuando todo sale bien', '', 'Graba sin peso'] },
    'nut-16-peso-sube-baja': {
      resumen: ['Tu peso puede variar 1 a 2 kg entre días sin que cambie tu grasa.', 'Agua, sal, carbohidratos, comida y ciclo mueven la báscula.', 'Compara promedios semanales, no el número de un día.'],
      caso2: { q: 'El sábado cenaste pizza y el domingo pesas 1,2 kg más. ¿Qué pasó?', op: ['Gané 1,2 kg de grasa', 'Es agua, sal y comida: en 2 o 3 días se normaliza', 'Se me dañó el metabolismo'], ok: 1, por: '1,2 kg de grasa serían unas 9.000 kcal de más en un día. Es agua y comida.', err: ['Cree que una subida de un día es grasa', '', 'Cree que una comida daña el metabolismo'] },
      err: ['Se guía por el número de un día', '', 'No sabe usar el promedio semanal'] },
  };
  Object.keys(MAS).forEach(function (id) {
    var x = X[id] = X[id] || {}, m = MAS[id];
    x.resumen = m.resumen;
    x.caso2 = m.caso2;
    if (x.caso && m.err) x.caso.err = m.err;
  });

  // ── Mientras Mauro las revisa, las nuevas solo las ve él ─────────────
  var nombre = '';
  try { nombre = (JSON.parse(localStorage.getItem('em_client') || 'null') || {}).name || ''; } catch (e) {}
  if (!nombre) try { nombre = new URLSearchParams(location.search).get('mt_name') || ''; } catch (e) {}
  var llano = String(nombre).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  var esCoach = /^mauro moron\b/.test(llano);
  if (!esCoach) for (var i = L.length - 1; i >= 0; i--) if (L[i] && L[i].soloCoach) L.splice(i, 1);
})();
