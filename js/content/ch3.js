/* Capítulo 3 — transcribed from the course vocabulary sheet (pages 4-5). */
(function (RP) {
  'use strict';

  const ENDINGS = (cls, row, ex) => ({ table: { head: ['Subject', 'Ending', ex], rows: [
    ['yo', '-' + row[0], RP.es.conj(ex, 0)], ['tú', '-' + row[1], RP.es.conj(ex, 1)], ['él / ella / usted', '-' + row[2], RP.es.conj(ex, 2)],
    ['nosotros/as', '-' + row[3], RP.es.conj(ex, 3)], ['vosotros/as', '-' + row[4], RP.es.conj(ex, 4)], ['ellos / ellas / ustedes', '-' + row[5], RP.es.conj(ex, 5)]] } });

  RP.content.chapter({
    id: 'c3', n: 3, hue: 'sky',
    title: 'Capítulo 3',
    name: 'La universidad y los verbos regulares',
    blurb: 'Palabras interrogativas, verbo tener y sus expresiones, universidad (lugares y cursos), hora, verbos regulares',
    units: [
      {
        id: 'interrogativas', group: 'vocab', kind: 'q', nocat: true,
        title: 'Las palabras interrogativas', en: 'Question words',
        items: [
          ['¿Cómo?', 'How?'],
          ['¿Cuál/Cuáles?', 'Which one? | Which ones? | Which?', { a: ['cuál', 'cuáles'], say: '¿Cuál? ¿Cuáles?', noType: false }],
          ['¿Cuándo?', 'When?'],
          ['¿Cuánto/a(s)?', 'How many? | How much?', { a: ['cuánto', 'cuánta', 'cuántos', 'cuántas'], say: '¿Cuánto? ¿Cuántos?', id: 'cuanto' }],
          ['¿Dónde?', 'Where?'],
          ['¿A dónde?', 'To where? | Where to?'],
          ['¿De dónde?', 'From where? | Where from?'],
          ['¿Por qué?', 'Why?'],
          ['¿Qué?', 'What?'],
          ['¿Quién/Quiénes?', 'Who?', { a: ['quién', 'quiénes'], say: '¿Quién? ¿Quiénes?' }]
        ],
        sentences: [
          ['¿Dónde está el gimnasio?', 'Where is the gym?', { enAlt: ['Where is the gymnasium?'], c: 'Dónde', o: ['Cuándo', 'Quién', 'Cuál'] }],
          ['¿Cuándo es la clase?', 'When is the class?', { c: 'Cuándo', o: ['Dónde', 'Quién', 'Cómo'] }],
          ['¿Quién es el profesor?', 'Who is the professor?', { c: 'Quién', o: ['Qué', 'Cuándo', 'Dónde'] }],
          ['¿Qué hora es?', 'What time is it?', { c: 'Qué', o: ['Cuál', 'Quién', 'Cómo'] }],
          ['¿Por qué estudias?', 'Why do you study?', { enAlt: ['Why are you studying?'] }],
          ['¿Cuántos años tienes?', 'How old are you?', { c: 'Cuántos', o: ['Cuáles', 'Quiénes', 'Cuándo'] }],
          ['¿De dónde es la profesora?', 'Where is the professor from?', { c: 'De dónde', o: ['A dónde', 'Por qué', 'Cuándo'] }],
          ['¿Cómo te llamas?', 'What is your name?', { c: 'Cómo', o: ['Qué', 'Quién', 'Cuál'] }]
        ],
        dialogs: [
          ['¿Cómo te llamas?', 'Me llamo Luisa.', 'My name is Luisa.', { g: 'como' }],
          ['¿Dónde está la biblioteca?', 'Está cerca de la cafetería.', "It's close to the cafeteria.", { g: 'donde' }],
          ['¿De dónde eres?', 'Soy de Guatemala.', "I'm from Guatemala.", { g: 'dedonde' }],
          ['¿Cuándo es el examen?', 'Es el viernes.', "It's on Friday.", { g: 'cuando' }],
          ['¿Qué estudias?', 'Estudio biología.', 'I study biology.', { g: 'que' }],
          ['¿Quién es la profesora?', 'Es la señora Ruiz.', "It's Mrs. Ruiz.", { g: 'quien' }],
          ['¿Por qué estudias?', 'Tengo un examen mañana.', 'I have an exam tomorrow.', { g: 'porque' }],
          ['¿Cuántos años tienes?', 'Tengo veinte años.', "I'm twenty years old.", { g: 'edad' }],
          ['¿Cuál es tu especialización?', 'Mi especialización es la química.', 'My major is chemistry.', { g: 'cual' }],
          ['¿A dónde caminas?', 'Camino a la biblioteca.', 'I walk to the library.', { g: 'adonde' }],
          ['¿Cuántos cursos tomas?', 'Tomo cuatro cursos.', 'I take four courses.', { g: 'cuantos' }]
        ]
      },
      {
        id: 'tener', group: 'vocab', kind: 'v', nocat: true,
        title: 'Las expresiones con tener', en: 'Tener + noun for physical conditions and age',
        items: [
          ['tener calor', 'to be hot'],
          ['tener frío', 'to be cold | to feel cold'],
          ['tener ganas de', 'to be in the mood for'],
          ['tener hambre', 'to be hungry'],
          ['tener miedo', 'to be scared'],
          ['tener prisa', 'to be in a hurry'],
          ['tener sed', 'to be thirsty'],
          ['tener sueño', 'to be sleepy'],
          ['tener suerte', 'to be lucky | to be fortunate'],
          ['tener vergüenza', 'to be embarrassed'],
          ['tener … años', 'to be … years old', { noType: true, say: 'tener años', id: 'tener-anos' }],
          ['¿Cuántos años tienes?', 'How old are you?', { k: 'phrase' }],
          ['Yo tengo … años', "I'm … years old", { k: 'phrase', noType: true, say: 'Yo tengo años', id: 'yo-tengo-anos' }]
        ],
        sentences: [
          ['Tengo hambre.', "I'm hungry.", { c: 'hambre', o: ['sed', 'sueño', 'frío'] }],
          ['Tengo sed.', "I'm thirsty.", { c: 'sed', o: ['hambre', 'prisa', 'calor'] }],
          ['Ella tiene sueño.', 'She is sleepy.', { c: 'sueño', o: ['suerte', 'sed', 'miedo'] }],
          ['Tenemos prisa.', 'We are in a hurry.', { c: 'prisa', o: ['suerte', 'hambre', 'vergüenza'] }],
          ['Tienes suerte.', 'You are lucky.', { enAlt: ['You are fortunate.'], c: 'suerte', o: ['sueño', 'sed', 'prisa'] }],
          ['Él tiene miedo.', 'He is scared.', { c: 'miedo', o: ['frío', 'calor', 'sueño'] }],
          ['Tengo frío.', "I'm cold.", { c: 'frío', o: ['calor', 'miedo', 'hambre'] }],
          ['Ellos tienen calor.', 'They are hot.', { c: 'calor', o: ['frío', 'sed', 'suerte'] }],
          ['Tengo vergüenza.', "I'm embarrassed.", { c: 'vergüenza', o: ['suerte', 'prisa', 'hambre'] }],
          ['Tengo ganas de bailar.', "I'm in the mood for dancing.", { enAlt: ["I'm in the mood to dance.", 'I feel like dancing.'] }],
          ['Yo tengo veinte años.', "I'm twenty years old.", { enAlt: ['I am 20 years old.'], c: 'años', o: ['hambre', 'cursos', 'días'] }]
        ]
      },
      {
        id: 'universidad', group: 'vocab', kind: 'n',
        title: 'La universidad', en: 'University',
        items: [
          ['el curso', 'course'],
          ['el examen', 'exam | test'],
          ['la prueba', 'test | exam'],
          ['el horario', 'schedule'],
          ['el semestre', 'semester'],
          ['el trabajo', 'assignment'],
          ['el compañero de clase', 'classmate', { h: 'male' }],
          ['la compañera de clase', 'classmate', { h: 'female' }],
          ['la calificación', 'grade'],
          ['la nota', 'grade'],
          ['la especialización', 'major'],
          ['la tarea', 'homework']
        ],
        sentences: [
          ['Tengo un examen el lunes.', 'I have an exam on Monday.', { enAlt: ['I have a test on Monday.'], c: 'examen', o: ['horario', 'semestre', 'curso'] }],
          ['Mi especialización es la biología.', 'My major is biology.', { c: 'especialización', o: ['calificación', 'tarea', 'nota'] }],
          ['Mi compañero de clase es simpático.', 'My classmate is nice.', { enAlt: ['My classmate is friendly.'] }],
          ['La tarea es para mañana.', 'The homework is for tomorrow.', { c: 'tarea', o: ['nota', 'prueba', 'calificación'] }],
          ['El horario es bueno.', 'The schedule is good.', { c: 'horario', o: ['semestre', 'trabajo', 'curso'] }],
          ['Necesito una buena nota.', 'I need a good grade.', { c: 'nota', o: ['tarea', 'prueba', 'clase'] }]
        ]
      },
      {
        id: 'lugares', group: 'vocab', kind: 'n',
        title: 'Los lugares de la universidad', en: 'Places at the university',
        items: [
          ['el auditorio', 'auditorium'],
          ['la biblioteca', 'library'],
          ['la cafetería', 'cafeteria'],
          ['el centro estudiantil', 'student center'],
          ['el estadio', 'stadium'],
          ['el gimnasio', 'gymnasium | gym'],
          ['el laboratorio', 'laboratory | lab'],
          ['la residencia estudiantil', 'dormitory | dorm'],
          ['la librería', 'bookstore']
        ],
        sentences: [
          ['La biblioteca está al lado de la cafetería.', 'The library is next to the cafeteria.', { enAlt: ['The library is beside the cafeteria.'], c: 'biblioteca', o: ['librería', 'residencia', 'cafetería'] }],
          ['Estudio en la biblioteca.', 'I study in the library.', { enAlt: ['I study at the library.'], c: 'biblioteca', o: ['librería', 'cafetería', 'residencia'] }],
          ['Como en la cafetería.', 'I eat in the cafeteria.', { enAlt: ['I eat at the cafeteria.'], c: 'cafetería', o: ['librería', 'biblioteca', 'residencia'] }],
          ['Vivo en la residencia estudiantil.', 'I live in the dorm.', { enAlt: ['I live in the dormitory.'] }],
          ['Compro libros en la librería.', 'I buy books at the bookstore.', { enAlt: ['I buy books in the bookstore.'], c: 'librería', o: ['biblioteca', 'cafetería', 'residencia'], why: 'La librería is the bookstore. The library is la biblioteca.' }],
          ['El estadio está lejos del gimnasio.', 'The stadium is far from the gym.', { enAlt: ['The stadium is far from the gymnasium.'], c: 'estadio', o: ['auditorio', 'laboratorio', 'horario'] }],
          ['El laboratorio está cerca del auditorio.', 'The laboratory is close to the auditorium.', { enAlt: ['The lab is close to the auditorium.', 'The laboratory is near the auditorium.'] }]
        ]
      },
      {
        id: 'cursos1', group: 'vocab', kind: 'n',
        title: 'Los cursos I', en: 'Courses at the university, part 1',
        items: [
          ['el arte', 'Art'],
          ['la biología', 'Biology'],
          ['las ciencias políticas', 'Political science'],
          ['las ciencias sociales', 'Social Sciences'],
          ['la comunicación', 'Communications'],
          ['la criminología', 'Criminal Justice | Criminology'],
          ['la economía', 'Economics'],
          ['la educación', 'Education'],
          ['la educación física', 'Physical Education'],
          ['la educación primaria', 'Elementary Education | Elementary Ed.'],
          ['la enfermería', 'Nursing'],
          ['la filosofía', 'Philosophy'],
          ['las finanzas', 'Finance'],
          ['la historia', 'History'],
          ['la historia de la música', 'Music History']
        ],
        sentences: [
          ['Estudio química y biología.', 'I study chemistry and biology.'],
          ['La clase de historia es interesante.', 'The history class is interesting.', { c: 'historia', o: ['economía', 'filosofía', 'enfermería'] }],
          ['Tomo un curso de arte.', 'I take an art course.', { enAlt: ['I am taking an art course.'], c: 'arte', o: ['biología', 'finanzas', 'educación'] }],
          ['La profesora enseña economía.', 'The professor teaches economics.', { c: 'economía', o: ['educación', 'enfermería', 'filosofía'] }],
          ['Mi especialización es la enfermería.', 'My major is nursing.', { c: 'enfermería', o: ['economía', 'filosofía', 'educación'] }]
        ]
      },
      {
        id: 'cursos2', group: 'vocab', kind: 'n',
        title: 'Los cursos II', en: 'Courses at the university, part 2',
        items: [
          ['la informática', 'Computer science'],
          ['la ingeniería', 'Engineering'],
          ['el inglés', 'English'],
          ['las lenguas', 'Languages'],
          ['la literatura', 'Literature'],
          ['el márketing', 'Marketing'],
          ['la mercadotecnia', 'Marketing'],
          ['las matemáticas', 'Mathematics | Math'],
          ['la música', 'Music'],
          ['los negocios', 'Business'],
          ['las profesiones médicas y de salud', 'Medical and health professions'],
          ['la psicología', 'Psychology'],
          ['la química', 'Chemistry'],
          ['la religión comparada', 'Religion | Comparative Religion'],
          ['la sociología', 'Sociology'],
          ['la física', 'Physics', { n: 'Added by hand on your sheet.' }]
        ],
        sentences: [
          ['Mi especialización es la ingeniería.', 'My major is engineering.', { c: 'ingeniería', o: ['informática', 'literatura', 'psicología'] }],
          ['Necesito estudiar para el examen de inglés.', 'I need to study for the English exam.', { enAlt: ['I need to study for the English test.'] }],
          ['La profesora enseña literatura.', 'The professor teaches literature.', { c: 'literatura', o: ['sociología', 'química', 'música'] }],
          ['El profesor de música es cómico.', 'The music professor is funny.', { c: 'música', o: ['física', 'química', 'lenguas'] }],
          ['Aprendemos informática.', 'We learn computer science.', { enAlt: ['We are learning computer science.'], c: 'informática', o: ['ingeniería', 'matemáticas', 'psicología'] }],
          ['Tengo un examen de química el jueves.', 'I have a chemistry exam on Thursday.', { enAlt: ['I have a chemistry test on Thursday.'], c: 'química', o: ['física', 'música', 'psicología'] }]
        ]
      },
      {
        id: 'hora', group: 'vocab', kind: 'phrase',
        title: 'La hora', en: 'Telling time',
        items: [
          ['¿Qué hora es?', 'What time is it?'],
          ['Es la… / Son las…', 'It is…', { noType: true, say: 'Es la. Son las.', id: 'es-la-son-las', n: 'Es la is only for one o\'clock. Every other hour uses Son las.' }],
          ['menos', 'minus', { h: 'time' }],
          ['en punto', 'on the dot'],
          ['y cuarto', 'a quarter | 15 minutes | quarter past'],
          ['y media', 'half | thirty | half past'],
          ['de la mañana', 'in the morning'],
          ['de la tarde', 'in the afternoon'],
          ['de la noche', 'in the evening | at night'],
          ['Es mediodía', "It's noon"],
          ['Es medianoche', "It's midnight"],
          ['¿A qué hora es…?', 'At what time is…? | When is…?']
        ],
        sentences: [
          ['La clase es a las 10:00 de la mañana.', 'The class is at 10:00 in the morning.'],
          ['Yo trabajo los lunes a las 2:00 de la tarde.', 'I work on Mondays at 2:00 in the afternoon.', { c: 'trabajo', o: ['trabaja', 'trabajas', 'trabajan'] }],
          ['Es mediodía.', "It's noon.", { c: 'mediodía', o: ['medianoche', 'media', 'mañana'] }],
          ['Es medianoche.', "It's midnight.", { c: 'medianoche', o: ['mediodía', 'media', 'noche'] }],
          ['Son las tres en punto.', "It's three on the dot.", { c: 'Son', o: ['Es', 'Soy', 'Está'], why: 'Son las for every hour except one.' }],
          ['Es la una en punto.', "It's one on the dot.", { c: 'Es', o: ['Son', 'Soy', 'Están'], why: 'Es la una: one o\'clock is singular.' }],
          ['Son las dos y cuarto.', "It's a quarter past two.", { c: 'cuarto', o: ['media', 'punto', 'menos'] }],
          ['Son las ocho y media.', "It's half past eight.", { c: 'media', o: ['cuarto', 'punto', 'menos'] }],
          ['¿A qué hora es la clase?', 'At what time is the class?'],
          ['El examen es a las nueve de la mañana.', 'The exam is at nine in the morning.', { c: 'mañana', o: ['tarde', 'noche', 'media'] }]
        ],
        dialogs: [
          ['¿Qué hora es?', 'Son las dos y media.', "It's half past two.", { g: 'hora' }],
          ['¿A qué hora es la clase?', 'La clase es a las diez de la mañana.', 'The class is at ten in the morning.', { g: 'aquehora' }]
        ]
      },
      {
        id: 'ar1', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos regulares -ar I', en: 'Regular -ar verbs, part 1',
        items: [
          ['ayudar', 'to help'], ['bailar', 'to dance'], ['buscar', 'to look for'], ['caminar', 'to walk'], ['cantar', 'to sing'],
          ['cocinar', 'to cook'], ['comprar', 'to buy'], ['descansar', 'to rest'], ['desear', 'to wish'], ['enseñar', 'to teach'],
          ['escuchar', 'to listen'], ['esquiar', 'to ski'], ['estudiar', 'to study'], ['ganar', 'to win']
        ],
        sentences: [
          ['Yo estudio en la biblioteca.', 'I study in the library.', { enAlt: ['I study at the library.'], c: 'estudio' }],
          ['Nosotros bailamos los sábados.', 'We dance on Saturdays.', { c: 'bailamos' }],
          ['Ella busca el libro.', 'She looks for the book.', { enAlt: ['She is looking for the book.'], c: 'busca' }],
          ['Tú caminas a la clase.', 'You walk to class.', { enAlt: ['You walk to the class.'], c: 'caminas' }],
          ['Ellos cantan bien.', 'They sing well.', { c: 'cantan' }],
          ['Mi compañero de clase cocina bien.', 'My classmate cooks well.', { c: 'cocina' }],
          ['Compro un cuaderno en la librería.', 'I buy a notebook at the bookstore.', { c: 'Compro' }],
          ['La profesora enseña historia.', 'The professor teaches history.', { c: 'enseña' }],
          ['Escuchamos música.', 'We listen to music.', { c: 'Escuchamos' }],
          ['Los estudiantes descansan el domingo.', 'The students rest on Sunday.', { c: 'descansan' }],
          ['Ayudo a mi compañera de clase.', 'I help my classmate.', { c: 'Ayudo' }]
        ]
      },
      {
        id: 'ar2', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos regulares -ar II', en: 'Regular -ar verbs, part 2',
        items: [
          ['hablar', 'to talk | to speak'], ['llamar', 'to call'], ['llegar', 'to arrive'], ['mandar', 'to send'], ['mirar', 'to look at'],
          ['nadar', 'to swim'], ['necesitar', 'to need'], ['practicar', 'to practice'], ['preguntar', 'to ask'], ['regresar', 'to return'],
          ['tomar', 'to take | to drink', { n: 'Your sheet: to take and to drink.' }], ['trabajar', 'to work'], ['usar', 'to use'], ['viajar', 'to travel']
        ],
        sentences: [
          ['Hablamos con la profesora.', 'We talk with the professor.', { enAlt: ['We talk to the professor.', 'We speak with the professor.'], c: 'Hablamos' }],
          ['Ella llega a las nueve.', 'She arrives at nine.', { c: 'llega' }],
          ['Necesito un bolígrafo.', 'I need a pen.', { c: 'Necesito' }],
          ['Ellos practican el inglés.', 'They practice English.', { c: 'practican' }],
          ['Regreso a la residencia estudiantil.', 'I return to the dorm.', { enAlt: ['I return to the dormitory.'], c: 'Regreso' }],
          ['Tomo cuatro cursos.', 'I take four courses.', { enAlt: ['I am taking four courses.'], c: 'Tomo' }],
          ['Trabajo los lunes.', 'I work on Mondays.', { c: 'Trabajo' }],
          ['Usamos la computadora.', 'We use the computer.', { c: 'Usamos' }],
          ['Ellas viajan a México.', 'They travel to Mexico.', { c: 'viajan' }],
          ['Miro el reloj.', 'I look at the clock.', { enAlt: ['I look at the watch.'], c: 'Miro' }],
          ['Nado en el gimnasio.', 'I swim at the gym.', { enAlt: ['I swim in the gym.'], c: 'Nado' }]
        ]
      },
      {
        id: 'er', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos regulares -er', en: 'Regular -er verbs',
        items: [
          ['aprender', 'to learn'], ['beber', 'to drink'], ['comer', 'to eat'], ['comprender', 'to understand'], ['correr', 'to run'],
          ['creer', 'to believe'], ['deber', 'must | should'], ['leer', 'to read'], ['vender', 'to sell']
        ],
        sentences: [
          ['Comemos a las doce.', 'We eat at twelve.', { c: 'Comemos' }],
          ['Aprendo inglés.', 'I learn English.', { enAlt: ['I am learning English.'], c: 'Aprendo' }],
          ['Leemos un libro interesante.', 'We read an interesting book.', { c: 'Leemos' }],
          ['Corro en el estadio.', 'I run in the stadium.', { enAlt: ['I run at the stadium.'], c: 'Corro' }],
          ['¿Comprendes la tarea?', 'Do you understand the homework?', { c: 'Comprendes' }],
          ['Debo estudiar.', 'I must study.', { enAlt: ['I should study.'], c: 'Debo' }],
          ['Ellos venden libros en la librería.', 'They sell books at the bookstore.', { c: 'venden' }],
          ['Ella bebe en la cafetería.', 'She drinks in the cafeteria.', { c: 'bebe' }]
        ]
      },
      {
        id: 'ir', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos regulares -ir', en: 'Regular -ir verbs',
        items: [
          ['abrir', 'to open'], ['compartir', 'to share'], ['cumplir', 'to complete'], ['decidir', 'to decide'], ['describir', 'to describe'],
          ['escribir', 'to write'], ['recibir', 'to receive'], ['vivir', 'to live']
        ],
        sentences: [
          ['Vivimos en California.', 'We live in California.', { c: 'Vivimos' }],
          ['Abro el libro.', 'I open the book.', { c: 'Abro' }],
          ['Escribes un ensayo.', 'You write an essay.', { enAlt: ['You are writing an essay.'], c: 'Escribes' }],
          ['Ella recibe una buena nota.', 'She receives a good grade.', { enAlt: ['She gets a good grade.'], c: 'recibe' }],
          ['Compartimos el libro.', 'We share the book.', { c: 'Compartimos' }],
          ['Ellos deciden mañana.', 'They decide tomorrow.', { c: 'deciden' }],
          ['Describo mi horario.', 'I describe my schedule.', { c: 'Describo' }],
          ['Cumplo la tarea.', 'I complete the homework.', { c: 'Cumplo' }]
        ]
      },

      /* ---------- grammar ---------- */
      {
        id: 'g-tener', group: 'grammar', gen: 'conj', verbs: ['tener'], gloss: { tener: 'to have' }, eng: { tener: 'have' },
        title: 'El verbo tener', en: 'The forms of tener',
        frames: [
          { es: 'hambre', en: 'be hungry' }, { es: 'sed', en: 'be thirsty' }, { es: 'sueño', en: 'be sleepy' }, { es: 'prisa', en: 'be in a hurry' },
          { es: 'frío', en: 'be cold' }, { es: 'calor', en: 'be hot' }, { es: 'miedo', en: 'be scared' }, { es: 'suerte', en: 'be lucky' },
          { es: 'un examen mañana', en: 'have an exam tomorrow' }, { es: 'tarea', en: 'have homework' }
        ],
        guide: [
          { p: 'Tener means "to have". Its yo form is irregular (tengo) and the stem changes e → ie in tienes, tiene, tienen.' },
          { verbs: ['tener'] },
          { p: 'Spanish uses tener + a noun where English says "to be": tener hambre (to be hungry), tener sueño (to be sleepy), tener 20 años (to be 20 years old).' },
          { ex: [['¿Cuántos años tienes?', 'How old are you?'], ['Yo tengo veinte años.', "I'm twenty years old."]] }
        ]
      },
      {
        id: 'g-tenerque', group: 'grammar',
        title: 'Tener que + infinitivo', en: 'Tener que + infinitive to express obligation',
        sentences: [
          ['Yo tengo que estudiar para un examen.', 'I have to study for an exam.', { c: 'tengo que', o: ['tiene que', 'tienes que', 'tengo'] }],
          ['Luisa tiene que escribir un ensayo.', 'Luisa has to write an essay.', { c: 'tiene que', o: ['tengo que', 'tienen que', 'tiene'] }],
          ['Tienes que leer el libro.', 'You have to read the book.', { c: 'leer', o: ['lees', 'leo', 'lee'], why: 'After tener que the next verb stays in the infinitive.' }],
          ['Tenemos que trabajar mañana.', 'We have to work tomorrow.', { c: 'trabajar', o: ['trabajamos', 'trabajo', 'trabajan'], why: 'After tener que the next verb stays in the infinitive.' }],
          ['Ellos tienen que estudiar.', 'They have to study.', { c: 'tienen', o: ['tiene', 'tenemos', 'tengo'] }],
          ['Tengo que comprar un cuaderno.', 'I have to buy a notebook.', { c: 'comprar', o: ['compro', 'compra', 'compras'], why: 'After tener que the next verb stays in the infinitive.' }],
          ['Carlos tiene que llegar a las ocho.', 'Carlos has to arrive at eight.', { c: 'llegar', o: ['llega', 'llego', 'llegan'], why: 'After tener que the next verb stays in the infinitive.' }],
          ['Tenemos que hablar con la profesora.', 'We have to talk with the professor.', { enAlt: ['We have to talk to the professor.'], c: 'Tenemos', o: ['Tienen', 'Tengo', 'Tiene'] }],
          ['Tienes que practicar el inglés.', 'You have to practice English.', { c: 'Tienes', o: ['Tiene', 'Tengo', 'Tienen'] }],
          ['Ustedes tienen que escuchar.', 'You all have to listen.', { enAlt: ['You have to listen.'], c: 'que', o: ['de', 'a', 'para'] }],
          ['Tengo que regresar a la residencia estudiantil.', 'I have to return to the dorm.', { enAlt: ['I have to return to the dormitory.'], c: 'que', o: ['de', 'a', 'para'] }],
          ['María tiene que vender el libro.', 'María has to sell the book.', { c: 'vender', o: ['vende', 'vendo', 'venden'], why: 'After tener que the next verb stays in the infinitive.' }]
        ],
        guide: [
          { p: 'To say someone has to do something, use a form of tener + que + an infinitive (the -ar, -er, -ir form).' },
          { ex: [['Yo tengo que estudiar para un examen.', 'I have to study for an exam.'], ['Luisa tiene que escribir un ensayo.', 'Luisa has to write an essay.']] },
          { tip: 'Only tener changes with the subject. The second verb never changes: tengo que leer, tienes que leer, tenemos que leer.' }
        ]
      },
      {
        id: 'g-ar', group: 'grammar', gen: 'conj', verbsFrom: ['ar1', 'ar2'],
        title: 'Conjugar los verbos -ar', en: 'Present tense of regular -ar verbs',
        frames: [
          { v: 'estudiar', es: 'en la biblioteca', en: 'study in the library' }, { v: 'trabajar', es: 'los lunes', en: 'work on Mondays' },
          { v: 'hablar', es: 'con la profesora', en: 'talk with the professor' }, { v: 'caminar', es: 'a la clase', en: 'walk to class' },
          { v: 'comprar', es: 'un cuaderno', en: 'buy a notebook' }, { v: 'necesitar', es: 'un lápiz', en: 'need a pencil' },
          { v: 'escuchar', es: 'música', en: 'listen to music' }, { v: 'tomar', es: 'cuatro cursos', en: 'take four courses' },
          { v: 'usar', es: 'la computadora', en: 'use the computer' }, { v: 'llegar', es: 'a las ocho', en: 'arrive at eight' },
          { v: 'practicar', es: 'el inglés', en: 'practice English' }, { v: 'regresar', es: 'mañana', en: 'return tomorrow' },
          { v: 'bailar', es: 'los sábados', en: 'dance on Saturdays' }, { v: 'cantar', es: 'bien', en: 'sing well' },
          { v: 'nadar', es: 'en el gimnasio', en: 'swim at the gym' }, { v: 'viajar', es: 'a México', en: 'travel to Mexico' },
          { v: 'cocinar', es: 'bien', en: 'cook well' }, { v: 'descansar', es: 'el domingo', en: 'rest on Sunday' },
          { v: 'mirar', es: 'el reloj', en: 'look at the clock' }, { v: 'enseñar', es: 'historia', en: 'teach history' },
          { v: 'ayudar', es: 'en la clase', en: 'help in class' }, { v: 'buscar', es: 'el libro', en: 'look for the book' }
        ],
        guide: [
          { p: 'To conjugate a regular -ar verb, drop -ar and add the ending that matches the subject.' },
          ENDINGS('ar', ['o', 'as', 'a', 'amos', 'áis', 'an'], 'hablar'),
          { tip: 'Esquiar keeps the same endings but adds an accent in four forms: esquío, esquías, esquía, esquían.' }
        ]
      },
      {
        id: 'g-er', group: 'grammar', gen: 'conj', verbsFrom: ['er'],
        title: 'Conjugar los verbos -er', en: 'Present tense of regular -er verbs',
        frames: [
          { v: 'comer', es: 'en la cafetería', en: 'eat in the cafeteria' }, { v: 'leer', es: 'un libro', en: 'read a book' },
          { v: 'aprender', es: 'inglés', en: 'learn English' }, { v: 'correr', es: 'en el estadio', en: 'run in the stadium' },
          { v: 'vender', es: 'libros', en: 'sell books' }, { v: 'comprender', es: 'la tarea', en: 'understand the homework' },
          { v: 'beber', es: 'en la cafetería', en: 'drink in the cafeteria' }, { v: 'creer', es: 'a la profesora', en: 'believe the professor' }
        ],
        guide: [
          { p: 'To conjugate a regular -er verb, drop -er and add the ending that matches the subject.' },
          ENDINGS('er', ['o', 'es', 'e', 'emos', 'éis', 'en'], 'comer')
        ]
      },
      {
        id: 'g-ir', group: 'grammar', gen: 'conj', verbsFrom: ['ir'],
        title: 'Conjugar los verbos -ir', en: 'Present tense of regular -ir verbs',
        frames: [
          { v: 'vivir', es: 'en California', en: 'live in California' }, { v: 'escribir', es: 'un ensayo', en: 'write an essay' },
          { v: 'abrir', es: 'el libro', en: 'open the book' }, { v: 'recibir', es: 'una buena nota', en: 'receive a good grade' },
          { v: 'compartir', es: 'el libro', en: 'share the book' }, { v: 'describir', es: 'el horario', en: 'describe the schedule' },
          { v: 'decidir', es: 'mañana', en: 'decide tomorrow' }, { v: 'cumplir', es: 'la tarea', en: 'complete the homework' }
        ],
        guide: [
          { p: 'To conjugate a regular -ir verb, drop -ir and add the ending that matches the subject.' },
          ENDINGS('ir', ['o', 'es', 'e', 'imos', 'ís', 'en'], 'vivir'),
          { tip: '-er and -ir verbs share every ending except nosotros (-emos / -imos) and vosotros (-éis / -ís).' }
        ]
      },
      {
        id: 'g-hora', group: 'grammar', gen: 'time',
        title: 'Decir la hora', en: 'Saying what time it is',
        guide: [
          { p: '¿Qué hora es? Answer with Es la una (one o\'clock) or Son las + the hour for everything else.' },
          { table: { head: ['Time', 'Spanish'], rows: [
            ['3:00', 'Son las tres en punto'], ['3:15', 'Son las tres y cuarto'], ['3:30', 'Son las tres y media'],
            ['3:10', 'Son las tres y diez'], ['3:45', 'Son las cuatro menos cuarto'], ['1:00', 'Es la una en punto']] } },
          { p: 'After the half hour, name the next hour and subtract with menos. Add de la mañana, de la tarde or de la noche to say which part of the day.' },
          { ex: [['Es mediodía.', "It's noon."], ['Es medianoche.', "It's midnight."], ['La clase es a las 10:00 de la mañana.', 'The class is at 10:00 in the morning.']] }
        ]
      }
    ],
    readings: [
      {
        id: 'horario', title: "Luisa's schedule",
        lines: [
          ['', 'Me llamo Luisa. Tengo diecinueve años. Soy estudiante. Mi especialización es la biología.'],
          ['', 'Este semestre tomo cuatro cursos: inglés, biología, química y matemáticas.'],
          ['', 'La clase de química es a las nueve de la mañana. Los lunes estudio en la biblioteca con mi compañera de clase.'],
          ['', 'Tengo que leer un libro y escribir un ensayo. A las dos de la tarde como en la cafetería.'],
          ['', 'Los viernes no tengo clase: trabajo en la librería. Vivo en la residencia estudiantil. ¡Tengo sueño!']
        ],
        questions: [
          { q: 'How old is Luisa?', options: ['19', '18', '20', '29'] },
          { q: "What is Luisa's major?", options: ['Biology', 'Chemistry', 'Nursing', 'English'] },
          { q: 'How many courses is she taking?', options: ['Four', 'Three', 'Five', 'Two'] },
          { q: 'When is her chemistry class?', options: ['9:00 in the morning', '2:00 in the afternoon', '9:00 at night', '10:00 in the morning'] },
          { q: 'Where does she eat at 2:00?', options: ['In the cafeteria', 'In the library', 'In the dorm', 'At the bookstore'] },
          { q: 'What does she do on Fridays?', options: ['She works at the bookstore', 'She studies in the library', 'She has chemistry class', 'She writes an essay'], why: 'La librería is the bookstore.' },
          { q: 'How does she feel at the end?', options: ['Sleepy', 'Hungry', 'Lucky', 'Scared'] }
        ]
      },
      {
        id: 'prisa', title: 'Before class',
        lines: [
          ['Ana', '¿Qué hora es?'],
          ['Diego', 'Son las diez y media.'],
          ['Ana', '¿A qué hora es la clase de historia?'],
          ['Diego', 'Es a las once en punto.'],
          ['Ana', '¿Dónde está el auditorio?'],
          ['Diego', 'Está cerca de la biblioteca. ¿Tienes hambre?'],
          ['Ana', 'Sí, tengo hambre y tengo sed.'],
          ['Diego', '¿Comemos en la cafetería?'],
          ['Ana', 'No. Tengo prisa. Tengo que estudiar para un examen de matemáticas.']
        ],
        questions: [
          { q: 'What time is it?', options: ['10:30', '10:15', '11:00', '12:30'] },
          { q: 'When is the history class?', options: ['11:00 on the dot', '10:30', '11:30', '1:00'] },
          { q: 'Where is the auditorium?', options: ['Close to the library', 'Next to the cafeteria', 'Far from the library', 'Inside the gym'] },
          { q: 'How does Ana feel?', options: ['Hungry and thirsty', 'Sleepy and cold', 'Hot and thirsty', 'Lucky'] },
          { q: 'Why does Ana say no to the cafeteria?', options: ['She is in a hurry and has to study', 'She is not hungry', 'The cafeteria is far', 'She has history class now'] }
        ]
      }
    ],
    writing: [
      {
        id: 'horario', title: 'Your schedule',
        task: 'Write about your classes: what you study, when one of your classes is, and where you study or eat.',
        min: 16,
        checks: [
          { label: 'At least 2 courses', uses: ['cursos1', 'cursos2'], n: 2 },
          { label: 'A time (a las… / de la mañana, tarde, noche)', re: '(a las? \\w+|de la (manana|tarde|noche))' },
          { label: 'A place at the university', uses: ['lugares'], n: 1 },
          { label: 'A verb in the yo form', re: '\\b(estudio|tomo|como|trabajo|vivo|leo|escribo|aprendo|tengo|camino|llego|necesito|practico)\\b' }
        ],
        model: 'Estudio biología y química. La clase de biología es a las nueve de la mañana. Los martes estudio en la biblioteca y como en la cafetería.'
      },
      {
        id: 'obligaciones', title: 'Things you have to do',
        task: 'Write three things you have to do this week. Use tener que + an infinitive each time.',
        min: 12,
        checks: [
          { label: 'Tengo que…', re: 'tengo que' },
          { label: 'Three infinitives after que', count: 'que (\\w+(ar|er|ir))\\b', n: 3 },
          { label: 'A day or a time', re: '(lunes|martes|miercoles|jueves|viernes|sabado|domingo|manana|a las? \\w+|hoy)' }
        ],
        model: 'Tengo que estudiar para un examen. Tengo que escribir un ensayo. Tengo que trabajar el sábado.'
      },
      {
        id: 'tener', title: 'How everyone feels',
        task: 'Write four sentences with tener expressions (hungry, thirsty, sleepy, in a hurry…). Use at least two different subjects.',
        min: 10,
        checks: [
          { label: 'Four different tener expressions', count: '(calor|frio|hambre|miedo|prisa|sed|sueno|suerte|verguenza|ganas de)', n: 4 },
          { label: 'Tengo…', re: '\\btengo\\b' },
          { label: 'Another form of tener (tienes, tiene, tenemos, tienen)', re: '\\b(tienes|tiene|tenemos|tienen)\\b' }
        ],
        model: 'Tengo hambre y tengo sed. Mi compañero de clase tiene sueño. Hoy tenemos prisa. ¡Tengo suerte!'
      }
    ]
  });
})(window.RP);
