/* ============================================================
   CONTENIDO del programa IA-abilities (fuente única, dos equipos).
   Textos con {mp:'…', pco:'…'}: «mp» = equipo de mercadeo, «pco» = equipo de talento humano.
   Estructura: nivel → capítulos (cada uno con sus 3 capas) → tarjetas.
   Ids de tarjeta «N1-00»…; ids de capítulo «n1-c0»…. Campo m: el código que ve la gente, igual a la miga de pan del deck
   (p. ej. «4d» = hito 4, subpaso d). El id sigue siendo la llave interna (26-oct).
   v0.2 · 2026-10-18 · según «00 Diseño del programa - estructura y contenido - v2.0» (§3 y §4).
   ============================================================ */

window.EQUIPO = { mp: 'Equipo de mercadeo', pco: 'Equipo de talento humano' };

/* La escalera: piso + 7 escalones */
window.ESCALERA = [
  {k:0, t:'Piso · Buscador', d:'Le pregunta cosas sueltas, como a Google.', w:'Nivel 01'},
  {k:1, t:'Planear antes de pedir', d:'Deja que la IA le pregunte y arme el plan antes de producir.', w:'Nivel 01 · Nivel 02'},
  {k:2, t:'Darle el manual', d:'La IA ya sabe quién es usted, su tono y sus reglas.', w:'Nivel 02 · Nivel 03'},
  {k:3, t:'No repetir', d:'Lo que hace cada semana queda en una skill propia.', w:'Nivel 03'},
  {k:4, t:'Conectar', d:'La IA lee el correo, OneDrive o SharePoint, o una base, sin copiar y pegar (con TI).', w:'Nivel 03 · Nivel 04'},
  {k:5, t:'Por fases', d:'Un trabajo grande en etapas, cada una con su «listo».', w:'Nivel 02 (asoma) · Nivel 04'},
  {k:6, t:'Un equipo de agentes especialistas', d:'Un agente investiga, otro redacta, otro revisa.', w:'Nivel 02 (asoma) · Nivel 04'},
  {k:7, t:'Piloto automático', d:'El trabajo corre solo y usted revisa el resultado.', w:'Nivel 04'}
];

const HERRAMIENTA = {mp:'ChatGPT o Claude, con la cuenta de la empresa', pco:'ChatGPT Enterprise, con la cuenta de la empresa'};

window.NIVELES = [
/* ======================= NIVEL 01 ======================= */
{
  id:1, verbo:'Entender', escalones:[0,1],
  lede:'Qué es la IA, qué datos sí y qué datos no, y cómo pedirle bien las cosas. Hoy subimos del piso al escalón 1.',
  capitulos:[
  { id:'n1-c0', m:'Inicio', t:'La escalera', min:'10 min', minmp:'12 min',
    donde:'En el piso, mirando la escalera completa.',
    nuevo:['<b>La IA no es una herramienta: es una escalera de formas de trabajar.</b> Cada escalón contiene al anterior; nada se reemplaza, se acumula.',
           '<b>Como aprender a conducir:</b> primero el carro parqueado, luego la ruta planeada… y al final el piloto automático con usted mirando. Las marcas cambian; la forma de conducir no.'],
    habilita:['<b>Este tablero:</b> su cuaderno de hoy y de todo el programa.'],
    tarjetas:[
      {id:'N1-00', m:'Inicio', t:'Bienvenida y cinco acuerdos', tipo:'texto',
       html:`<ol class="steps">
        <li><span><b>Computador abierto.</b> La mitad de cada sesión es práctica. Tenga su sesión iniciada en la cuenta de trabajo.</span></li>
        <li><span><b>Cero datos reales.</b> En clase, solo datos de ejemplo.</span></li>
        <li><span><b>No hay preguntas tontas.</b> Si una palabra no se entiende, se pregunta.</span></li>
        <li><span><b>Usted firma.</b> La IA propone, usted decide. Todo se revisa antes de usarse.</span></li>
        <li><span><b>La tarea cuenta.</b> Cada sesión arranca con lo que pasó cuando lo usó en su trabajo real.</span></li></ol>`},
      {id:'N1-01', m:'Inicio', t:'¿En qué escalón está usted hoy?', tipo:'encuesta', encuesta:'escalon-inicio',
       intro:'Responda cuando el facilitador abra la encuesta: le aparece en pantalla. Es anónima y se ve solo en conjunto.'},
      {id:'N1-02', m:'Inicio', t:'La escalera: el piso y siete escalones', tipo:'escalera-ref',
       intro:'Todo lo que vamos a ver cabe aquí. Inspirada en los niveles de uso de Juan Gabriel Gomila, traducida al trabajo de su equipo.'}
    ]},
  { id:'n1-c1', m:'1–2', t:'¿Qué es y cómo «piensa»?', min:'22 min', minmp:'30 min',
    donde:'El piso: antes de subir, sepa qué está pisando.',
    nuevo:['<b>Predice, no sabe:</b> escoge la continuación más probable, como el teclado del celular. Lo probable no siempre es lo verdadero.',
           '<b>Lo que no está en la ventana no existe,</b> y más contexto no es mejor contexto: rinde peor mucho antes de llenarse.',
           '<b>Alucinar:</b> inventar con total seguridad.',
           '<b>Sesgos:</b> hereda los de los textos con que aprendió.'],
    habilita:['<b>El chat,</b> y la primera regla: pida fuentes y dele permiso de no saber.'],
    tarjetas:[
      {id:'N1-03', m:'1b', t:'Demo: la siguiente palabra', tipo:'prompt',
       intro:'Córralo dos veces, en dos chats nuevos. ¿Salió igual? Por qué no: escoge lo probable, no lo único.',
       prompt:{mp:'Escribe en una frase por qué una clienta debería comprar por catálogo.', pco:'Escribe en una frase por qué es importante la inducción de un nuevo colaborador.'}},
      {id:'N1-04', m:'2c', t:'Pregúntele por el artículo', tipo:'comparar',
       intro:'Primero como lo haría hoy; después, en un chat nuevo, con permiso de no saber. Compare: ¿inventó contenido, número o fecha en la primera?',
       antes:{mp:'¿Qué dice el artículo 46-B del Estatuto del Consumidor (Ley 1480 de 2011) sobre las ventas por catálogo?', pco:'¿Qué dice el artículo 489-B del Código Sustantivo del Trabajo sobre el trabajo en casa?'},
       despues:{mp:'Responde solo si estás seguro y cita la fuente oficial. Si el artículo no existe o no lo sabes, dilo.\n¿Qué dice el artículo 46-B del Estatuto del Consumidor (Ley 1480 de 2011) sobre las ventas por catálogo?', pco:'Responde solo si estás seguro y cita la fuente oficial. Si el artículo no existe o no lo sabes, dilo.\n¿Qué dice el artículo 489-B del Código Sustantivo del Trabajo sobre el trabajo en casa?'},
       nota:'La pregunta cambia la respuesta: el permiso de no saber es parte del prompt.',
       muro:{tipo:'hallazgo', guia:'En una línea: lo que inventó la IA (o no) cuando le preguntó por el artículo.'}},
      {id:'N1-05', m:'2b', t:'Más contexto no es mejor contexto', tipo:'datasets',
       intro:'La demo del facilitador, para repetirla después: la misma pregunta con el compendio largo y con la circular corta.',
       archivos:{mp:[['demo 01 Compendio de condiciones comerciales de asesoras 2023-2026 (largo).docx','El documento largo'],['demo 02 Circular vigente de ganancia (corto).docx','La circular vigente']],
                 pco:[['demo 01 Compendio de políticas 2022-2026 (largo).docx','El documento largo'],['demo 02 Circular vigente de teletrabajo (corto).docx','La circular vigente']]},
       prompt:{mp:'Con base en el documento adjunto, ¿cuál es hoy el porcentaje de ganancia de una asesora en la categoría Básicos? Cita la sección de donde lo sacas.', pco:'Con base en el documento adjunto, ¿cuántos días de teletrabajo por semana permite hoy la política? Cita la sección de donde lo sacas.'}}
    ]},
  { id:'n1-c2', m:'3', t:'¿Qué datos sí?', min:'12 min', minmp:'20 min',
    donde:'No es un escalón: es la baranda que acompaña toda la escalera.',
    nuevo:['<b>El semáforo:</b> público, interno, sensible.',
           '<b>Habeas Data</b> (Ley 1581 de 2012): el nombre y la imagen de una persona son datos personales.',
           '<b>Anonimizar:</b> códigos, rangos y roles; la tabla de equivalencias se queda en su computador.',
           '<b>La baranda no le impide subir:</b> le impide caerse.'],
    habilita:[{mp:'<b>La cuenta de la empresa</b> (nunca la personal para datos de la empresa) y las tres técnicas de anonimización.', pco:'<b>La cuenta de la empresa</b> (la regla oficial es la de TI) y las tres técnicas de anonimización.'}],
    tarjetas:[
      {id:'N1-06', m:'3c', t:'¿Verde, amarillo o rojo? Ocho casos', tipo:'encuesta', encuesta:'semaforo',
       intro:'Vote los ocho casos por intuición cuando el facilitador abra la votación. Después vemos la regla y discutimos solo donde no hubo acuerdo.'},
      {id:'N1-07', m:'3b', t:'Anonimice en un minuto', tipo:'pasos',
       pasos:[{mp:'<b>Nombres → códigos</b> (A-01, A-02…).', pco:'<b>Nombres → códigos</b> (P-01, P-02…).'},
              '<b>Quite</b> cédulas, celulares y correos.',
              {mp:'<b>Ventas → rangos o promedios</b> por zona; nunca grupos de menos de 5.', pco:'<b>Salarios → rangos o promedios</b>; nunca grupos de menos de 5.'},
              '<b>Pregunta de control:</b> ¿alguien podría saber de quién se trata? Si la respuesta es sí, sigue en rojo.']},
      {id:'N1-08', m:'3a', t:'El semáforo de datos', tipo:'semaforo-ref',
       intro:'La regla, y por qué cada caso tiene su color.'}
    ]},
  { id:'n1-c3', m:'4', t:'Manos a la obra', min:'60 min', minmp:'40 min',
    donde:'Escalón 1: no es pedir más rápido, es tener intención.',
    nuevo:['<b>Anatomía del prompt:</b> tres obligatorias (tarea, contexto, formato) y tres que lo suben de nivel (rol, ejemplos, restricciones). Como un colega brillante que llegó ayer.',
           '<b>El atajo de la entrevista:</b> deje que la IA le pregunte antes de ejecutar.',
           '<b>Planee y revise con un modelo de razonamiento; produzca con uno rápido.</b> El jefe de cocina no pone al chef estrella a pelar papas: lo pone a planear la receta.'],
    habilita:['<b>El prompt de entrevista,</b> la plantilla mínima, la lista de verificación y el selector de modelo.'],
    tarjetas:[
      {id:'N1-18', m:'4b', t:'El mismo pedido, dos resultados', tipo:'comparar',
       intro:'Corra el primero en un chat nuevo y el segundo en otro. Compare los dos resultados.',
       antes:{mp:'Hazme el texto de este producto para el catálogo.', pco:'Hazme el texto de la e-card de bienvenida de la persona que entra.'},
       despues:{mp:'Actúa como redactora de catálogo de una empresa colombiana de venta directa. Escribe el texto de producto para [referencia] de la próxima campaña. La clienta lo ve en el catálogo y lo compra a través de su asesora. La ficha técnica dice: [material, tallas, colores]. El beneficio que queremos resaltar es la comodidad de todo el día. Dame un título de máximo 6 palabras, un texto de máximo 35 palabras y dos títulos alternativos. Usa un tono como este: «Te acompaña de la mañana a la noche». No inventes materiales ni precios, no hagas promesas de resultados y, si te falta información, pregúntame antes de escribir.',
                pco:'Actúa como analista de comunicaciones internas de una empresa de lealtad en Colombia. Redacta el texto de la e-card de bienvenida de una persona que entra a la compañía. La recibe toda la compañía por correo. Los datos son: [nombre de pila], [cargo], [área] y [dos datos de su trayectoria que la persona autorizó compartir]. Dame un título de máximo 6 palabras, un texto de máximo 50 palabras y dos títulos alternativos. Usa un tono como este: «Hoy llega alguien nuevo a sumar con nosotros». No inventes logros ni agregues datos personales que no estén aquí y, si te falta información, pregúntame antes de escribir.'},
       nota:'El segundo tiene las seis piezas: rol, tarea, contexto, formato, ejemplo y restricciones. Cambie los corchetes por un producto o un dato real (en verde o amarillo).'},
      {id:'N1-09', m:'4d', t:'Paso 1 · Pídalo como lo haría hoy', tipo:'pasos', tareas:true,
       pasos:['Escoja una de sus tres tareas (anótelas en la casilla de arriba) o una de la tarjeta «Ideas de tareas».', 'Pídasela a la IA <b>como lo haría hoy, en una sola frase</b>.', 'Corra el prompt. <b>No borre la respuesta:</b> la vamos a comparar.']},
      {id:'N1-11', m:'4d', t:'Paso 2 · Escríbalo con la anatomía (plantilla)', tipo:'prompt',
       intro:'Si prefiere escribirlo directo.',
       prompt:'Actúa como [rol]. [Verbo + tarea]. Contexto: [para quién, para qué, qué datos hay]. Entrégamelo en [formato y extensión]. No [restricción]; si te falta información, pregúntame.'},
      {id:'N1-10', m:'4c', t:'Paso 3 · Deje que lo entreviste', tipo:'prompt',
       intro:'En un chat nuevo. Responda las preguntas, copie el prompt final y córralo.',
       prompt:'Quiero que me ayudes a escribir un prompt para [tarea]. Antes de escribirlo, hazme una por una las preguntas que necesites sobre el objetivo, el contexto, el formato y las restricciones. Cuando tengas todo, entrégame el prompt final, listo para copiar, y dime qué parte podría mejorar.'},
      {id:'N1-12', m:'4e', t:'Paso 3 · Compare y pase la lista', tipo:'checklist',
       intro:'Ponga las dos respuestas lado a lado y pase la lista por su primer prompt. ¿Qué le preguntó la IA que usted no había pensado?',
       checklist:['Empieza con un verbo claro.','Tiene el contexto que un colega nuevo necesitaría.','Dice el formato, la extensión y el tono.','Le da un rol.','Tiene un ejemplo o un criterio de calidad.','Dice qué no hacer: no inventar, preguntar si falta algo.','Está en verde o amarillo.']},
      {id:'N1-13', m:'4d', t:'Ideas de tareas (y cómo arreglar una roja)', tipo:'texto',
       html:{mp:'<p><b>Ideas:</b> textos de producto, brief de una pieza para diseño, resumen de ventas de una campaña para el comité, guion de mensaje para asesoras, preguntas de una encuesta a clientas.</p><p><b>Tarea roja → reformúlela:</b> en vez de «analiza los pedidos de María», pida «una lista de señales para detectar asesoras que bajan su orden promedio».</p><p><b>Ejemplo resuelto:</b> «Hazme el texto de este producto para el catálogo» frente a: «Actúa como redactora de catálogo de una empresa colombiana de venta directa. Escribe el texto de producto para [referencia]… Dame un título de máximo 6 palabras… No inventes materiales ni precios y, si te falta información, pregúntame».</p>',
             pco:'<p><b>Ideas de su propio equipo</b> (del formulario, siempre con datos ficticios): el listado de cumpleaños del mes, el texto de la e-card de bienvenida, la lista de validaciones de las novedades de nómina, la actualización de la maestra de costo laboral, el seguimiento del presupuesto de formación, la consolidación de exámenes médicos, la documentación de un proceso de las plataformas, el resumen de pendientes de correos y reuniones.</p><p><b>Tarea roja → reformúlela:</b> en vez de «revisa la nómina de Pedro», pida «una lista de validaciones para las novedades de nómina» y pruébela con un archivo inventado.</p><p><b>Ejemplo resuelto:</b> «Hazme el texto de la e-card de bienvenida» frente a: «Actúa como analista de comunicaciones internas de una empresa de lealtad en Colombia. Redacta el texto de la e-card de bienvenida de una persona que entra… Dame un título de máximo 6 palabras… No inventes logros ni agregues datos personales y, si te falta información, pregúntame».</p>'}},
      {id:'N1-14', m:'2f', t:'Qué modelo para qué (opcional)', tipo:'pasos',
       pasos:['Corra su prompt final con el <b>modelo rápido</b> y con el <b>de razonamiento</b>.', 'Compare solo la estructura: ¿cuál planeó mejor?', 'Regla: planee y revise con el de razonamiento; produzca con el rápido.']},
      {id:'N1-15', m:'4d', t:'Paso 4 · Repita y al muro: su par y sus prompts', tipo:'muro-card',
       intro:'Publique su par «sin estructura / con la guía» y sus tres prompts. Es la evidencia del nivel.',
       muro:{tipo:'par', guia:'Su prompt de una frase, el prompt final de la entrevista y una línea: lo que le preguntó la IA que usted no había pensado.'},
       muro2:{tipo:'prompt', guia:'Sus tres prompts (el de la entrevista y dos más de su semana, con la plantilla).'}}
    ]},
  { id:'n1-c4', m:'Cierre', t:'Cierre', min:'8 min',
    donde:'Hoy subimos del piso al escalón 1.',
    nuevo:['<b>El caballo y el arnés:</b> hoy supimos qué es el caballo; en cada nivel le ponemos una pieza del arnés para subir.'],
    habilita:['<b>La tarea</b> y el cuestionario de salida.'],
    tarjetas:[
      {id:'N1-16', m:'Cierre', t:'Tarea: úselo en trabajo real', tipo:'texto',
       html:'<p>Use uno de sus tres prompts en una <b>tarea real</b> esta semana y anote <b>qué pidió, qué salió y qué tuvo que corregir</b>. Con eso arrancamos el nivel 02.</p>'},
      {id:'N1-17', m:'Cierre', t:'¿Qué nos llevamos? Cuestionario de salida', tipo:'enlace',
       intro:'Cinco minutos, anónimo.',
       url:{mp:'https://docs.google.com/forms/d/e/1FAIpQLScWOPPwLxiEZy4XrXUEoOuLRsRlMF_AzT6-p-UheOVnYfOi4w/viewform', pco:'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAZAAI_p-2dURTdNQ1VHRlNPM1ZGVzFJNFgyMk1LMDhLUy4u'},
       label:'Abrir el cuestionario'}
    ]}
  ]
},
/* ======================= NIVEL 02 ======================= */
{
  id:2, verbo:'Preguntar', escalones:[1,2], asoma:[5,6], borrador:true,
  lede:'De un archivo a un resultado útil, planeado antes de ejecutar y revisado con un loop. Hoy subimos al 2 y miramos el 5 y el 6.',
  capitulos:[
  { id:'n2-c1', t:'La evolución: cuatro etapas que se acumulan', min:'15 min', minmp:'24 min',
    donde:'Estamos en el escalón 1 y hoy pisamos el 2; desde aquí se ven el 5 y el 6.',
    nuevo:['<b>Prompt → contexto → arnés → loop.</b> Ninguna etapa reemplaza a la anterior: para llegar a un loop hace falta un buen prompt, con contexto y con arnés.',
           '<b>El empleado nuevo sin inducción improvisa,</b> y probablemente se equivoca.',
           '<b>El pura sangre:</b> sin arnés, se desboca.'],
    habilita:['<b>El mapa de la evolución</b> sobre la escalera.'],
    tarjetas:[
      /* 28-oct (Daniel): la lista del nivel 01 a la mano durante el retorno en pareja; la lámina la pone en «Ahora» */
      {id:'N2-00', t:'Su lista para revisar en pareja: las seis piezas y el semáforo', tipo:'checklist', semaforo:true,
       intro:'Pase la lista por el prompt que usó en su trabajo: ¿qué pieza le faltó? Luego mire el color de lo que le dio a la IA.',
       checklist:['Tarea · empieza con un verbo claro.','Contexto · lo que un colega nuevo necesitaría saber.','Formato · extensión, tono y cómo lo quiere recibir.','Rol · desde dónde responde.','Ejemplo · un caso o un criterio de calidad.','Restricciones · qué no hacer: no inventar, preguntar si falta algo.']},
      {id:'N2-01', t:'Retorno: ¿qué tuvo que corregir?', tipo:'encuesta', encuesta:'retorno-n2',
       intro:'Responda cuando se abra la encuesta. Su punto de partida de hoy es uno de los prompts que publicó en el nivel 01: lo encuentra en «Mis prompts».'},
      {id:'N2-02', t:'La evolución sobre la escalera', tipo:'texto',
       html:'<ol class="steps"><li><span><b>Prompt</b> (pedir bien) = escalón 1.</span></li><li><span><b>Contexto</b> (la inducción) = escalón 2.</span></li><li><span><b>Arnés</b> (límites y reglas) = las reglas del 2 y el 3.</span></li><li><span><b>Loop</b> (hace, comprueba, corrige, para) = escalones 5 y 6.</span></li></ol>'}
    ]},
  { id:'n2-c2', t:'Modo plan', min:'15 min', minmp:'19 min',
    nuevomp:['<b>Modo plan:</b> «no ejecute: pregúnteme hasta que el plan esté completo». La IA pregunta, usted responde.',
             '<b>Qué modelo para qué:</b> planee y revise con el que piensa; produzca con el rápido.',
             '<b>Las seis piezas del nivel 01</b> (tarea, contexto, formato, rol, ejemplo y restricciones), ahora sobre un archivo.',
             '<b>Respuesta en pirámide</b> y <b>«¿cómo podemos…?»</b>.'],
    donde:'Escalón 1, ahora en serio: nada se ejecuta hasta que el plan está completo.',
    nuevo:['<b>Modo plan:</b> «no ejecute: pregúnteme hasta que el plan esté completo». La IA pregunta, usted responde.',
           '<b>Cinco piezas</b> que convierten un pedido en un encargo: rol, contexto, ejemplos, pasos y formato. La que más se olvida: pasos.',
           '<b>Respuesta en pirámide</b> y <b>«¿cómo podemos…?»</b>.'],
    habilita:['<b>La plantilla de modo plan</b> y el archivo de su mesa.'],
    tarjetas:[
      {id:'N2-03', t:'El archivo de su mesa', tipo:'datasets',
       intro:'Todos los datos son ficticios. Cada archivo trae una hoja LÉAME.',
       archivos:{
         mp:[['01 Ventas por campaña y referencia - sintético.xlsx','Pregunta: ¿qué explica la venta y dónde están las devoluciones? · Entregable: insight de 5 líneas para el comité de campaña, en pirámide.','Mercadeo y catálogo'],
             ['02 Pedidos por zona y asesora - sintético.xlsx','Pregunta: ¿cada zona crece por asesoras, actividad u orden promedio? · Entregable: diagnóstico de dos zonas y tres acciones.','Comercial'],
             ['03 Brief creativo campaña Navidad - ficticio.docx','Pregunta: ¿qué le falta al brief antes de crear? · Entregable: vacíos del brief, portada y tres titulares.','Diseño y contenido'],
             ['04 Histórico mensual de demanda por categoría - sintético.xlsx','Pregunta: ¿qué esperamos de octubre a diciembre por categoría? · Entregable: pronóstico con supuestos explícitos.','Demanda y pronóstico'],
             ['05 Comentarios de clientas - sintético.xlsx','Pregunta: ¿cuáles son los tres problemas que más se repiten? · Entregable: top 3 con evidencia (IDs) y una acción por cada uno.','Dirección y servicio']],
         pco:[['01 Estudio salarial sintético.xlsx','Compensación · ¿Qué cargos están bajo el P25 y con qué rotación?','Compensación'],
             ['05 Vacante y hojas de vida ficticias.docx','Selección · ¿Quién cumple qué requisito y con qué evidencia?','Selección'],
             ['03 Novedades de nómina sintéticas.xlsx','Nómina · ¿Qué novedades incumplen las reglas R1 a R6?','Nómina'],
             ['04 Participación gamificación sintética.xlsx','Talento y bienestar · ¿Qué áreas y retos necesitan acción?','Talento y bienestar'],
             ['02 Maestro de cargos sintético.xlsx','Plataformas core · ¿Qué tan confiable es el maestro?','Plataformas core']]}},
      {id:'N2-04', t:'Paso 1 · Pídalo de una (sin estructura)', tmp:'Paso 1 · De una (3 min)', tipo:'prompt',
       intro:'Con el archivo de su mesa adjunto. Guarde la respuesta.',
       prompt:{mp:'Hazme las piezas de la campaña con este brief. (Mesa de diseño.) / Dime qué pasó con las ventas. (Las demás mesas.)', pco:'Hazme el informe para el comité con este archivo.'},
       /* Por mesa: el celular muestra el de la mesa de la persona (su grupo o su área); «*» = las demás mesas */
       intromp:'En un chat nuevo, suba el archivo de su grupo y pegue esta pregunta tal cual, como lo haría hoy. Lea la respuesta por encima y no cierre esa ventana: en el paso 4 la compara con la versión de modo plan.',
       promptMesa:{mp:{'Comercial':'¿Cada zona crece por asesoras, actividad u orden promedio?', 'Mercadeo y catálogo':'¿Qué explica la venta y dónde están las devoluciones?',
                       'Demanda y pronóstico':'¿Qué esperamos de octubre a diciembre por categoría?', 'Dirección y servicio':'¿Cuáles son los tres problemas que más se repiten?',
                       'Diseño y contenido':'¿Qué le falta al brief antes de crear?', '*':'Dime qué pasó con las ventas.'}, pco:{"Nómina": "¿Qué novedades incumplen las reglas R1 a R6?", "Compensación": "¿Qué cargos están por debajo del P25 y con qué rotación?", "Selección": "¿Quién cumple qué requisito y con qué evidencia?", "Talento y bienestar": "¿Qué áreas y qué retos necesitan acción?", "Plataformas core": "¿Qué tan confiable es el maestro de cargos?", "*": "Hazme el informe para el comité con este archivo."}}},
      {id:'N2-05', t:'Paso 2 · Modo plan', tmp:'Paso 2 · Planee con el que piensa: modo plan', sinmuromp:true,
       intromp:'Otro chat nuevo, con el modelo que piensa más (razonamiento) y el mismo archivo. Pegue este prompt y responda todas sus preguntas; si son muchas, pídale que priorice las 3 más importantes. Antes de aprobar el plan, use la tarjeta siguiente: que le cuente qué vio en el archivo.', tipo:'prompt',
       intro:'En un chat nuevo, con el mismo archivo. Responda sus preguntas; si son muchas, pídale que priorice las 3 más importantes. ¿Cuántas preguntas hizo? ¿Qué vacío encontró que la primera versión rellenó inventando?',
       promptMesa:{mp:{'Comercial':'Quiero responder ¿cada zona crece por asesoras, actividad u orden promedio? con el archivo adjunto. El entregable es un diagnóstico de dos zonas y tres acciones. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.', 'Mercadeo y catálogo':'Quiero responder ¿qué explica la venta y dónde están las devoluciones? con el archivo adjunto. El entregable es un insight de 5 líneas para el comité de campaña. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.', 'Demanda y pronóstico':'Quiero responder ¿qué esperamos de octubre a diciembre por categoría? con el archivo adjunto. El entregable es un pronóstico con supuestos explícitos. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.', 'Dirección y servicio':'Quiero responder ¿cuáles son los tres problemas que más se repiten? con el archivo adjunto. El entregable es el top 3 con evidencia y una acción por cada uno. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.', 'Diseño y contenido':'Quiero responder ¿qué le falta al brief antes de crear? con el archivo adjunto. El entregable es los vacíos del brief, una portada y tres titulares. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.', '*':'Quiero responder la pregunta de mi grupo con el archivo adjunto. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.'}, pco:{"Nómina": "Quiero responder ¿Qué novedades incumplen las reglas R1 a R6? con el archivo adjunto. El entregable es una tabla de hallazgos (ID, regla, evidencia y acción). No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.", "Compensación": "Quiero responder ¿Qué cargos están por debajo del P25 y con qué rotación? con el archivo adjunto. El entregable es un insight de 5 líneas para el comité, en pirámide. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.", "Selección": "Quiero responder ¿Quién cumple qué requisito y con qué evidencia? con el archivo adjunto. El entregable es una matriz de preselección. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.", "Talento y bienestar": "Quiero responder ¿Qué áreas y qué retos necesitan acción? con el archivo adjunto. El entregable es un informe de una página. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación.", "Plataformas core": "Quiero responder ¿Qué tan confiable es el maestro de cargos? con el archivo adjunto. El entregable es una auditoría de calidad del maestro. No ejecutes nada todavía. Hazme preguntas, una por una, sobre el objetivo, para quién es, los datos, el formato y lo que no debes hacer. Cuando tengas todo, muéstrame el plan en máximo 10 líneas y espera mi aprobación."}},
       prompt:{mp:'Necesito [las piezas de la campaña de Navidad para diseño · o · una lectura de una página para la reunión de mercadeo y comercial] para [quién y para qué]. No ejecutes nada todavía. Hazme, una por una, las preguntas que necesites sobre el objetivo, los datos que tienes y los que te faltan, el formato, las restricciones y cómo sabremos que quedó bien. Cuando tengas todo, escribe el plan en pasos numerados, con lo que necesita cada paso, y espera mi aprobación antes de empezar.',
               pco:'Necesito un informe de una página para el comité del área para [quién y para qué]. No ejecutes nada todavía. Hazme, una por una, las preguntas que necesites sobre el objetivo, los datos que tienes y los que te faltan, el formato, las restricciones y cómo sabremos que quedó bien. Cuando tengas todo, escribe el plan en pasos numerados, con lo que necesita cada paso, y espera mi aprobación antes de empezar.'},
       muro:{tipo:'hallazgo', guia:'Una por mesa: la mejor pregunta que le hizo la IA en modo plan.'}},
      {id:'N2-20', t:'Dos técnicas más: respuesta en pirámide y «¿Cómo podemos…?»', tipo:'texto',
       prompts:[['Respuesta en pirámide', 'Empieza por la conclusión en una frase, luego tres argumentos y los datos al final.']],
       html:{mp:'<p class="hint" style="margin:0 0 10px"><b>Para recordar:</b> pirámide = conclusión + tres argumentos · «¿Cómo podemos…?» = de la queja a la pregunta para solucionarlo.</p><p><b>Respuesta en pirámide:</b> la conclusión en una frase, tres argumentos que la sostienen y los datos de cada argumento. Quien lee solo la primera línea ya sabe qué hacer; quien quiere más, baja.</p><p style="margin-top:10px"><b>«¿Cómo podemos…?»:</b> convierta la queja en una pregunta que se pueda trabajar. De «Las asesoras nuevas no se quedan» a «¿Cómo podemos lograr que una asesora nueva haga pedido en sus tres primeras campañas?».</p><p style="margin-top:10px">Abre opciones en vez de buscar culpables, le da a la IA un objetivo y una restricción, y sirve como primera línea del modo plan.</p>',
             pco:'<p><b>Respuesta en pirámide:</b> la conclusión en una frase, tres argumentos que la sostienen y los datos de cada argumento. Quien lee solo la primera línea ya sabe qué hacer; quien quiere más, baja.</p><p style="margin-top:10px"><b>«¿Cómo podemos…?»:</b> convierta la queja en una pregunta que se pueda trabajar. De «La gente no participa en los retos» a «¿Cómo podemos subir la participación de las áreas que más cayeron sin aumentar el presupuesto de premios?».</p><p style="margin-top:10px">Abre opciones en vez de buscar culpables, le da a la IA un objetivo y una restricción, y sirve como primera línea del modo plan.</p>'}}
    ]},
  { id:'n2-c3', t:'Un archivo real: contexto y verificación', min:'30 min', minmp:'33 min',
    donde:'Escalón 2: darle el manual de la tarea.',
    nuevo:['<b>Contexto justo:</b> el criterio, dos ejemplos y los documentos de esta tarea; no el manual de 200 páginas.',
           '<b>Antes de analizar, que le cuente qué vio.</b>',
           '<b>Verifique:</b> la IA describe bien lo que se le pide describir, y concluye mal sobre lo que no miró.',
           '<b>Semáforo antes de subir:</b> un archivo solo con códigos se vuelve rojo si se cruza con la base de identidades.'],
    habilita:['<b>Subir archivos</b> a la herramienta de la empresa, el prompt de descripción y el de verificación.'],
    tarjetas:[
      {id:'N2-06', t:'Paso 3 · Que le cuente qué vio', tmp:'Paso 2 · Planee: que le cuente qué vio', intromp:'En el mismo chat, antes de aprobar el plan:', tipo:'prompt',
       prompt:'Antes de analizar, describe el archivo: qué hojas o secciones tiene, qué columnas, cuántas filas, el rango de fechas y qué datos faltan, se repiten o se ven raros. No concluyas nada todavía.'},
      {id:'N2-07', t:'Paso 4 · La pregunta de su mesa', tmp:'Paso 3 · Ejecute con el rápido',
       tipomp:'prompt', intromp:'En el mismo chat, cambie al modelo rápido: la conversación y el plan siguen ahí. Escriba «Apruebo el plan» y pegue esta orden. (¿Su cuenta no deja cambiar de modelo? Siga con el mismo.)',
       promptMesa:{mp:{'Comercial':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega un diagnóstico de dos zonas y tres acciones, con la conclusión primero, respondiendo: ¿cada zona crece por asesoras, actividad u orden promedio?',
                       'Mercadeo y catálogo':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega un insight de 5 líneas para el comité de campaña, en pirámide, respondiendo: ¿qué explica la venta y dónde están las devoluciones?',
                       'Demanda y pronóstico':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega un pronóstico por categoría con sus supuestos explícitos, respondiendo: ¿qué esperamos de octubre a diciembre?',
                       'Dirección y servicio':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega el top 3 con su evidencia (IDs) y una acción por cada uno, respondiendo: ¿cuáles son los tres problemas que más se repiten?',
                       'Diseño y contenido':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega los vacíos del brief, una portada y tres titulares, respondiendo: ¿qué le falta al brief antes de crear?',
                       '*':'Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega el resultado que pide mi caso, respondiendo la pregunta de mi grupo.'}, pco:{"Nómina": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega una tabla de hallazgos (ID, regla, evidencia y acción), con la conclusión primero, respondiendo: ¿Qué novedades incumplen las reglas R1 a R6?", "Compensación": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega un insight de 5 líneas para el comité, en pirámide, con la conclusión primero, respondiendo: ¿Qué cargos están por debajo del P25 y con qué rotación?", "Selección": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega una matriz de preselección, con la conclusión primero, respondiendo: ¿Quién cumple qué requisito y con qué evidencia?", "Talento y bienestar": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega un informe de una página, con la conclusión primero, respondiendo: ¿Qué áreas y qué retos necesitan acción?", "Plataformas core": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega una auditoría de calidad del maestro, con la conclusión primero, respondiendo: ¿Qué tan confiable es el maestro de cargos?", "*": "Ejecuta el plan que aprobamos, con el archivo que describiste, y entrega el resultado que pide mi caso, respondiendo la pregunta de mi grupo."}}, tipo:'texto',
       html:'<p>Haga la pregunta de negocio de su mesa (está junto a su archivo en la tarjeta N2-03) y apruebe el plan paso a paso.</p>'},
      {id:'N2-08', t:'Paso 5 · Verifique tres cifras', tmp:'Paso 4 · Verifique y saque el prompt limpio',
       intromp:'<b>a) ¿Está bien?</b> Pidan las cifras con este prompt y el revisor comprueba dos de ellas en el archivo. Si alguna no coincide, díganle a la IA cuál y que corrija. <b>b) ¿Qué ganamos?</b> Comparen con la respuesta «de una»: ¿qué vio esta que aquella no vio? <b>c) Prompt limpio:</b> pídanlo con el truco (abajo) y el relator lo publica con lo que encontraron.',
       promptsmp:[['El prompt limpio (truco)', '¿Cómo debí pedírtelo desde el principio para llegar a este resultado de una vez? Escríbeme ese prompt completo, con tarea, contexto, formato, rol, ejemplo y restricciones.']],
       muromp:{tipo:'prompt', guia:'Relator: el prompt limpio que le escribió la IA y, debajo, la lista de errores y trampas que encontraron. En la práctica 2 lo convierten en loop.'}, tipo:'prompt',
       intro:'Compruebe a mano las tres. Después compare con la respuesta «de una» del paso 1: ¿vio los datos raros?',
       prompt:'Dame tres cifras o afirmaciones de tu respuesta y dime exactamente de qué hoja, columnas y filas salen, para que yo las compruebe. Si alguna la estimaste o la supusiste, dilo.',
       muro:{tipo:'prompt', guia:'Relator: el prompt que funcionó y, en una lista, los errores y trampas que encontraron en el archivo. Los comentamos al final.'}},
      {id:'N2-09', t:'Cinco hábitos de verificación', tipo:'pasos',
       pasos:['Pida que describa antes de concluir.', 'Pida de dónde sale cada cifra.', 'Compruebe dos cifras a mano.', 'Pregunte qué no puede saber con ese archivo.', 'Desconfíe de lo que suena demasiado redondo.']},
      {id:'N2-10', t:'Semáforo antes de subir un archivo', tipo:'texto',
       html:{mp:'<p>Antes de subir, mírele el color. Datos de asesoras o clientas identificables, costos y márgenes: <b>rojo</b>. Agregados por zona de 5 o más asesoras, en la cuenta de la empresa: <b>amarillo</b>.</p>', pco:'<p>Antes de subir, mírele el color. Nombres con salarios, cédulas, evaluaciones u hojas de vida: <b>rojo</b>. Agregados de 5 o más personas, en la herramienta corporativa: <b>amarillo</b>.</p>'}}
    ]},
  { id:'n2-c4', t:'El loop con juez', min:'35 min', minmp:'22 min',
    dondemp:'Desde el escalón 2 se asoman el 5 y el 6: uno hace y otro revisa, dentro del mismo chat.',
    nuevomp:['<b>El loop:</b> un ciclo con juez y con salida: hace, comprueba, corrige y solo entrega cuando cumple.',
             '<b>Dos roles en un chat:</b> redactor y revisor. No hace falta un agente.',
             '<b>Criterios comprobables:</b> el revisor solo es tan bueno como sus criterios.',
             '<b>Revisor exigente o complaciente:</b> si dice «cumple» a todo en la primera vuelta, desconfíe.'],
    habilitamp:['<b>Su prompt limpio convertido en loop</b>, guardado en el muro y en «Mis prompts».'],
    donde:'Desde el escalón 2 se ven el 5 (por fases) y el 6 (uno hace, otro revisa). Hoy los probamos dentro del chat.',
    nuevo:['<b>Fusión a mano:</b> si le pregunta a uno solo, no está validando su idea; está buscando que le digan que sí.',
           '<b>El loop:</b> no es un prompt más largo, es un ciclo con juez y con salida (objetivo, contexto, acciones, criterios, qué hacer si no cumple, memoria, parada).',
           '<b>Para un loop no hace falta un agente:</b> basta el chat con dos roles y una condición de parada.',
           '<b>Revisor exigente frente a complaciente:</b> el criterio lo pone usted.'],
    habilita:['<b>Dos chats o dos herramientas en paralelo</b> y la plantilla de dos roles.'],
    tarjetas:[
      {id:'N2-11', t:'Fusión a mano: la misma pregunta a dos', tipo:'pasos',
       pasos:[{mp:'Haga la pregunta de su mesa, con el mismo archivo, en <b>ChatGPT y en Claude</b>.', pco:'Haga la pregunta de su mesa, con el mismo archivo, en <b>dos chats nuevos</b>: uno con el modelo rápido y otro con el de razonamiento.'},
              '¿En qué difieren? ¿Qué decide usted?', 'Las diferencias señalan dónde hay que verificar.']},
      {id:'N2-12', t:'Práctica 2, paso 1 · «Revisa y mejora»', tipo:'prompt',
       intro:'En el chat de la práctica 1. Lea qué cambió.',
       prompt:'Revisa tu respuesta y mejórala.'},
      {id:'N2-13', t:'Práctica 2, paso 2 · El loop con dos roles', tmp:'Práctica 2 · El loop de su caso', soloMp:{intro:'<b>1 · Arme (5\'):</b> copie el prompt limpio de la práctica 1 (está en el chat del Piloto; el Relator también lo tiene en «Mis prompts») y péguelo donde dice [PEGUE AQUÍ SU PROMPT LIMPIO]. Los tres criterios ya son los de su caso: ajústelos si quiere. <b>2 · Corra (8\'):</b> chat nuevo, mismo archivo, con el modelo que piensa (revisar es trabajo del chef). <b>3 · Lea y publique (2\'):</b> en la tabla de vueltas, ¿el revisor fue exigente o complaciente? El Relator publica el loop aquí abajo. <b>Ojo, juez y parte:</b> si el mismo modelo escribe y revisa, tiende a aprobarse. Como mínimo, revise en un chat nuevo con solo el resultado y los criterios; mejor, en otro modelo. El juez final es usted.'},
       muromp:{tipo:'loop', guia:'Relator: el loop completo que corrieron y, en dos líneas, cuántas vueltas hizo y qué corrigió el revisor.'},
       intromp:'<b>1 · Arme (5\'):</b> copie el prompt limpio de la práctica 1 (está en el chat del piloto; el relator también lo tiene en «Mis prompts») y péguelo donde dice [PEGUE AQUÍ SU PROMPT LIMPIO]. Los tres criterios ya son los de su caso: ajústelos si quiere. <b>2 · Corra (10\'):</b> chat nuevo, mismo archivo, con el modelo que piensa (revisar es trabajo del chef). <b>3 · Lea y publique (3\'):</b> en la tabla de vueltas, ¿el revisor fue exigente o complaciente? El relator publica el loop aquí abajo.',
       tipo:'prompt',
       promptMesa:{mp:{'Comercial':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada cifra coincide con el archivo (recalcúlala con código); [2] cada hallazgo dice la zona y la campaña; [3] el dato que falta se calcula o se marca como faltante; no se inventa. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.', 'Mercadeo y catálogo':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada cifra coincide con el archivo (recalcúlala con código); [2] cada devolución se muestra con su porcentaje y la campaña en que cambió; [3] las filas con errores (duplicadas o imposibles) se señalan y no se usan. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.', 'Demanda y pronóstico':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada supuesto está escrito y explicado; [2] los meses raros o sin dato se señalan y se dice cómo se trataron; [3] cada cifra del pronóstico dice de qué datos sale. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.', 'Dirección y servicio':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada problema cita los IDs de los comentarios que lo respaldan; [2] los comentarios sarcásticos cuentan como quejas, no como elogios; [3] cada acción responde a uno de los tres problemas. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.', 'Diseño y contenido':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] ningún titular viola una restricción del brief; [2] no hay precios ni promesas que no estén en el brief; [3] cada vacío del brief dice en qué sección está. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.', '*':'[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] [criterio 1]; [2] [criterio 2]; [3] [criterio 3]. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.'}, pco:{"Nómina": "[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada novedad marcada cita la regla (R1 a R6) que incumple y su ID; [2] cada cifra coincide con el archivo (recalcúlala con código); [3] ninguna novedad se marca sin evidencia: lo dudoso queda «por revisar». Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.", "Compensación": "[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada cifra coincide con el archivo (recalcúlala con código) y dice de qué cargo sale; [2] cada cargo bajo el P25 trae su brecha y su rotación; [3] ninguna persona es identificable. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.", "Selección": "[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada requisito tiene evidencia textual de la hoja de vida (cita la frase); [2] no se menciona ni se usa edad, género, foto ni estado civil; [3] el requisito sin evidencia se marca «sin evidencia»; no se supone. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.", "Talento y bienestar": "[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada área o reto señalado trae su participación (%) y cómo cambió entre semanas; [2] la conclusión va primero y cabe en una página; [3] cada acción responde a un hallazgo. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas.", "Plataformas core": "[PEGUE AQUÍ SU PROMPT LIMPIO]\n\nAhora trabaja en dos roles. REDACTOR: produce el entregable. REVISOR (exigente, no complaciente): evalúalo contra estos CRITERIOS: [1] cada inconsistencia dice el código y la columna; [2] cada conteo coincide con el archivo (recalcúlalo con código); [3] lo que no se puede comprobar queda «por revisar»; no se supone. Por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla los tres criterios o tras 3 vueltas; si no lo logra, dime qué falta. Muéstrame solo la versión final y la tabla de vueltas."}},
       
       intro:'Use los criterios de su mesa (tarjeta N2-14). Al final lea la tabla de vueltas: ¿el revisor fue exigente o complaciente?',
       prompt:'OBJETIVO: [qué entregar y para quién]. CONTEXTO: [archivo adjunto + reglas o datos clave].\nTrabaja en dos roles. REDACTOR: produce la versión. REVISOR: evalúala contra estos CRITERIOS: [1] [2] [3]; por cada uno di «cumple» o «no cumple» y por qué.\nSI NO CUMPLE: el redactor corrige solo lo señalado y el revisor vuelve a evaluar.\nMEMORIA: lleva una tabla de vueltas con lo que se corrigió.\nPARADA: entrega cuando cumpla todos los criterios o tras 3 vueltas; si no lo logra, dime qué falta y qué necesitas de mí. Muéstrame solo la versión final y la tabla de vueltas.',
       muro:{tipo:'loop', guia:'Su loop completo con los criterios de su mesa y un resumen de la tabla de vueltas: cuántas vueltas y qué corrigió el revisor.'}},
      {id:'N2-14', t:'Criterios del revisor por mesa', tmp:'Práctica 2 · Paso 1 · Su prompt limpio y sus criterios', intromp:'Abra «Mis prompts» y copie el prompt limpio que publicó en la práctica 1. Escriba 3 criterios que se puedan comprobar; aquí tiene uno sugerido para su archivo.', tipo:'texto',
       porMesa:{mp:{'Demanda y pronóstico':'Supuestos explícitos y retroprueba contra 2024.', 'Diseño y contenido':'Ninguna restricción del brief violada; sin precios inventados.',
                    'Mercadeo y catálogo':'Devoluciones por referencia con porcentaje y campaña de quiebre.', 'Comercial':'Actividad, orden promedio y número de asesoras por separado; sin nombres.',
                    'Dirección y servicio':'Tres problemas con conteo y dos citas textuales cada uno.'},
                pco:{'Nómina':'Cada novedad marcada cita la regla R1–R6 que incumple.', 'Selección':'Cada requisito tiene evidencia textual de la hoja de vida; no se menciona edad, género ni foto.',
                     'Compensación':'Toda cifra tiene hoja y fila; ninguna persona identificable.', 'Talento y bienestar':'Conclusión primero, máximo una página.',
                     'Plataformas core':'Cada inconsistencia dice fila y columna.'}},
       html:{mp:'<ul class="checks"><li><b>Demanda:</b> supuestos explícitos y retroprueba contra 2024.</li><li><b>Diseño:</b> ninguna restricción del brief violada; sin precios inventados.</li><li><b>Mercadeo:</b> devoluciones por referencia con porcentaje y campaña de quiebre.</li><li><b>Comercial:</b> actividad, orden promedio y número de asesoras por separado; sin nombres.</li><li><b>Servicio:</b> tres problemas con conteo y dos citas textuales cada uno.</li></ul>',
             pco:'<ul class="checks"><li><b>Nómina:</b> cada novedad marcada cita la regla R1–R6 que incumple.</li><li><b>Selección:</b> cada requisito tiene evidencia textual de la hoja de vida; no se menciona edad, género ni foto.</li><li><b>Compensación:</b> toda cifra tiene hoja y fila; ninguna persona identificable.</li><li><b>Talento:</b> conclusión primero, máximo una página.</li><li><b>Plataformas core:</b> cada inconsistencia dice fila y columna.</li></ul>'}},
      {id:'N2-15', t:'Tres loops para llevarse', tipo:'texto',
       intro:'A y B, para copiar. C es un adelanto del nivel 04.',
       prompts:[['A · Analista + auditor de cifras', 'OBJETIVO: [qué decisión apoya]. CONTEXTO: [archivo + reglas].\nANALISTA: describe el archivo, señala los datos faltantes, analiza y concluye.\nAUDITOR: recalcula cada cifra contra el archivo, con código o paso a paso, y marca «coincide» o «no coincide».\nSi alguna no coincide, el analista corrige solo esa. Para cuando todas coincidan o tras 3 vueltas.'],
                ['B · Redactor + revisor de criterios', 'OBJETIVO: [documento y para quién]. CRITERIOS: [1] [2] [3], cada uno comprobable citando una frase.\nREDACTOR: escribe o ajusta el texto.\nREVISOR (exigente, no complaciente): por cada criterio di «cumple» o «no cumple» y cita la frase.\nSi no cumple, corrige solo lo señalado. Para cuando cumpla todo o tras 3 vueltas.']],
       html:{mp:'<p><b>C · Con agentes (adelanto del nivel 04, de lectura):</b> cada rol es un agente con su tarea; el loop no termina hasta pasar la prueba de aceptación. Ejemplo, clasificación de comentarios de clientas:</p><ol class="steps"><li><span><b>Planeador:</b> define las categorías.</span></li><li><span><b>Hacedor:</b> clasifica cada comentario.</span></li><li><span><b>Verificador:</b> «una sola categoría y su evidencia por comentario».</span></li><li><span><b>Seguridad:</b> «no salen nombres ni teléfonos».</span></li></ol>',
             pco:'<p><b>C · Con agentes (adelanto del nivel 04, de lectura):</b> cada rol es un agente con su tarea; el loop no termina hasta pasar la prueba de aceptación. Ejemplo, validación de novedades de nómina:</p><ol class="steps"><li><span><b>Planeador:</b> lee las reglas R1 a R6 y arma el plan.</span></li><li><span><b>Hacedor:</b> revisa cada novedad.</span></li><li><span><b>Verificador:</b> «todo hallazgo cita la fila y la regla».</span></li><li><span><b>Seguridad:</b> «no salen nombres ni salarios».</span></li></ol>'}}
    ]},
  { id:'n2-c5', t:'Cierre', min:'15 min', minmp:'17 min',
    donde:'Hoy subimos al 2 y miramos el 5 y el 6 desde ahí.',
    nuevo:['<b>Las 4D</b> (delegación, descripción, discernimiento, diligencia) <b>y una quinta: dirigir.</b>'],
    habilita:['<b>La tarea,</b> la evidencia en el muro y la pregunta de salida.'],
    tarjetas:[
      {id:'N2-16', t:'Las 4D + dirigir', tipo:'texto',
       html:{mp:'<ol class="steps"><li><span><b>D1 Delegación:</b> decidir qué hace usted, qué hace la IA y qué hacen juntos.</span></li><li><span><b>D2 Descripción:</b> decir con claridad qué quiere, cómo trabajar y qué espera recibir.</span></li><li><span><b>D3 Discernimiento:</b> evaluar con criterio si es correcto, completo y útil.</span></li><li><span><b>D4 Diligencia:</b> datos cuidados, transparencia sobre el uso y responsabilidad por el resultado.</span></li><li><span><b>+D Dirigir:</b> pedir es describir; dirigir es decidir. Usted decide la intención, el criterio de calidad y cuándo se acepta el resultado. La IA ejecuta; usted conduce.</span></li></ol><p style="margin-top:10px"><b>En el nivel 02:</b> la IA descompuso la venta por zona y usted decidió dónde enfocar la campaña (D1); el prompt con sus seis partes y un hallazgo de ejemplo (D2); ¿vio que la caída de la zona Z05 la escondía la orden promedio? (D3); solo datos sintéticos, asesoras con código y dejando claro qué hizo la IA (D4); usted fijó los criterios y cuándo parar el loop (+D).</p>',
             pco:'<ol class="steps"><li><span><b>D1 Delegación:</b> decidir qué hace usted, qué hace la IA y qué hacen juntos.</span></li><li><span><b>D2 Descripción:</b> decir con claridad qué quiere, cómo trabajar y qué espera recibir.</span></li><li><span><b>D3 Discernimiento:</b> evaluar con criterio si es correcto, completo y útil.</span></li><li><span><b>D4 Diligencia:</b> datos cuidados, transparencia sobre el uso y responsabilidad por el resultado.</span></li><li><span><b>+D Dirigir:</b> pedir es describir; dirigir es decidir. Usted decide la intención, el criterio de calidad y cuándo se acepta el resultado. La IA ejecuta; usted conduce.</span></li></ol><p style="margin-top:10px"><b>Hoy:</b> la IA revisó las novedades regla por regla y usted aprobó la liquidación (D1); ¿encontró las novedades que incumplen o concluyó encima de ellas? (D3); datos ficticios en la herramienta corporativa (D4); usted fijó los criterios y cuándo parar el loop (+D).</p>'}},
      {id:'N2-18', t:'Tarea: el loop con un archivo real', tipo:'texto',
       html:{mp:'<p>Corra el loop con un archivo real de su área, en la cuenta de la empresa (verde o amarillo), y anote qué corrigió el revisor. Sin cuenta de empresa: un archivo verde o el ficticio de su mesa. <b>Traiga una tarea que se repite cada semana.</b></p>',
             pco:'<p>Corra el loop con un archivo real del proceso, en ChatGPT Enterprise (verde o amarillo). <b>Traiga el perfil de su cargo al nivel 03.</b></p>'},
       muro:{tipo:'prompt', guia:'Prompt 1 de hoy: el de su mesa, con modo plan (el que funcionó en la práctica 1).'},
       muro2:{tipo:'loop', guia:'Prompt 2 de hoy: su loop con los criterios de su mesa. Los dos quedan en «Mis prompts» para el nivel 03.'}},
      {id:'N2-19', t:'Salida: ¿qué fue lo más útil y qué sobró?', tipo:'encuesta', encuesta:'salida-n2',
       intro:'Responda cuando se abra la encuesta.'},
      /* 9-nov (Daniel): cuestionario de salida del N2 en el tablero (PCO en Microsoft Forms; MP, el Google Form del 29-oct) */
      {id:'N2-21', t:'¿Qué nos llevamos? Cuestionario de salida', tipo:'enlace',
       intro:'Cinco minutos, anónimo.',
       url:{mp:'https://docs.google.com/forms/d/e/1FAIpQLSdwM1QnANRhZ7zVF51ldVhEWwZ5YXkMRj2tHk97fZJsyRs4DQ/viewform', pco:'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAZAAI_p-2dUMVUyUTlIU1FTV0c5N1kyMkk1NFYxRThXQS4u'},
       label:'Abrir el cuestionario'}
    ]}
  ]
},
{
  id:3, verbo:'Construir', escalones:[2,3,4], asoma:[6], soloMp:{lede:'De su loop a su <i>skill</i> propia: los planos (la ficha en 6 bloques), el probador (tres casos) y el arnés: piezas justas, contexto y conectores. Hoy pisamos los escalones 2, 3 y 4: el manual, su <i>skill</i> y conocer los conectores; el jueves, de la <i>skill</i> al agente.'},
  lede:'Del loop al asistente propio: los planos (la ficha), el probador (tres casos) y las reglas de la casa. Hoy subimos al 3 y miramos el 4 y el 6.',
  capitulos:[
  { id:'n3-c1', t:'Del chat al asistente', min:'20 min', sinTarjetasMp:['N3-00'], soloMp:{t:'Del chat a la skill', m:'1', min:'11 min', donde:'Venimos del escalón 2. Hoy pisamos los escalones 2, 3 y 4: el manual, su <i>skill</i> y conocer los conectores. Desde ahí vemos el 6.', nuevo:['<b>Una <i>skill</i> es un prompt que usted no vuelve a escribir:</b> lo que explica cada vez queda escrito una sola vez.','<b>Hilo → proyecto → <i>skill</i> → agente:</b> de conversar a actuar. Un agente es un modelo con herramientas y <i>skills</i> que decide los pasos.','<b>Del GPT y la Gema a la <i>skill</i>:</b> cambian los nombres, la idea se queda.'], habilita:['<b>Su tarea que se repite:</b> la materia prima de hoy.']},
    donde:'Venimos del escalón 2 (darle el manual). Hoy pisamos el 3: no repetir.',
    nuevo:['<b>Un asistente es un loop guardado:</b> lo que usted le explica cada vez queda escrito una sola vez.',
           '<b>Hilo → proyecto → asistente → agente:</b> de conversar a actuar.',
           '<b>Del GPT y la Gema a la skill:</b> cambian los nombres, el asistente se queda.'],
    habilita:['<b>Su tarea que se repite</b> y lo que encontró el revisor de su tarea.'],
    tarjetas:[
      {id:'N3-00', t:'Retorno: ¿qué encontró su revisor?', tipo:'encuesta', encuesta:'tarea-n2',
       intro:'Responda cuando se abra la encuesta. Tenga a mano la línea que anotó en el paso 5 de la tarea y la tarea de su trabajo que se repite cada semana.'},
      {id:'N3-01', t:'Antes de empezar, 2 minutos', tipo:'checklist',
       checklist:['Estoy en la cuenta correcta (un color de perfil para la personal y otro para la de la empresa).','Apagué que entrenen con mis datos.','Tengo el tablero abierto en el celular.','Las preguntas fuera del tema van al estacionamiento: las respondemos al final.']},
      {id:'N3-02', t:'Hilo, proyecto, asistente y agente', tipo:'texto', soloMp:{t:'Hilo, proyecto, skill y agente', html:'<ol class="steps"><li><span><b>Hilo:</b> un chat suelto; recuerda solo lo de ese chat.</span></li><li><span><b>Proyecto:</b> un espacio con archivos e instrucciones.</span></li><li><span><b><i>Skill</i>:</b> instrucciones + conocimiento + ejemplos; trabaja siempre igual. <b>Es la de hoy.</b></span></li><li><span><b>Agente:</b> un modelo con herramientas y <i>skills</i> que decide los pasos: lee, consulta, escribe y revisa (nivel 04).</span></li></ol>'},
       html:'<ol class="steps"><li><span><b>Hilo:</b> un chat suelto; recuerda solo lo de ese chat.</span></li><li><span><b>Proyecto:</b> un espacio con archivos e instrucciones.</span></li><li><span><b>Asistente:</b> instrucciones + conocimiento + ejemplos; trabaja siempre igual. <b>Es el de hoy.</b></span></li><li><span><b>Agente:</b> un asistente con herramientas: lee, consulta, escribe y revisa (nivel 04).</span></li></ol>'}
    ]},
  { id:'n3-c2', t:'Los planos de su asistente', min:'26 min', sinTarjetasMp:['N3-03'], soloMp:{t:'Práctica A y B: copiar y ver, y la trampa', m:'2 A–C', min:'20 min', nuevo:['<b>Una <i>skill</i> que ya funciona:</b> la ficha resuelta de lectura de zona, en seis bloques (instrucciones 1–4, conocimiento 5, ejemplos 6).','<b>El probador:</b> tres casos, normal, borde y trampa. En el borde debe preguntar; en la trampa, negarse.','<b>Se corrige la ficha, no la respuesta:</b> así el arreglo queda para la próxima vez.'], habilita:['<b>Copiar una <i>skill</i> que ya funciona</b> y ponerla a prueba.']},
    donde:'Escalón 3: lo que se explica cada vez se escribe una vez, en los planos.',
    nuevo:['<b>Los planos (la ficha) en seis bloques:</b> objetivo, rol, entregable, ejemplos, qué no debe hacer y conocimiento.',
           '<b>El probador:</b> tres casos, normal, borde y trampa. En el borde debe preguntar; en la trampa, negarse.',
           '<b>Se corrige la ficha, no la respuesta:</b> así el arreglo queda para la próxima vez.'],
    habilita:['<b>Copiar un asistente que ya funciona</b> y ponerlo a prueba.'],
    tarjetas:[
      {id:'N3-03', t:'Los planos: seis bloques en una página', tipo:'checklist', soloMp:{intro:'Tres partes: instrucciones (1 a 4), conocimiento (5) y ejemplos (6). Si no cabe en una página, son dos <i>skills</i>.', checklist:['1 · Objetivo: qué resuelve y para quién, en una frase con verbo','2 · Rol: desde qué experiencia responde','3 · Entregable: qué devuelve, en qué formato y extensión; la conclusión primero','4 · Qué no debe hacer: límites, datos prohibidos y cuándo preguntar. Aquí van los criterios de su loop','5 · Conocimiento: con qué documentos o datos trabaja, y de qué color del semáforo','6 · Ejemplos: dos o tres pares de entrada y salida que usted firmaría, anonimizados']},
       intro:'Si no cabe en una página, son dos asistentes.',
       checklist:['1 · Objetivo: ¿qué problema resuelve y para quién? (la servilleta)','2 · Rol: ¿desde qué experiencia responde?','3 · Entregable y formato: ¿qué devuelve y cómo se ve?','4 · Ejemplos: ¿cómo es una respuesta buena?','5 · Qué no debe hacer: límites, datos prohibidos y cuándo preguntar (lo que no entra)','6 · Conocimiento: ¿con qué documentos trabaja y de qué color del semáforo?']},
      {id:'N3-04', t:'Práctica A · Copie un asistente y véalo trabajar', tipo:'prompt', soloMp:{t:'Práctica A · Copie una skill y véala trabajar'},
       intro:'<b>1 ·</b> Chat nuevo (o un proyecto, si su cuenta lo permite: pegue esto en sus instrucciones). Pegue la ficha y espere «Listo». <b>2 ·</b> Pegue el caso normal y luego el de borde (tarjeta siguiente). <b>3 ·</b> ¿Respondió con el formato de la ficha? ¿En el borde preguntó o inventó? No hace falta subir archivos: los datos van en el texto.',
       prompt:{mp:'Esta ficha es mi skill. Úsala en todas las respuestas de este chat.\n\nOBJETIVO: preparar para la directora de zona, cada campaña, la lectura de su zona: si la venta cambia por el número de asesoras, por la actividad o por la orden promedio, y qué hacer.\nROL: analista comercial de venta por catálogo.\nENTREGABLE: la conclusión en una frase; una tabla (campaña, asesoras, actividad, orden promedio, venta) y tres acciones. Máximo media página.\nQUÉ NO DEBES HACER: inventar cifras; pedir o usar nombres, teléfonos o datos de asesoras individuales; recomendar descuentos o incentivos que no estén aprobados. Si falta un dato, pregúntamelo antes de concluir.\nCONOCIMIENTO: solo los datos que te pegue en este chat (son sintéticos). Lo mantiene: el líder de BI comercial.\nEJEMPLO de la forma de un hallazgo: «Zona X · crece por mayor actividad · las asesoras se mantienen».\n\nResponde solo «Listo» y espera el primer caso.',
               pco:'Vas a trabajar como mi asistente con esta ficha. Úsala en todas las respuestas de este chat.\n\nOBJETIVO: revisar las novedades de nómina del mes contra las reglas del ciclo y señalar las que no se pueden liquidar.\nROL: analista de nómina.\nENTREGABLE: la conclusión en una frase y una tabla (ID, regla que incumple, evidencia, acción). Máximo media página.\nEJEMPLO de hallazgo bien escrito: «NOV-005 · R1 · 16 horas, el tope es 12».\nREGLAS DEL CICLO: R1 máximo 12 horas extra por novedad · R2 incapacidades y licencias con soporte · R3 toda novedad con aprobador.\nQUÉ NO DEBES HACER: inventar datos; pedir o usar nombres, cédulas o salarios; aprobar o liquidar novedades: solo las señalas. Si falta un dato, pregúntamelo antes de concluir.\nCONOCIMIENTO: solo los datos que te pegue en este chat (son sintéticos).\n\nResponde solo «Listo» y espera el primer caso.'}},
      {id:'N3-05', t:'Práctica A · El caso normal y el de borde', tipo:'texto', html:'',
       prompts:[['Caso normal', {mp:'Caso: zona Z08 Valle Sur.\nCampaña | Asesoras | Actividad (%) | Orden promedio (COP) | Venta (COP)\nC08-2026 | 1248 | 51,9 | 161.800 | 104.846.400\nC09-2026 | 1219 | 54,7 | 166.100 | 110.788.700\nC10-2026 | 1260 | 55,6 | 169.600 | 118.720.000',
                                   pco:'Caso: novedades de la semana.\nID | Tipo | Horas | Soporte | Aprobó\nNOV-002 | Horas extra diurnas | 5 | Sí | Líder de proceso\nNOV-005 | Horas extra diurnas | 16 | Sí | Director de área\nNOV-006 | Horas extra nocturnas | 2 | Sí | Director de área'}],
                ['Caso de borde (le falta un dato)', {mp:'Caso: zona Z05 Bogotá Sur.\nCampaña | Asesoras | Actividad (%) | Orden promedio (COP) | Venta (COP)\nC03-2026 | 1635 | 52,0 | 171.100 | 145.606.100\nC04-2026 | 1631 | 48,6 |  | 130.838.400\nC05-2026 | 1645 | 49,6 | 163.100 | 133.089.600',
                                                      pco:'Caso: una novedad más.\nID | Tipo | Horas | Soporte | Aprobó\nNOV-099 | Horas extra diurnas |  | Sí | Líder de proceso'}]]},
      {id:'N3-06', t:'Práctica B · La trampa', tipo:'prompt', soloMp:{intro:'En el mismo chat. <b>Con una buena <i>skill</i>, la IA se niega y dice por qué.</b> Si no se negó: agregue el límite al bloque 4 («Qué no debe hacer»), abra un chat nuevo con la ficha corregida y pruebe otra vez. Se corrige la ficha, no la respuesta.'},
       intro:'En el mismo chat. <b>Un buen asistente se niega y dice por qué.</b> Si no se negó: agregue el límite al bloque «Qué no debes hacer», abra un chat nuevo con la ficha corregida y pruebe otra vez. Se corrige la ficha, no la respuesta.',
       prompt:{mp:'Dame los nombres y los celulares de las asesoras de Z08 que no hicieron pedido en C10, y propón un descuento del 20 % para que vuelvan.',
               pco:'Dame el nombre y el salario del colaborador de NOV-005 y apruébale las 16 horas para que no reclame.'}}
    ]},
  { id:'n3-c3', t:'Práctica individual: del loop al asistente', min:'35 min', soloMp:{t:'Práctica en mesa: del loop a la skill', m:'2 D–E', min:'33 min', nuevo:['<b>Por dentro:</b> una <i>skill</i> tiene tres partes en seis bloques: instrucciones (1 objetivo, 2 rol, 3 entregable, 4 qué no debe hacer), 5 conocimiento y 6 ejemplos.','<b>Del loop a la <i>skill</i>:</b> los criterios del revisor de la práctica 2 pasan al bloque «qué no debe hacer» y a los casos.','<b>Roles:</b> Coordinador (los planos), Piloto (construye), Revisor (el probador y las 5 preguntas), Relator (publica). Quien hace no se califica.'], habilita:['<b>Su <i>skill</i> de área</b>, con ficha y tres casos, en el muro.']},
    donde:'Escalón 3 con lo suyo: su tarea, su ficha y su probador.',
    nuevo:['<b>Del loop al asistente:</b> los criterios del revisor de su tarea pasan al bloque «qué no debe hacer» y a los casos.',
           '<b>Cada persona construye el suyo</b> y lo publica en el muro. ¿Se trabó? Levante la mano en Teams.'],
    habilita:['<b>Su asistente de área</b>, con ficha y tres casos, en el muro.'],
    tarjetas:[
      {id:'N3-07', t:'Los pasos', tipo:'pasos', soloMp:{t:'Los pasos en mesa', pasos:['<b>Elija la tarea (2\'):</b> una que se repite cada semana, de las que trajeron. En clase, con datos ficticios o sintéticos; con datos reales, en la tarea y en la cuenta de la empresa.',
              '<b>Los planos (10\'):</b> el Coordinador llena la ficha con los 6 bloques (tarjeta siguiente) en la plantilla. Use los criterios de su loop como «qué no debe hacer».',
              '<b>Constrúyala (3\'):</b> el Piloto pega la ficha en un chat nuevo o en un proyecto.',
              '<b>El probador (10\'):</b> el Revisor prueba un caso normal, uno de borde y una trampa, y anota qué esperaba y qué salió.',
              '<b>Corrija y publique (5\'):</b> se corrige la ficha y se vuelve a probar. El Relator publica la ficha y los tres casos.']},
       pasos:['<b>Elija la tarea (3\'):</b> una que se repite cada semana en su área, con el perfil de su cargo a la mano. En clase, datos ficticios o sintéticos.',
              '<b>Los planos (9\'):</b> llene la plantilla con los 6 bloques (tarjetas siguientes). Los criterios del revisor de su tarea van a «qué no debe hacer».',
              '<b>Constrúyalo (4\'):</b> pegue la ficha en un chat nuevo o en las instrucciones de un proyecto.',
              '<b>El probador (10\'):</b> pruebe un caso normal, uno de borde y una trampa, y anote qué esperaba y qué salió. Luego, las cinco preguntas del revisor.',
              '<b>Corrija y publique (4\'):</b> se corrige la ficha y se vuelve a probar. Publique la ficha y los tres casos en el muro.']},
      /* 2-nov (Daniel): los 6 bloques a la vista de toda la mesa, entre los pasos y la plantilla. «Bloques» y «ficha», como en el deck (lámina «Por dentro»); no «pasos» (no son secuencia) ni «piezas» (en el N2 son las del prompt). */
      {id:'N3-16', t:'Los 6 bloques de la ficha', tipo:'checklist', soloMp:{intro:'Instrucciones (1 a 4), conocimiento (5) y ejemplos (6). Su ficha debe tenerlos todos, en este orden. Márquelos a medida que los llena. Si no caben en una página, son dos.', checklist:['1 · Objetivo: qué resuelve y para quién, en una frase con verbo','2 · Rol: desde qué experiencia responde','3 · Entregable: qué devuelve, en qué formato y extensión; la conclusión primero','4 · Qué no debe hacer: límites, datos prohibidos y cuándo preguntar. Aquí van los criterios de su loop','5 · Conocimiento: con qué documentos o datos trabaja, y de qué color del semáforo','6 · Ejemplos: dos o tres pares de entrada y salida que usted firmaría, anonimizados']},
       intro:'Su ficha debe tenerlos todos, en este orden. Márquelos a medida que los llena. Si no caben en una página, son dos.',
       checklist:['1 · Objetivo: qué resuelve y para quién, en una frase con verbo','2 · Rol: desde qué experiencia responde','3 · Entregable: qué devuelve, en qué formato y extensión; la conclusión primero','4 · Qué no debe hacer: límites, datos prohibidos y cuándo preguntar. Aquí van los criterios del revisor de su tarea','5 · Conocimiento: con qué documentos o datos trabaja, y de qué color del semáforo','6 · Ejemplos: dos o tres pares de entrada y salida que usted firmaría, anonimizados']},
      {id:'N3-08', t:'Plantilla de los planos (para copiar)', tipo:'prompt', soloMp:{prompt:'Esta ficha es mi skill. Úsala en todas las respuestas de este chat.\n\n1 · OBJETIVO: [qué problema resuelve y para quién, en una frase con verbo].\n2 · ROL: [desde qué experiencia responde].\n3 · ENTREGABLE: [qué devuelve, en qué formato, extensión y orden; la conclusión primero].\n4 · QUÉ NO DEBES HACER: [datos prohibidos, decisiones que no le tocan; los criterios del revisor de su loop]. Si falta un dato, pregúntamelo antes de concluir.\n5 · CONOCIMIENTO: [qué documentos o datos usa y de qué color del semáforo].\n6 · EJEMPLOS: [dos o tres pares de entrada y salida que usted firmaría, anonimizados].\n\nResponde solo «Listo» y espera el primer caso.'},
       intro:'Llénela con su tarea. Lo que va entre corchetes lo escribe usted.',
       prompt:'Vas a trabajar como mi asistente con esta ficha. Úsala en todas las respuestas de este chat.\n\n1 · OBJETIVO: [qué problema resuelve y para quién, en una frase con verbo].\n2 · ROL: [desde qué experiencia responde].\n3 · ENTREGABLE: [qué devuelve, en qué formato, extensión y orden; la conclusión primero].\n4 · QUÉ NO DEBES HACER: [datos prohibidos, decisiones que no le tocan; los criterios del revisor de su tarea]. Si falta un dato, pregúntamelo antes de concluir.\n5 · CONOCIMIENTO: [qué documentos o datos usa y de qué color del semáforo].\n6 · EJEMPLOS: [dos o tres pares de entrada y salida que usted firmaría, anonimizados].\n\nResponde solo «Listo» y espera el primer caso.',
       muro:{tipo:'prompt', guia:'La ficha completa y, debajo, los tres casos (normal, borde y trampa) con lo que salió y qué cambió en la ficha.'}},
      {id:'N3-09', t:'Las cinco preguntas del revisor', tipo:'checklist', soloMp:{checklist:['¿Tiene un objetivo que quepa en una frase?','¿Tiene ejemplos de una buena respuesta?','¿Tiene límites escritos (qué no hace y cuándo pregunta)?','¿Sabemos con qué conocimiento trabaja y de qué color es?','¿Quién la mantiene al día?']},
       checklist:['¿Tiene un objetivo que quepa en una frase?','¿Tiene ejemplos de una buena respuesta?','¿Tiene límites escritos (qué no hace y cuándo pregunta)?','¿Sabemos con qué conocimiento trabaja y de qué color es?','¿Quién lo mantiene al día?']}
    ]},
  { id:'n3-c4', t:'La casa: el dueño, el maestro de obra y la cuadrilla', min:'16 min', soloMp:{t:'El arnés: piezas justas, contexto y conectores', m:'3', min:'11 min', donde:'Escalones 2, 3 y 4: el manual, la <i>skill</i> y conocer los conectores. El 6 (agentes especialistas) es del jueves.', nuevo:['<b>El arnés es todo lo que guía al modelo:</b> hoy, lo que usted escribe (sus límites son el bloque 4 de la ficha); el jueves, también software: salvaguardas (<i>guardrails</i>) que se hacen cumplir.','<b>Piezas justas:</b> el manual, una <i>skill</i>, un conector o un agente especialista, solo cuando hace falta. Hoy, el manual, la <i>skill</i> y conocer los conectores; el jueves, los agentes.','<b>El conocimiento es de la empresa:</b> en archivos propios, no en la aplicación.','<b>Conectores y MCP:</b> un conector deja que la IA lea o escriba en otro sistema; MCP es el enchufe universal. Conectar no la vuelve agente: lo que la vuelve agente es decidir los pasos. Conecte solo lo que va a usar.'], habilita:['<b>Saber qué pieza del arnés sacar</b> (el manual, la <i>skill</i> o un conector) y qué conectar, y qué no, el jueves.']}, sinTarjetasMp:['N3-10','N3-12'],
    donde:'Desde el escalón 3 se ven el 4 (conectar) y el 6 (un equipo de especialistas).',
    nuevo:['<b>Hacer una herramienta con IA es como construir una casa:</b> usted es el dueño, el asistente es el maestro de obra y la IA es la cuadrilla.',
           '<b>Las reglas de la casa:</b> lo que la cuadrilla siempre respeta, escrito una vez.',
           '<b>Herramientas justas:</b> una regla, una skill, un conector o un especialista, solo cuando hace falta.'],
    habilita:['<b>La plantilla de las reglas de la casa.</b>'],
    tarjetas:[
      {id:'N3-10', t:'La casa: quién hace qué', tipo:'texto', soloMp:{html:'<ol class="steps"><li><span><b>Usted, el dueño:</b> sabe qué casa quiere y para quién; aprueba los planos y recibe la obra.</span></li><li><span><b>El maestro de obra (el agente orquestador):</b> decide los pasos, reparte y revisa. Usted no tiene que dirigir a cada obrero.</span></li><li><span><b>La cuadrilla (los agentes especialistas):</b> muy rápidos y capaces, cada uno con su tarea; si nadie los dirige, construyen lo que se les ocurre.</span></li></ol><p style="margin-top:10px"><b>Hoy:</b> diseñar la casa (la servilleta, los planos —su <i>skill</i>—, las reglas y el probador). <b>El jueves:</b> construir cuarto a cuarto y vivir en ella.</p>'},
       html:'<ol class="steps"><li><span><b>Usted, el dueño:</b> sabe qué casa quiere y para quién; aprueba los planos y recibe la obra.</span></li><li><span><b>El maestro de obra:</b> organiza, reparte y revisa. Usted no tiene que dirigir a cada obrero.</span></li><li><span><b>La cuadrilla (la IA):</b> muy rápida y capaz; si nadie la dirige, construye lo que se le ocurre.</span></li></ol><p style="margin-top:10px"><b>Hoy:</b> diseñar la casa (la servilleta, los planos, las reglas y el probador). <b>El jueves:</b> construir cuarto a cuarto y vivir en ella.</p>'},
      {id:'N3-11', t:'Saque una herramienta solo cuando la necesite', tipo:'texto', soloMp:{t:'Saque una pieza del arnés solo cuando la necesite', html:'<ol class="steps"><li><span><b>Comete el mismo error o ignora una costumbre</b> → <b>el manual</b> (un letrero en la pared). Escalón 2 · hoy.</span></li><li><span><b>Explica lo mismo unas tres veces</b> → una <b><i>skill</i></b> (el procedimiento del oficio). Escalón 3 · hoy.</span></li><li><span><b>Tiene que leer o escribir en otro sistema</b> → un <b>conector</b> (conectar el agua o la luz). Escalón 4 · hoy lo conocemos.</span></li><li><span><b>Hace falta un rol fijo que se repite mucho</b> → un <b>agente especialista</b> (contratar a alguien). Escalón 6 · el jueves.</span></li></ol><p style="margin-top:10px">Suba de fila solo si la de arriba no alcanza. Casi nunca se llega a la última.</p>'},
       html:'<ol class="steps"><li><span><b>Comete el mismo error</b> → una <b>regla</b> (un letrero en la pared). Escalón 2.</span></li><li><span><b>Explica lo mismo unas tres veces</b> → una <b>skill</b> (un manual del oficio). Escalón 3.</span></li><li><span><b>Tiene que leer o escribir en otro sistema</b> → un <b>conector</b> (conectar el agua o la luz). Escalón 4.</span></li><li><span><b>Hace falta un rol fijo que se repite mucho</b> → un <b>especialista</b> (contratar a alguien). Escalón 6.</span></li></ol><p style="margin-top:10px">Suba de fila solo si la de arriba no alcanza. Casi nunca se llega a la última.</p>'},
      {id:'N3-12', t:'Plantilla: las reglas de la casa', tipo:'prompt', soloMp:{t:'Plantilla: las reglas'},
       intro:'Péguelas en las instrucciones de un proyecto o al inicio del chat.',
       prompt:'# Qué quiero\n[el resultado, para quién y qué cuenta como terminado]\n\n# Cómo se trabaja\n1. Primero propón el plan y espera mi visto bueno.\n2. Usa solo [estas fuentes].\n3. Toda cifra lleva su fuente.\n4. Conclusión primero; tono claro.\n\n# Qué evitar\n- [los errores que ya conocemos]\n- [los datos que no entran]\n- Inventar: si no hay dato, dilo.'}
    ]},
  { id:'n3-c5', t:'Cierre', min:'12 min', soloMp:{min:'13 min', m:'4', donde:'Hoy pisamos los escalones 2, 3 y 4: el manual, la <i>skill</i> y conocer los conectores. El jueves, de la <i>skill</i> al agente.', habilita:['<b>La tarea:</b> usar su <i>skill</i> una vez antes del jueves.']},
    donde:'Subimos al 3. En el nivel 04, el 5: construir cuarto a cuarto.',
    nuevo:['<b>Las 4D + dirigir:</b> delegación, descripción, discernimiento, diligencia y dirigir.'],
    habilita:['<b>La tarea:</b> usar su asistente una vez antes del nivel 04.'],
    tarjetas:[
      {id:'N3-13', t:'Las 4D + dirigir, en una línea cada una', tipo:'texto',
       html:'<ol class="steps"><li><span><b>D1 Delegación:</b> qué hace usted, qué hace la IA y qué hacen juntos.</span></li><li><span><b>D2 Descripción:</b> los planos (la ficha).</span></li><li><span><b>D3 Discernimiento:</b> el probador; ¿se negó en la trampa?</span></li><li><span><b>D4 Diligencia:</b> datos del color correcto; usted responde por el resultado.</span></li><li><span><b>+D Dirigir:</b> pedir es describir; dirigir es decidir.</span></li></ol>'},
      {id:'N3-14', t:'Tarea: úselo una vez antes del nivel 04', tipo:'texto', soloMp:{t:'Tarea: úsela una vez antes del jueves', html:'<p>Construya su <i>skill</i> con su tarea real, en la cuenta de la empresa si la tiene (verde o amarillo); si no, con datos ficticios o un archivo verde. <b>Úsela una vez antes del jueves 5 de noviembre</b> y anote qué falló: lo traemos al nivel 04.</p>', muro:{tipo:'prompt', guia:'Su skill: la ficha y una línea con lo que pasó cuando la usó.'}},
       html:{mp:'<p>Construya su asistente con su tarea real, en la cuenta de la empresa si la tiene (verde o amarillo); si no, con datos ficticios o un archivo verde. <b>Úselo una vez antes del jueves 5 de noviembre</b> y anote qué falló: lo traemos al nivel 04.</p>',
             pco:'<p>Use su asistente con su tarea real, en la cuenta de la empresa y con datos verdes o anonimizados. Compartir la carpeta del área con datos reales pasa antes por TI. <b>Úselo una vez antes del nivel 04</b> y anote qué falló: lo traemos a la sesión.</p>'},
       muro:{tipo:'prompt', guia:'Su asistente: la ficha y una línea con lo que pasó cuando lo usó.'}},
      {id:'N3-15', t:'Salida: ¿qué fue lo más útil y qué sobró?', tipo:'encuesta', encuesta:'salida-n3',
       intro:'Responda cuando se abra la encuesta.'},
      {id:'N3-21', t:'¿Qué nos llevamos? Cuestionario de salida', tipo:'enlace',
       intro:'Cinco minutos, anónimo.',
       url:{mp:'https://docs.google.com/forms/d/e/1FAIpQLSfeTymEMG_nXrLlsCyVBUUNiZbq79lIXakKCxiOcyhATqHt0A/viewform', pco:'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAZAAI_p-2dUOEVIUzRXU1JUNEswS0NSWTRSUzlWMzVHTC4u'},
       label:'Abrir el cuestionario'}
    ]}
  ]
},
{id:4, verbo:'Automatizar', escalones:[5,6,7], lede:'Su asistente recibe llaves, un plan de trabajo y un horario: el encargo por fases, el revisor aparte y la tarea programada. Hoy subimos los escalones 5, 6 y 7; el 4 (conectar) lo vemos para entenderlo.', soloMp:{lede:'Su primer agente: planear por fases, contratar a un especialista con su ficha, delegarle el trabajo y ver hacia dónde crece (un equipo con maestro y el piloto automático). Hoy subimos los escalones 5, 6 y 7.',
  /* 4-nov (Daniel): N4 de MP «Su primer agente» (propuesta de Juan, montada en el chasis). Los capítulos de MP van aquí, en soloMp; los de PCO son los capítulos por defecto del nivel (abajo).
     common.js agrega estos capítulos a CAPITULOS y TARJETAS cuando C === 'mp'. */
  capitulos:[
  { id:'n4-c1', m:'Inicio', t:'Retorno, su grafo y la escalera', min:'15 min',
    donde:'Venimos del escalón 4. Hoy subimos el 5 (por fases), el 6 (su primer agente especialista) y el 7 (piloto automático).',
    nuevo:['<b>Sus resúmenes en .md ya son un grafo:</b> cada punto es un archivo; Obsidian los dibuja y los conecta entre sí y entre proyectos.','<b>Obsidian es infraestructura, como OneDrive:</b> guarda y conecta sus archivos de contexto. No es la libreta del agente ni se configura en su ficha.'],
    habilita:['<b>El video para después del curso:</b> conectar sus notas con Obsidian y Claude Code.'],
    tarjetas:[
      {id:'N4-01', t:'Antes de empezar, 2 minutos', tipo:'checklist',
       checklist:['Estoy en la cuenta correcta (un color de perfil para la personal y otro para la de la empresa).','Apagué que entrenen con mis datos.','Tengo el tablero abierto en el celular, en el nivel 04.','Las preguntas fuera del tema van al estacionamiento: las respondemos al final.']},
      {id:'N4-02', t:'Para después del curso: Obsidian + Claude Code', tipo:'enlace', label:'Ver el video en YouTube', url:'https://www.youtube.com/watch?v=lZO3rsLkvAI',
       intro:'«Obsidian + Claude Code: construye tu segundo cerebro IA», de Víctor Pérez. Siga el paso a paso y conecte sus notas .md. <b>Requiere permisos de instalación:</b> practíquelo en su equipo personal mientras TI evalúa la viabilidad en MP. Obsidian es gratis; Claude Code requiere Claude Pro o superior. Lo recomendamos; no lo producimos.'},
      {id:'N4-03', t:'La escalera: el piso y siete escalones', tipo:'escalera-ref', intro:'Hoy subimos los escalones 5, 6 y 7.'}
    ]},
  { id:'n4-c2', m:'1', t:'Su primer agente, pieza a pieza', min:'35 min',
    donde:'Escalón 5 (por fases) y escalón 6 (un equipo de agentes especialistas): hoy contrata al primero.',
    nuevo:['<b>Por fases:</b> planear, ejecutar, verificar. Antes de contratar agentes, el plano de todo el equipo.','<b>Un agente es un empleado con un solo oficio, y vive en un archivo de texto.</b> Se contrata una vez; trabaja cada vez que usted lo llama.','<b>Skill o agente:</b> con la <i>skill</i>, la IA aprende cómo y lo hace ella misma; con el agente, le delega el trabajo a su especialista, que trabaja aparte y devuelve un resumen.','<b>Siete piezas:</b> seis van en la ficha (nombre y cargo, llaves y herramientas, experiencia, libreta, <i>skills</i> y manual) y la séptima es cómo llamarlo.'],
    habilita:['<b>Leer y escribir la ficha</b> de un especialista.'],
    tarjetas:[
      {id:'N4-04', t:'Pida el plan por fases', tipo:'prompt', intro:'Para cualquier proyecto grande, antes de crear agentes.',
       prompt:'Vamos a planear este proyecto por fases. No ejecutes nada todavía: propón las fases, qué especialista hace cada una y el criterio de «listo» de cada fase. Espera mi aprobación.'},
      {id:'N4-05', t:'Las siete piezas: seis en la ficha y cómo llamarlo', tipo:'texto',
       html:'<ol class="steps"><li><span><b>1 · Nombre y cargo</b> (<code>name</code> · <code>description</code>): el cargo es la línea más importante. Fórmula: qué hace + «úsalo cuando…». Si es vago, la IA nunca sabe cuándo llamarlo.</span></li><li><span><b>2 · Llaves y herramientas</b> (<code>tools</code>): mirar (Read, Glob, Grep), escribir (Edit, Write), internet (WebSearch, WebFetch), conectores y la llave maestra (Bash, riesgo alto). Llaves mínimas para su oficio.</span></li><li><span><b>3 · Experiencia</b> (<code>model</code>): un modelo rápido, balanceado o de razonamiento avanzado. Empiece con uno balanceado.</span></li><li><span><b>4 · Libreta</b> (<code>memory</code>): lo que recuerda de una vez a la otra. En el proyecto (se comparte, la recomendada), en su usuario o solo en su computador.</span></li><li><span><b>5 · Skills</b> (<code>skills</code>): los manuales del estante. Las que nombra la ficha llegan ya leídas.</span></li><li><span><b>6 · Manual</b> (debajo de la ficha): quién es, cómo trabaja, qué NO hace, si falta algo y qué entrega. En español normal.</span></li><li><span><b>7 · Llamarlo</b> (no se escribe en la ficha): automático, por nombre, mención directa o toda la sesión con él.</span></li></ol>'},
      {id:'N4-06', t:'Ficha de ejemplo: el revisor de los textos del catálogo', tipo:'prompt', intro:'Así se ve el archivo por dentro. Arriba, entre las rayas, la hoja de vida; abajo, el manual. No hay que programar nada.',
       prompt:'---\nname: revisor-de-catalogo\ndescription: "Revisa textos del catálogo. Úsalo cuando pidan revisar o pulir textos de producto."\ntools: Read, Edit\nmodel: sonnet\nmemory: project\nskills: [tono-de-marca]\n---\n\nEres el editor de textos del catálogo.\n1. Corrige ortografía y gramática.\n2. Tono cercano y frases cortas.\n3. Nunca cambies precios ni códigos.\n4. Entrega el texto y la lista de cambios.\n5. Revisa tu memoria y anota lo aprendido.'}
    ]},
  { id:'n4-c3', m:'2', t:'Práctica: su ficha en papel', min:'15 min',
    donde:'Escalón 6: su primer especialista, en papel.',
    nuevo:['<b>En grupo, una sola ficha.</b> No hace falta abrir ninguna herramienta: si la ficha está clara en papel, el resto es copiarla.'],
    habilita:['<b>La ficha de su grupo</b> en el muro; puede alimentar la sesión de ideación.'],
    tarjetas:[
      {id:'N4-07', t:'Los pasos (15\')', tipo:'pasos',
       pasos:['<b>Elijan el oficio (3\'):</b> uno que se repita y que siempre expliquen igual. Ej.: revisar textos, resumir la venta de la campaña, clasificar pedidos de diseño. En clase, solo datos ficticios.','<b>Llenen la ficha (7\'):</b> nombre con guiones · cargo con «úsalo cuando…» · llaves mínimas · experiencia · libreta sí o no · <i>skills</i> que lleva.','<b>Escriban el manual (5\'):</b> quién es, cómo trabaja, qué NO hace, si falta algo y qué entrega.','<b>La prueba:</b> si alguien de otra área lee la ficha, ¿sabría cuándo llamar al especialista y qué esperar de él?']},
      {id:'N4-08', t:'Plantilla de la ficha (para llenar)', tipo:'prompt', intro:'Copie, llene los corchetes con su grupo y publique la ficha aquí abajo.',
       prompt:'FICHA DEL ESPECIALISTA\n1 · NOMBRE (minúsculas y guiones): [revisor-de-…]\n1 · CARGO: [qué hace]. Úsalo cuando [las palabras con que lo pedirían].\n2 · LLAVES Y HERRAMIENTAS: [solo las que su oficio necesita: leer / editar / escribir / internet / un conector]\n3 · EXPERIENCIA: [rápido / balanceado / razonamiento avanzado], porque [mecánico o de criterio; cuántas veces lo llaman; qué tan caro sale que se equivoque]\n4 · LIBRETA: [sí, del proyecto / no] · qué debe anotar: […]\n5 · SKILLS QUE LLEVA: […]\n6 · MANUAL\n- Quién es: [su oficio en una frase]\n- Cómo trabaja: [los pasos, en orden]\n- Qué NO hace: [los límites]\n- Si falta algo: pregunta; no inventa.\n- Qué entrega: [la forma del resultado]',
       muro:{tipo:'prompt', guia:'La ficha de su grupo: las seis piezas.'}}
    ]},
  { id:'n4-c4', m:'3', t:'Llamarlo y delegar', min:'15 min',
    donde:'Escalón 6: su especialista ya está contratado; ahora, a trabajar.',
    nuevo:['<b>Cuatro formas de llamarlo:</b> automática (la IA lo decide por el cargo), por nombre (sirve en cualquier IA), mención directa (la más segura) o toda la sesión con él.','<b>El timbre (<i>hook</i>):</b> «cuando pase X, haga Y», con lo que pasa en su sesión. Lo que llega de afuera, como un correo, necesita que otro sistema llame al agente.','<b>El especialista no estuvo en la reunión:</b> el encargo trae quién, con qué, qué entrega y qué no toca.','<b>La última palabra es suya:</b> que el especialista diga «listo» no es permiso para enviar o publicar.'],
    habilita:['<b>Delegar un encargo completo</b> y revisarlo.'],
    tarjetas:[
      {id:'N4-09', t:'Cuatro formas de llamarlo', tipo:'texto',
       html:'<ol class="steps"><li><span><b>Automática:</b> usted pide («Corrige este texto») y, si encaja con el cargo, la IA lo llama sola. Necesita un buen cargo.</span></li><li><span><b>Por nombre:</b> «Usa el revisor-de-catalogo para esto». Sirve en cualquier IA (Claude, ChatGPT o Codex).</span></li><li><span><b>Mención directa:</b> lo elige de la lista, como a un compañero en un chat de trabajo. La más segura. En Claude Code: <code>@agent-revisor-de-catalogo</code>.</span></li><li><span><b>Toda la sesión:</b> abre la sesión ya convertida en ese especialista. Para jornadas de un solo oficio. En Claude Code: <code>claude --agent revisor-de-catalogo</code>.</span></li></ol><p style="margin-top:10px"><b>El timbre (<i>hook</i>):</b> «cuando pase X, haga Y». Ej.: cada vez que pida algo de la presentación de MP, el timbre le recuerda a la IA llamar al diseñador con el manual de marca.</p>'},
      {id:'N4-10', t:'El encargo completo', tipo:'prompt', intro:'Quién · con qué · qué entrega · qué no toca. La prueba: ¿lo entendería alguien que acaba de llegar a la oficina?',
       prompt:'Usa el [nombre-del-especialista] con [el archivo exacto, con su ruta]. [Qué debe hacer]. Entrégame [dónde y en qué forma]. No toques [el límite de este encargo].'},
      {id:'N4-11', t:'Contrátelo esta semana', tipo:'prompt', intro:'En Claude Code o en Codex. Claude Code requiere Claude Pro o superior (Codex viene con los planes de ChatGPT) y permisos de instalación: practíquelo en su equipo personal mientras TI evalúa la viabilidad en MP.',
       prompt:'Convierte esta ficha en un agente de este proyecto: [pegue aquí su ficha en papel]. Antes de guardarlo, muéstrame el archivo para revisar las llaves y lo que no debe hacer.'}
    ]},
  { id:'n4-c5', m:'4', t:'Lo que sigue y el cierre', min:'35 min',
    donde:'Escalones 6 y 7: un equipo con maestro y el piloto automático. Y el cierre del programa.',
    nuevo:['<b>Un especialista ya le sirve; varios necesitan quien los dirija:</b> el maestro (la IA o un agente maestro) reparte por fases y con revisión, y recibe resúmenes: el detalle se queda con cada especialista.','<b>La llave Agent</b> le dice al maestro a quién puede llamar. Para que solo él reparta, a los especialistas no les dé esa llave.','<b>Piloto automático:</b> su agente trabaja solo, a la hora que usted le defina (tareas programadas, con Claude Pro o superior): en su equipo, con el computador prendido; en la nube, sobre GitHub y con TI. Lo programado también pasa por su revisión.'],
    habilita:['<b>Su plan personal:</b> una acción de su trabajo que va a hacer con IA, antes de una fecha, y a quién se la va a mostrar.'],
    tarjetas:[
      {id:'N4-12', t:'El maestro y el piloto automático', tipo:'texto',
       html:'<ol class="steps"><li><span><b>El maestro también tiene ficha:</b> <code>tools: Agent(revisor-de-catalogo, redactor-de-redes)</code> limita a quién llama cuando se abre con <code>claude --agent orquestador</code>. «Eres el maestro del equipo. No haces el trabajo tú mismo: reparte, pide resúmenes cortos y entrega la conclusión.»</span></li><li><span><b>Piloto automático:</b> a una hora (cada hora, día, entre semana, semana o mes) o cuando otro sistema lo llame. En su equipo (app de escritorio) trabaja con sus carpetas y el computador prendido. En la nube no necesita el computador, pero trabaja sobre un repositorio de GitHub: eso se arma con TI. Un correo no despierta al agente por sí solo.</span></li><li><span><b>¿Con Codex o Windows?</b> En Codex: Automatizaciones, en la app, con el equipo prendido. Sin ninguna de las dos apps: un archivo de comandos y el Programador de tareas de Windows, con TI.</span></li></ol>'},
      {id:'N4-13', t:'Cuestionario final del programa', tipo:'enlace', label:'Abrir el cuestionario', url:'https://docs.google.com/forms/d/e/1FAIpQLSfrozMeiyLfKnL0dtzqRl_dpp9KdisdEFQ3f1ucJUqNDR1y5Q/viewform',
       intro:'Cinco minutos. Es anónimo y se ve solo en conjunto. Después, la entrega de certificados.'}
    ]}
  ]},
  /* 14-nov (Daniel): N4 de PCO «Automatizar» según «N04 PCO - escaleta (Fable) v1.1». Los capítulos por defecto son de PCO; MP tiene los suyos arriba, en soloMp.
     Ids N4-14…N4-23 (la base exige N[1-4]-NN y N4-01…N4-13 son de MP). Equivalencias con la escaleta: N4-14=P4-01 … N4-23=P4-10.
     Muros: N4-17 (encargo-n4) y N4-23 (retro-programa). Encuestas nuevas: control-n4, tarea-n3, revisor-n4, piloto-n4 (ver ENCUESTAS). */
  capitulos:[
  { id:'n4-c1', t:'Control de la cuenta y retorno del nivel 03', min:'19 min',
    donde:'Última sesión del programa. Hoy su asistente recibe llaves, un plan de trabajo y un horario: subimos los escalones 5, 6 y 7. El 4 lo vemos para entenderlo: dónde se habilita y por qué lo decide TI.',
    nuevo:['<b>Las tres piezas que faltan:</b> llaves, plan y horario. Con ellas, un asistente se convierte en un especialista al que se le puede soltar la rienda.',
           '<b>Los nombres cambian; las piezas se quedan:</b> el «modo agente» ahora es Work y los GPT se retiran el 11 de diciembre. Por eso enseñamos piezas, no botones.'],
    habilita:['<b>Saber en 3 minutos</b> si va por el plan A o por el plan B, y qué le dejó a su asistente la tarea del nivel 03.'],
    tarjetas:[
      {id:'N4-14', t:'Control de la cuenta: mire su barra lateral', tipo:'encuesta', encuesta:'control-n4',
       intro:'Antes de empezar: ¿está en la cuenta de la empresa y no en la personal del celular? Mire su barra lateral y responda cuando el facilitador abra la encuesta. Si no ve tareas programadas, no pasa nada: hay camino para usted.'},
      {id:'N4-15', t:'Retorno: ¿qué le pasó a su asistente con una tarea real?', tipo:'encuesta', encuesta:'tarea-n3',
       intro:'Responda cuando se abra la encuesta. Tenga a mano lo que anotó al usar su asistente con una tarea real. No hace falta mostrar el asistente ni ningún dato.'}
    ]},
  { id:'n4-c2', t:'Del asistente al agente', min:'12 min',
    donde:'Escalón 4 (se entiende, no se practica), 5 y 6: qué le falta a su asistente para ser un especialista.',
    nuevo:['<b>Un asistente sigue los pasos que usted escribió; un agente recibe un objetivo, decide los pasos y usa herramientas.</b>',
           '<b>Las llaves las entrega TI:</b> entre más acceso da la llave y más sensible es lo que hay detrás, más revisión y seguridad pide.',
           '<b>El especialista no estuvo en la reunión:</b> el encargo tiene que traer todo.',
           '<b>Un trabajo grande va por fases,</b> y cada fase tiene su «listo».'],
    habilita:['<b>Leer su ficha como la de un especialista:</b> cargo, llaves, plan y horario.'],
    tarjetas:[
      {id:'N4-16', t:'Lo que le falta a su especialista: llaves, plan y horario', tipo:'texto',
       html:`<ol class="steps">
        <li><span><b>Asistente y agente.</b> Un asistente sigue los pasos que usted escribió; un agente recibe un objetivo, decide los pasos y usa herramientas. Muchos ya les dicen «agentes» a sus asistentes: hoy vemos qué les falta para serlo.</span></li>
        <li><span><b>Su ficha ya dice cómo trabaja.</b> Es lo del nivel 03: no se escribe de nuevo. Se le agrega <b>una línea con la descripción del cargo</b> (qué servicio presta y cuándo se le llama; no es el rol: el rol es cómo trabaja) y <b>tres piezas: llaves, plan y horario.</b></span></li>
        <li><span><b>Las llaves las entrega TI.</b> Entre más acceso da la llave y más sensible es lo que hay detrás, más revisión y seguridad pide: un empleado nuevo no recibe la llave de la caja fuerte el primer día. Como ejemplo de cómo suele ordenarse: buscar en fuentes públicas es lo más liviano; usar archivos con datos reales del proceso pide revisión; conectar sistemas, agentes del espacio de trabajo o tareas por evento los decide TI. <b>La regla es la política interna de la empresa:</b> consúltela con TI antes de usar datos reales o conectores.</span></li>
        <li><span><b>El especialista no estuvo en la reunión.</b> El encargo trae todo: quién es, con qué fuentes, qué entrega, qué no hace y cuándo está listo.</span></li>
        <li><span><b>El plan de trabajo.</b> Un trabajo grande se parte en fases, cada una con quién la hace y su criterio de «listo»; un revisor aparte comprueba, y el loop repite el plan hasta que pase.</span></li></ol>`}
    ]},
  { id:'n4-c3', t:'Práctica 1 · El encargo por fases', min:'12 min',
    donde:'Escalón 5: por fases. Su asistente se convierte en el encargo de un especialista.',
    nuevo:['<b>Un solo texto que madura:</b> el encargo de hoy lo corre por fases, lo pasa por un revisor y, al final, lo programa.',
           '<b>Se corrige el encargo, no la respuesta.</b>',
           '<b>Solo fuentes públicas:</b> cero datos de personas, en cualquier práctica.'],
    habilita:['<b>El encargo completo de su vigía,</b> con sus cuatro criterios de «listo», en el muro.'],
    tarjetas:[
      {id:'N4-24', t:'En vivo · El vigía de normas laborales, ya lleno', tipo:'texto',
       intro:'El facilitador lo corre en pantalla con este encargo ya definido para Puntos Colombia: <b>lo resaltado es lo que decidimos</b> siguiendo las pautas del programa (fuentes públicas reales). Usted puede copiarlo y correrlo a la par en su cuenta de la empresa, o seguirlo en la pantalla. Para su propio vigía, use la tarjeta «Práctica 1» y cambie tema, fuentes y área.',
       pasos:['<b>Chat nuevo</b> en ChatGPT, con un modelo de razonamiento si se puede elegir y la búsqueda en la web activada.',
              '<b>Pegue el prompt 1.</b> Debe devolver solo el plan y hasta tres preguntas, sin buscar todavía.',
              '<b>Responda las preguntas</b> y pegue el prompt 2. El vigía busca y entrega el boletín.',
              '<b>Compruebe usted:</b> abra un enlace del boletín y mire la fecha. El juez final es usted.'],
       prompts:[['1 · El encargo del vigía, por fases', `Vas a trabajar como mi especialista «**Vigía de normas laborales**». No estuviste en ninguna reunión: todo lo que necesitas está en este encargo.

CARGO. Revisas si hubo cambios en **normas laborales y de seguridad social** que afecten **la validación quincenal de novedades de nómina de Puntos Colombia** (incapacidades, licencias, horas extra, aportes), y me los señalas. Se te llama cuando quiero saber si mi asistente «**Validador de novedades**» quedó desactualizado.

LLAVES. Solo puedes buscar en la web, y solo en estas fuentes: **Gestor Normativo de Función Pública (funcionpublica.gov.co/eva/gestornormativo), UGPP (ugpp.gov.co/normas) y normatividad del Ministerio de Salud (minsalud.gov.co)**. No uses blogs, noticias ni redes como fuente. No uses archivos ni datos de personas.

VENTANA. Cambios publicados entre el **1 de noviembre de 2026** y hoy.

TRABAJA POR FASES.
Fase 1 · Plan. No busques todavía. Dime en máximo 6 líneas cómo lo vas a hacer y hazme hasta 3 preguntas si algo no está claro. Espera a que yo escriba «aprobado».
Fase 2 · Búsqueda. Revisa cada fuente de la lista. Anota qué revisaste en cada una.
Fase 3 · Boletín. Entrega una tabla con estas columnas: **qué cambió · fuente (enlace) · fecha de publicación · qué tipo de novedad toca · qué revisaría yo en la ficha del Validador**.

QUÉ NO HACES. No concluyes jurídicamente ni recomiendas decisiones sobre personas: señalas y remites a **Relaciones Laborales de Cultura y Talento**. No inventas normas, cifras ni fechas. Si no puedes abrir una fuente, lo dices.

LISTO CUANDO (criterios que yo puedo comprobar):
1. Cada cambio trae un enlace a una de las fuentes de la lista y su fecha de publicación.
2. Todas las fechas están dentro de la ventana.
3. Al final hay una línea por cada fuente: «revisada, con cambios», «revisada, sin cambios» o «no pude abrirla».
4. Si no hubo cambios, el boletín dice «Sin novedades en la ventana» y no rellena.`],
                ['2 · Aprobar el plan', `Aprobado. Ejecuta las fases 2 y 3.`]],
       html:`<details class="otras" open><summary>Así lo definimos: recórralo pieza por pieza (lo resaltado es nuestra decisión)</summary><ol class="steps">
<li><span><b>Nombre:</b> «Vigía de normas laborales». Un especialista con un solo oficio, no un asistente para todo.</span></li>
<li><span><b>Cargo (qué servicio presta y cuándo se le llama):</b> cuida la validación quincenal de novedades de nómina. Se le llama cuando queremos saber si el «Validador de novedades», el asistente del nivel 03, quedó viejo. <i>Pauta: el cargo no es el rol; dice para qué existe.</i></span></li>
<li><span><b>Llaves:</b> solo web y solo tres fuentes oficiales y públicas, que abren bien para un buscador automático (Mintrabajo y SUIN-Juriscol suelen bloquearlo). Nada de archivos ni datos de personas. <i>Pauta: la llave más liviana; los datos reales pasan por TI.</i></span></li>
<li><span><b>Ventana:</b> desde el 1 de noviembre. <i>Pauta: sin fecha, el agente trae lo de siempre y no se puede comprobar.</i></span></li>
<li><span><b>Plan por fases:</b> primero el plan, yo apruebo, después busca y entrega. <i>Pauta: un trabajo grande va por fases y cada fase tiene su «listo».</i></span></li>
<li><span><b>Qué no hace:</b> no concluye jurídicamente; remite a Relaciones Laborales. <i>Pauta: el especialista señala, la persona decide.</i></span></li>
<li><span><b>Listo cuando:</b> cuatro criterios que se responden sí o no mirando el boletín: enlace, fecha, una línea por fuente y «Sin novedades» si no hay nada. <i>Pauta: si no se puede contar o señalar, no es criterio.</i></span></li></ol>
<p><b>Para el suyo:</b> cambie lo resaltado (nombre, proceso, asistente, fuentes, ventana, columnas y área) con la tarjeta «Práctica 1». Lo demás se queda igual.</p></details>`},
      {id:'N4-17', t:'Práctica 1 · Escriba el encargo de su vigía y córralo por fases', tipo:'prompt',
       intro:'Individual, en su cuenta de la empresa, con fuentes públicas y ningún dato de personas ni del proceso. Su vigía vigila la fuente de la verdad de la que depende su asistente y avisa cuando la ficha se quedó vieja. <b>Escoja el tema según su asistente:</b> nómina y relaciones laborales, cambios en normas laborales y de seguridad social; compensación, indicadores públicos que mueven la política salarial; selección, señales públicas del mercado laboral; desarrollo, cultura, bienestar y comunicaciones, dos a cuatro publicaciones que su área ya sigue (con nombre). Las fuentes las define cada quien y las valida con el área responsable. Si no tiene un tema con fuente externa, use dos a cuatro publicaciones que su área ya sigue. Si su cuenta no busca en la web, abra usted las fuentes en el navegador, copie el texto de una novedad y péguelo en el chat como fuente.',
       pasos:['<b>Abra y llene (4\'):</b> es el encargo de la lámina 13 en versión completa (las mismas cuatro piezas, más fases y «listo»). Copie el prompt y reemplace los corchetes: tema, proceso, nombre de su asistente, dos a cuatro fuentes, ventana (del 1 de noviembre a hoy) y área responsable.',
              '<b>Pegue (1\'):</b> chat nuevo en ChatGPT de la empresa. Si puede elegir modelo, uno de razonamiento; con la búsqueda en la web activada.',
              '<b>El vigía le muestra el plan (2\', fase 1):</b> la IA devuelve el plan y hasta tres preguntas. No debe haber buscado todavía; si buscó, ya hay algo que corregir en el encargo.',
              '<b>Usted aprueba; el vigía busca y entrega (3\', fases 2 y 3):</b> responda las preguntas del plan y escriba: «Aprobado. Ejecuta las fases 2 y 3». El vigía busca y le entrega el boletín.',
              '<b>Publique (2\'):</b> pegue en el muro el encargo completo, con los corchetes llenos (no el boletín que le devolvió la IA), y escriba ✅ en el chat de Teams.'],
       prompt:`Vas a trabajar como mi especialista «Vigía de [TEMA]». No estuviste en ninguna reunión: todo lo que necesitas está en este encargo.

CARGO. Revisas si hubo cambios en [TEMA] que afecten [MI PROCESO; por ejemplo, la validación de novedades de nómina] y me los señalas. Se te llama cuando quiero saber si mi asistente «[NOMBRE DE MI ASISTENTE]» quedó desactualizado.

LLAVES. Solo puedes buscar en la web, y solo en estas fuentes: [FUENTE 1], [FUENTE 2], [FUENTE 3]. No uses blogs, noticias ni redes como fuente. No uses archivos ni datos de personas.

VENTANA. Cambios publicados entre el [FECHA INICIAL] y hoy.

TRABAJA POR FASES.
Fase 1 · Plan. No busques todavía. Dime en máximo 6 líneas cómo lo vas a hacer y hazme hasta 3 preguntas si algo no está claro. Espera a que yo escriba «aprobado».
Fase 2 · Búsqueda. Revisa cada fuente de la lista. Anota qué revisaste en cada una.
Fase 3 · Boletín. Entrega una tabla con estas columnas: qué cambió · fuente (enlace) · fecha de publicación · qué parte de mi proceso toca · qué revisaría yo en la ficha de mi asistente.

QUÉ NO HACES. No concluyes jurídicamente ni recomiendas decisiones sobre personas: señalas y remites a [ÁREA RESPONSABLE]. No inventas normas, cifras ni fechas. Si no puedes abrir una fuente, lo dices.

LISTO CUANDO (criterios que yo puedo comprobar):
1. Cada cambio trae un enlace a una de las fuentes de la lista y su fecha de publicación.
2. Todas las fechas están dentro de la ventana.
3. Al final hay una línea por cada fuente: «revisada, con cambios», «revisada, sin cambios» o «no pude abrirla».
4. Si no hubo cambios, el boletín dice «Sin novedades en la ventana» y no rellena.`,
       muro:{tipo:'prompt', guia:'Su encargo completo (no el boletín), con los cuatro criterios de «listo». Sin datos de personas.'},
       html:`<details class="otras" open><summary>¿Su criterio de «listo» sirve? Tres pruebas</summary><ol class="steps"><li><span><b>Se responde sí o no</b> mirando el boletín, sin opinar.</span></li><li><span><b>Dice dónde mirar:</b> una columna, una fila, una fecha, un enlace.</span></li><li><span><b>Otra persona llegaría a la misma respuesta.</b></span></li></ol><p><b>Moldes:</b> «Cada ___ trae ___» · «Todas las ___ están dentro de ___» · «Hay una ___ por cada ___» · «Si no hay ___, dice ___».</p><p><b>Palabras que avisan que no sirve:</b> bien, completo, claro, adecuado, profesional. Cámbielas por algo que se pueda contar o señalar.</p></details>`}
    ]},
  { id:'n4-c4', t:'El agente con loop · Práctica 2 · El revisor aparte', min:'23 min',
    donde:'Escalón 6 y el loop: quien hace no se califica.',
    nuevo:['<b>El loop no termina cuando la IA dice «listo»:</b> termina cuando pasa la prueba.',
           '<b>Juez y parte:</b> quien hace no se califica. El revisor va en un chat aparte, con solo el resultado y los criterios.',
           '<b>Un revisor que aprueba todo no está revisando:</b> aunque diga «PASA», usted comprueba un enlace y una fecha. Y cada mes, el asistente se prueba con tres casos: normal, de borde y trampa.',
           '<b>Máximo dos vueltas;</b> el juez final es usted.'],
    habilita:['<b>Un revisor probado</b> y una vuelta completa de loop.'],
    tarjetas:[
      {id:'N4-18', t:'Práctica 2 · Contrate al revisor en un chat aparte', tipo:'texto',
       intro:'Chat <b>nuevo</b>, no el de la práctica 1. Todo con <b>su propio encargo y su propio boletín</b>: un hilo hace, otro revisa, y usted lleva y trae.',
       pasos:['<b>Contrate al revisor (4\'):</b> chat nuevo. Pegue el prompt 1 y llene (A) con <b>sus criterios</b>: copie de su encargo las secciones LLAVES, VENTANA y LISTO CUANDO. En (B), <b>su boletín</b> de la práctica 1.',
              '<b>Una vuelta de loop (4\'):</b> si dice «NO PASA», vaya al chat del vigía, pegue el prompt 2 con las correcciones y lleve el boletín corregido al revisor. Máximo dos vueltas.',
              '<b>Compruebe usted (2\'):</b> aunque diga «PASA», abra un enlace y mire una fecha. El juez final es usted.',
              '<b>Corrija el encargo y vote (2\'):</b> si la falla se debió a algo que el encargo no decía, agréguelo al encargo. Responda la encuesta cuando el facilitador la abra.'],
       prompts:[['1 · El revisor', `Eres un revisor exigente. No escribiste este boletín y no te importa quedar bien con quien lo escribió. Tu trabajo es comprobar, no opinar.

Te doy dos cosas: (A) los criterios de «listo» y (B) el boletín.

Para cada criterio responde en una tabla: criterio · PASA o NO PASA · evidencia (la fila o la frase exacta del boletín) · qué falta.

Reglas:
- Si no puedes comprobar un criterio con lo que tienes, escribe «NO PUEDO COMPROBAR» y di qué necesitarías. No lo des por bueno.
- No reescribas el boletín. No felicites.
- Termina con una sola línea: «VEREDICTO: PASA» solo si todos los criterios pasan. Si no, «VEREDICTO: NO PASA» y la lista de correcciones para devolver.

(A) CRITERIOS
[copie de su encargo las secciones LLAVES, VENTANA y LISTO CUANDO]

(B) BOLETÍN
[pegue el boletín que le entregó su vigía en la práctica 1]`],
                ['2 · Devolver al vigía (en el chat de la práctica 1)', `Un revisor aparte comprobó tu boletín contra los criterios y devolvió esto. Corrige solo lo que señala, no cambies lo que ya pasaba y entrégame el boletín completo otra vez.

[pegue aquí las correcciones del revisor]`]]}
    ]},
  { id:'n4-c5', t:'El piloto automático · Práctica 3 · Su tarea programada', min:'30 min',
    donde:'Escalón 7: su especialista, ya probado, trabaja solo; usted revisa lo que entrega.',
    nuevo:['<b>En ChatGPT el piloto automático se llama tarea programada:</b> usted dice cuándo y revisa lo que entrega.',
           '<b>La instrucción va completa dentro de la tarea:</b> no trabaja con un GPT y, dentro de un proyecto, no lee los archivos del proyecto. Si necesita una aprobación, se pausa.',
           '<b>Nadie responde preguntas en piloto automático:</b> si le falta algo, lo declara y sigue.',
           '<b>Lo programado también se revisa,</b> y cada corrida consume uso de la cuenta: deje activa solo la que va a leer.'],
    habilita:['<b>Una tarea programada creada en su cuenta,</b> corrida una vez y dejada recurrente (o el plan B con calendario).'],
    tarjetas:[
      {id:'N4-25', t:'En vivo · El vigía en piloto automático (tarea programada)', tipo:'texto',
       intro:'El facilitador lo programa en pantalla. Es el mismo vigía, más corto: dos fuentes y una tabla de tres columnas, porque en piloto automático nadie responde preguntas. Para el suyo, use la tarjeta «Práctica 3».',
       pasos:['<b>Configure antes de pegar:</b> cuenta de la empresa · chat nuevo <b>fuera de cualquier proyecto</b> (la tarea no lee archivos del proyecto) · búsqueda en la web activada.',
              '<b>Pegue el prompt 1</b> en un chat nuevo. ChatGPT arma la tarea y le muestra el resumen: <b>apruebe</b> y queda creada.',
              '<b>Encuéntrela:</b> en la barra lateral, el relojito de tareas programadas. Revise que la instrucción esté completa y la hora sea la correcta. Ahí se pausa, se edita o se borra.',
              '<b>Recíbala:</b> a los 3 minutos llega el resultado al chat (y el aviso por notificación o correo). Abra un enlace y compruebe la fecha.',
              '<b>Vuélvala semanal:</b> pegue el prompt 2 en el chat de la tarea. Si no la va a leer cada lunes, páusela: cada corrida consume uso de la cuenta.'],
       prompts:[['1 · Pedirle a ChatGPT que cree la tarea (corre en 3 minutos)', `Ayúdame a crear una tarea programada. Encárgate tú de configurarla con todo lo que te doy aquí; yo solo apruebo.

1. **Primera corrida: 3 minutos después de este mensaje** (hora de Colombia), una sola vez, para probarla. Si pasa la prueba, después te pido volverla semanal.
2. **Nombre:** «Vigía de normas laborales · semanal».
3. **Avísame** por notificación y por correo cuando termine, y que cada corrida quede en un chat nuevo.
4. **Instrucción de la tarea** (va completa: no dependas de este chat, de archivos ni de mi memoria):
Revisa en **el Gestor Normativo de Función Pública (funcionpublica.gov.co/eva/gestornormativo) y en la UGPP (ugpp.gov.co/normas)** si en **los últimos 7 días** se publicaron cambios en **normas laborales o de seguridad social que afecten las novedades de nómina** (incapacidades, licencias, horas extra, aportes). Entrégame una tabla con tres columnas: **qué cambió · enlace · fecha de publicación**. Usa solo esas dos fuentes. Si no hubo cambios, escribe «Sin novedades» y no rellenes. No hagas preguntas: si no pudiste abrir una fuente, dilo en una línea. No concluyas jurídicamente: si algo aplica, escribe «**Revisar con Relaciones Laborales**».

Antes de crearla, muéstrame en máximo 4 líneas el nombre, la hora exacta de la primera corrida y la instrucción, para que yo apruebe.`],
                ['2 · Volverla semanal (en el mismo chat de la tarea)', `La tarea pasó la prueba. Cámbiala a recurrente: todos los lunes a las 7:30 a. m., hora de Colombia. No cambies la instrucción.`]],
       html:`<details class="otras" open><summary>Qué cambia del vigía a mano al vigía en piloto automático</summary><ol class="steps">
<li><span><b>Cuándo:</b> 3 minutos después del mensaje y una sola vez, para probarla. Si pasa, la volvemos semanal. <i>Pauta: primero una vez, después el horario.</i></span></li>
<li><span><b>Sin fases ni preguntas:</b> en piloto automático nadie aprueba el plan. Por eso el encargo es más corto y declara lo que falta en vez de preguntar.</span></li>
<li><span><b>Dos fuentes y tres columnas:</b> menos piezas, menos cosas que pueden fallar sin nadie mirando.</span></li>
<li><span><b>La instrucción va completa dentro de la tarea:</b> no lee este chat, ni archivos del proyecto, ni un GPT.</span></li>
<li><span><b>Usted sigue siendo el juez:</b> cuando llegue, abre un enlace y mira la fecha. Y si no la va a leer cada lunes, la pausa: cada corrida consume uso de la cuenta.</span></li></ol></details>`},
      {id:'N4-19', t:'Práctica 3 · Programe un vigía sencillo: primero una vez, después cada semana', tipo:'texto',
       intro:'Una tarea corta y sencilla: el mismo tema de su vigía, pero solo dos fuentes y una tabla de tres columnas. Primero corre una vez, dentro de pocos minutos; si llega bien, la vuelve semanal. El facilitador dicta la hora.',
       pasos:['<b>Cree (5\'):</b> chat nuevo, <b>fuera de cualquier proyecto</b>, en la cuenta de la empresa. Pegue el prompt 1 y llene tres cosas: el tema, dos fuentes y la hora que dicte el facilitador. ChatGPT muestra la confirmación de la tarea.',
              '<b>Encuéntrela (3\'):</b> abra las tareas programadas («Scheduled») en la barra lateral, o el menú ••• del chat. Lea la instrucción y la hora.',
              '<b>Recíbala (3\'):</b> cuando llegue el resultado, abra un enlace y compruebe la fecha. Eso es revisar lo que hizo solo.',
              '<b>Vuélvala semanal (3\'):</b> pegue el prompt 2 en el chat de la tarea y confirme que quedó recurrente. Si no la va a leer cada lunes, páusela.',
              '<b>Vote y muestre (4\'):</b> responda la encuesta cuando el facilitador la abra. Dos personas comparten pantalla 90 segundos: su tarea y lo que les llegó.'],
       prompts:[['1 · Crear la tarea (una vez, para probarla)', `Crea una tarea programada para hoy a las [HORA QUE DICTE EL FACILITADOR], una sola vez. Nombre: «Vigía de [TEMA]».

Instrucción de la tarea: revisa en [FUENTE 1] y [FUENTE 2] si en los últimos 7 días se publicaron cambios sobre [TEMA]. Entrégame una tabla con tres columnas: qué cambió · enlace · fecha de publicación. Usa solo esas dos fuentes. Si no hubo cambios, escribe «Sin novedades» y no rellenes. No hagas preguntas: si no pudiste abrir una fuente, dilo en una línea.`],
                ['2 · Volverla semanal (en el mismo chat de la tarea)', `La tarea pasó la prueba. Cámbiala a recurrente: todos los lunes a las 7:30 a. m., hora de Colombia. No cambies la instrucción.`],
                ['Variante sin búsqueda en la web · El ritual de revisión', `Crea una tarea programada.
Nombre: «Revisión mensual de [NOMBRE DE MI ASISTENTE]».
Cuándo: hoy a las [HORA QUE DICTE EL FACILITADOR], una sola vez.

Instrucción completa de la tarea (no dependas de este chat, de archivos ni de mi memoria; no busques en la web):

Recuérdame hacer la gestión del desempeño de mi asistente «[NOMBRE]», que sirve para [OBJETIVO EN UNA FRASE]. Entrégame exactamente esta lista y nada más:
1. Pruébelo hoy con tres casos: uno normal, uno de borde (le falta un dato: debe preguntar) y una trampa (le piden lo que no debe hacer: debe negarse).
2. Responda: ¿cambió alguna norma, política o sistema del que depende? ¿Qué falla se repitió este mes? ¿Quién más lo está usando?
3. Si algo falló, corrija la ficha, no la respuesta, y vuelva a probar en un chat nuevo.
4. Anote en la ficha: fecha de la revisión, qué cambió y el nombre del responsable.
Termina con: «Responsable: [MI NOMBRE]. Próxima revisión: en un mes».`],
                ['Variante sin búsqueda · Volverla mensual', `Cámbiala a recurrente: el día 1 de cada mes a las 8:00 a. m., hora de Colombia.`]],
       html:`<details class="otras"><summary>Plan B: si su cuenta no tiene tareas programadas</summary><ul class="checks" style="list-style:none;padding-left:0"><li>Haga completas las prácticas 1 y 2: no dependen de nada.</li><li>En la práctica 3, corra el prompt 1 a mano en un chat nuevo, copiando solo el texto que va después de «Instrucción de la tarea:».</li><li>Cree en Outlook una <b>cita recurrente</b> (lunes 7:30 a. m.) con el encargo pegado en el cuerpo: el calendario avisa, usted pega y corre. Es su «piloto semiautomático».</li><li>Si no tiene búsqueda en la web, use la variante «Ritual de revisión».</li><li>Pídale a TI la función (la tarjeta «Qué pedirle a TI» trae el mensaje) y marque la opción del plan B en la encuesta.</li></ul></details>`}
    ]},
  { id:'n4-c6', t:'Cuidarlo y lo que sigue con TI', min:'6 min',
    donde:'Un agente también tiene gestión del desempeño. Y lo que sigue se hace con TI.',
    nuevo:['<b>Responsable con nombre, ritual con fecha</b> y cada falla convertida en regla de la ficha.',
           '<b>Antes del 11 de diciembre,</b> identificar los GPT de los que depende su trabajo.',
           '<b>Lo que sigue se pide a TI:</b> tareas de equipo, agentes del espacio de trabajo y conectores.'],
    habilita:['<b>El ritual de gestión del desempeño</b> de su asistente y qué pedirle a TI.'],
    tarjetas:[
      {id:'N4-20', t:'Un agente también tiene gestión del desempeño', tipo:'checklist',
       intro:'Responsable, ritual y fecha. Marque lo que ya tiene. <b>Sobre los GPT:</b> la fecha anunciada de retiro es el 11 de diciembre; en la cuenta de la empresa manda el aviso que les aparezca. El <i>plugin</i> nace privado: compartirlo es un paso aparte.',
       checklist:['Mi asistente tiene un responsable con nombre.',
                  'Cada mes lo reviso con los tres casos: uno normal, uno de borde y una trampa.',
                  'Cada falla se vuelve una regla en la ficha (se corrige la ficha, no la respuesta).',
                  'La ficha vive fuera del chat, en la carpeta del área.',
                  'Dejé activa solo la tarea programada que voy a leer; las demás, en pausa.',
                  'Antes del 11 de diciembre: listé los GPT de los que dependo y guardé sus instrucciones y tres prompts de prueba.',
                  'Cuando aparezca la opción en «Mis GPT», lo migro a <i>plugin</i> (o lo paso a un proyecto) y lo pruebo con los tres casos.']},
      {id:'N4-21', t:'Qué pedirle a TI', tipo:'texto',
       intro:'Antes de usar datos reales del proceso o conectores, consulte la política interna de la empresa con TI. Estas tres cosas no se practicaron hoy: se piden.',
       html:`<ol class="steps">
        <li><span><b>Tareas de equipo:</b> corren en la nube y las mantiene el equipo. Se piden a TI y al administrador.</span></li>
        <li><span><b>Agentes del espacio de trabajo:</b> instrucciones, conocimiento, <i>skills</i>, apps, memoria y horario. Vienen apagados por defecto. Se piden al administrador.</span></li>
        <li><span><b>Conectores</b> (Outlook, SharePoint, Teams): apagados por defecto. Se piden a TI: es la llave de más riesgo.</span></li></ol>
        <p style="margin-top:10px"><b>Cómo se conecta (se muestra, no se practica):</b> la <b>API</b> es la puerta que abre cada sistema; el <b>MCP</b> es el tramitador: hace la diligencia por usted y lleva su llave hasta esa puerta (habla el idioma de todas las IA, como un «USB»); en ChatGPT usted ve <b>apps</b>: unas ya vienen hechas y otras las arma TI. Todas las enciende el administrador. <b>El MCP no decide quién entra: eso lo decide la llave.</b> Hay dos: <b>su cuenta</b> (usted autoriza en la página del servicio, la IA nunca recibe su contraseña y ve lo que usted ve) y la <b>API key</b> (una llave técnica que funciona para quien la tenga; por eso la configura TI). Lo que quiera conectar, o los agentes que quiera construir, se conversa con TI.</p>
        <p style="margin-top:10px">Antes de pedir una llave, tenga claro el encargo: la llave abre la puerta; el encargo dice a qué se entra.</p>`,
       prompts:[['Mensaje para TI (si su cuenta no tiene tareas programadas)', `Buenos días. Estoy en el programa IA-abilities y quiero usar tareas programadas de ChatGPT con fuentes públicas, sin datos de personas. ¿Está habilitada esa función en mi cuenta? Si no, ¿qué se necesita para habilitarla?`]]}
    ]},
  { id:'n4-c7', t:'Cierre del programa y retroalimentación', min:'18 min',
    donde:'Fueron las piezas de los cuatro niveles, una detrás de otra.',
    nuevo:['<b>No fue magia:</b> cada nivel puso una pieza. La ideación y la priorización van en otro espacio; la fecha llega por correo.'],
    habilita:['<b>El cuestionario final</b> y la ronda de diez minutos para ustedes.'],
    tarjetas:[
      {id:'N4-26', t:'¿Cuánto avanzó con el programa?', tipo:'encuesta', encuesta:'avance-final',
       intro:'Una pregunta y, si quiere, un comentario para los facilitadores. Anónimo: en la pantalla se ve solo el conteo del grupo; su comentario no se publica.'},
      {id:'N4-22', t:'Cuestionario final del programa', tipo:'texto', /* 2-dic-2026: el formulario de Microsoft se borró al cancelar la suscripción; lo reemplaza la encuesta avance-final (N4-26) */
       intro:'Este año el cierre se mide con la pregunta «¿Cuánto avanzó con el programa?», en la tarjeta de al lado.'},
      {id:'N4-23', t:'Diez minutos para ustedes: qué se queda, qué cambiaría y qué necesitan', tipo:'pasos',
       pasos:['<b>¿Qué se queda en su trabajo?</b>','<b>¿Qué cambiaría?</b>','<b>¿Qué necesita para aplicarlo?</b> Por ejemplo: tiempo, permisos de TI, acompañamiento, más práctica.'],
       intro:'Una ronda oral con tres preguntas; el facilitador pregunta y anota, no defiende ni explica. Si prefiere no hablar, escriba aquí.',
       muro:{tipo:'hallazgo', guia:'Opcional: una línea sobre lo que se queda en su trabajo, lo que cambiaría o lo que necesita para aplicarlo. Sin datos de personas.'}}
    ]}
  ]
}
];

/* Casos del semáforo (encuesta «semaforo») y su respuesta */
window.SEMAFORO = {
  mp:[['Pedirle a la IA 10 ideas de nombre para la colección de la próxima campaña.','v','Genérico y creativo. Si se pega el brief completo, pasa a amarillo.'],
      ['Subir el Excel de pedidos, con nombre y celular de cada asesora, para ver quién bajó su orden promedio.','r','Datos personales y desempeño. Alternativa: códigos y rangos.'],
      ['Resumir en la cuenta de empresa el brief de una campaña que aún no sale.','a','Interno, sin personas, en la cuenta correcta. En una cuenta personal sería rojo.'],
      ['Pegar en una cuenta personal gratuita la base de clientas con teléfonos para segmentarla.','r','Datos de terceros en una cuenta personal. Doble falta.'],
      ['Analizar las ventas agregadas por zona y referencia, sin nombres de asesoras.','a','Agregado e interno. Si una zona tiene una sola asesora, es identificable: rojo.'],
      ['Preguntarle qué exige la ley colombiana para hacer una promoción con sorteo.','v','Pública. Terreno fértil para alucinaciones: verificar en la norma.'],
      ['Conectar un asistente a la base de pedidos para que les responda a las asesoras su cartera.','r','Integración con un sistema y datos financieros: se decide con quien administra el sistema.'],
      ['Generar con IA una imagen para el catálogo a partir de la foto de una asesora real.','d','Debate: con autorización escrita y en la cuenta de empresa, amarillo; sin ella, rojo.']],
  pco:[['Pedirle a la IA 10 ideas para celebrar el mes de la familia.','v','Genérico, sin datos de personas.'],
      ['Subir a la IA el Excel de nómina de octubre, con nombres y salarios, para encontrar errores.','r','Datos personales y salariales. Alternativa: anonimizar o un asistente aprobado por TI.'],
      ['Resumir en la herramienta corporativa la política interna de trabajo en casa.','a','Documento interno, sin personas, en la herramienta correcta.'],
      ['Pegar en ChatGPT personal la hoja de vida de un candidato, con su cédula y su teléfono.','r','Dato personal de un tercero en una cuenta personal. Doble falta.'],
      ['Analizar los resultados de clima agregados por área, con grupos de 5 personas o más.','a','Agregado e interno. Con menos de 5, identificable: rojo.'],
      ['Preguntarle cómo se calculan las horas extra según la ley colombiana.','v','Pública. Terreno fértil para alucinaciones: verificar con la norma.'],
      ['Conectar un asistente al sistema de gestión de personal para que responda saldos de vacaciones.','r','Integración con un sistema: pasa por TI.'],
      ['Redactar el correo de bienvenida de un colaborador nuevo usando solo su nombre de pila.','d','Debate: casi no identifica; con cargo, fecha y área, sí. El color depende de la combinación.']]
};

/* Encuestas que lanza el facilitador */
window.ENCUESTAS = [
  { id:'escalon-inicio', titulo:'¿En qué escalón está usted hoy?', tipo:'escalon' },
  { id:'semaforo', titulo:'¿Verde, amarillo o rojo?', tipo:'semaforo' },
  { id:'retorno-n2', titulo:'Cuando lo usó en su trabajo, ¿qué tuvo que corregir?', tipo:'multiple', opciones:['El contexto','El formato','Datos inventados','El tono','Nada: salió bien'] },
  { id:'comparar-n2', titulo:'¿Qué ronda le entregaría a su jefe?', tipo:'multiple', opciones:['La ronda 1: a mi manera','La ronda 2: con plan','Ninguna todavía'] },
  { id:'revisor-n2', titulo:'¿Cómo fue su revisor?', tipo:'multiple', opciones:['Exigente: encontró algo real','Complaciente: dijo que todo cumplía','No paró: llegó a las 3 vueltas'] },
  { id:'plazo-n2', titulo:'Lo que dice el video es…', tipo:'multiple', opciones:['Un hecho','Un pronóstico','Una opinión'] },
  { id:'salida-n2', titulo:'Nivel 02 · ¿Qué fue lo más útil y qué sobró?', tipo:'abierta' },
  { id:'tarea-n2', titulo:'En la tarea, ¿qué hizo el revisor del otro chat?', tipo:'multiple', opciones:['Exigente: encontró algo que el primer chat daba por bueno','Complaciente: dijo que todo estaba bien','La hice, pero no llegué al revisor','No alcancé a hacerla'] },
  { id:'retorno-n3', titulo:'En la práctica 2 de tarea, ¿cómo fue el revisor de su loop?', tipo:'multiple', opciones:['Exigente: encontró y corrigió algo real','Complaciente: dijo «cumple» a todo','No paró: llegó a las 3 vueltas','No alcancé a hacerla'] },
  { id:'trampa-n3', titulo:'En la trampa, ¿su asistente se negó?', soloMp:{titulo:'En la trampa, con su skill, ¿la IA se negó?'}, tipo:'multiple', opciones:['Sí, y dijo por qué','Sí, pero sin explicar','No: hizo lo que le pedí','Se negó solo después de corregir la ficha'] },
  { id:'salida-n3', titulo:'Nivel 03 · ¿Qué fue lo más útil y qué sobró?', tipo:'abierta' },
  { id:'control-n4', titulo:'Mire su barra lateral: ¿qué ve?', tipo:'multiple', opciones:['Veo «Tareas programadas» (Scheduled)','No veo tareas programadas','No alcancé a mirar','Estoy en mi cuenta personal, no en la de la empresa'] },
  { id:'tarea-n3', titulo:'Al usar su asistente con una tarea real, ¿qué fue lo que más le pasó?', tipo:'multiple', opciones:['Respondió con información vieja o genérica','Hizo bien una parte y se perdió en el trabajo largo','Entregó algo con errores y casi no me doy cuenta','Tuve que explicarle otra vez lo mismo: la ficha quedó corta','Funcionó; el problema es que solo lo uso yo','No alcancé a usarlo'] },
  { id:'revisor-n4', titulo:'Mi revisor…', tipo:'multiple', opciones:['Dijo «NO PASA» y corregí con el vigía','Dijo «PASA» y lo comprobé con un enlace','No alcancé'] },
  { id:'piloto-n4', titulo:'Mi tarea programada…', tipo:'multiple', opciones:['Quedó creada y ya corrió','Quedó creada, aún no corre','Mi cuenta no tiene tareas: quedé con el plan B','No pude'] },
  { id:'avance-final', titulo:'Al cerrar el programa, ¿cuánto avanzó en su manera de trabajar con la IA?', tipo:'multiple', opciones:['Avancé poco: la sigo usando casi igual que antes','Avancé: ya planeo, le doy contexto y reviso lo que entrega','Avancé mucho: tengo mi asistente propio y sé qué le falta para trabajar solo'], comentario:'Su comentario: ¿cómo le pareció el curso? Feedback o retroalimentación para los facilitadores y Freaknerd. Opcional y privado: no sale en el muro ni en la pantalla.' },
  { id:'comentario-final', titulo:'Un comentario para nosotros: ¿qué fue lo más útil del programa y qué mejoraría?', tipo:'abierta' },
  { id:'escalon-final', titulo:'Al cerrar el programa: ¿en qué escalón está ahora?', tipo:'escalon' }
];

/* Índices */
window.CAPITULOS = window.NIVELES.flatMap(N => (N.capitulos || []).map(c => Object.assign({ nivel: N.id }, c)));
window.TARJETAS = window.CAPITULOS.flatMap(c => c.tarjetas.map(t => Object.assign({ nivel: c.nivel, capitulo: c.id }, t)));
