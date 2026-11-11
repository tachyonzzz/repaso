/* Capítulo 4 — transcribed from the course vocabulary sheet (pages 6-7). */
(function (RP) {
  'use strict';

  RP.content.chapter({
    id: 'c4', n: 4, hue: 'mint',
    title: 'Capítulo 4',
    name: 'La ciudad, los pasatiempos y gustar',
    blurb: 'Lugares en la ciudad, expresando el futuro, palabras de secuencia, palabras indefinidas y negativas, adverbios de frecuencia, pasatiempos, deportes, verbos irregulares en yo, gustar',
    units: [
      {
        id: 'lugares1', group: 'vocab', kind: 'n',
        title: 'Los lugares en la comunidad I', en: 'Places in the community, part 1',
        items: [
          ['el aeropuerto', 'airport'], ['el banco', 'bank'], ['el bar', 'bar | pub'], ['el barrio', 'neighborhood'],
          ['el café', 'cafe | coffee shop'], ['la calle', 'street'], ['la casa', 'house'], ['el centro comercial', 'mall | shopping center'],
          ['el cine', 'cinema | movie theater'], ['la ciudad', 'city'], ['el club', 'club'], ['el correo', 'post office'],
          ['la discoteca', 'disco | night club'], ['el edificio', 'building'], ['la escuela', 'school'], ['la estación de metro', 'subway station']
        ],
        sentences: [
          ['Vivo en una ciudad grande.', 'I live in a big city.', { enAlt: ['I live in a large city.'], c: 'ciudad', o: ['calle', 'casa', 'escuela'] }],
          ['Mi casa está cerca de la escuela.', 'My house is close to the school.', { enAlt: ['My house is near the school.'], c: 'casa', o: ['calle', 'ciudad', 'discoteca'] }],
          ['Trabajo en el centro comercial.', 'I work at the mall.', { enAlt: ['I work at the shopping center.', 'I work in the mall.'] }],
          ['El aeropuerto está lejos de la ciudad.', 'The airport is far from the city.', { c: 'aeropuerto', o: ['edificio', 'correo', 'barrio'] }],
          ['Los sábados voy al cine.', 'On Saturdays I go to the movie theater.', { enAlt: ['On Saturdays I go to the cinema.', 'On Saturdays I go to the movies.'], c: 'cine', o: ['club', 'bar', 'café'] }],
          ['El banco está al lado del correo.', 'The bank is next to the post office.', { enAlt: ['The bank is beside the post office.'], c: 'banco', o: ['barrio', 'bar', 'café'] }],
          ['El edificio está en la calle.', 'The building is on the street.', { c: 'edificio', o: ['aeropuerto', 'barrio', 'correo'] }]
        ]
      },
      {
        id: 'lugares2', group: 'vocab', kind: 'n',
        title: 'Los lugares en la comunidad II', en: 'Places in the community, part 2',
        items: [
          ['la farmacia', 'pharmacy | drug store'], ['el hospital', 'hospital'], ['el hotel', 'hotel'], ['la iglesia', 'church'],
          ['el mercado', 'market'], ['el museo', 'museum'], ['el negocio', 'business'], ['la parada de autobús', 'bus stop'],
          ['el parque', 'park'], ['la piscina', 'pool'], ['la plaza', 'plaza | city square'], ['el restaurante', 'restaurant'],
          ['el supermercado', 'supermarket'], ['el teatro', 'theater'], ['la tienda', 'store | shop'], ['el zoológico', 'zoo']
        ],
        sentences: [
          ['La farmacia está enfrente del parque.', 'The pharmacy is in front of the park.', { enAlt: ['The drug store is in front of the park.'], c: 'farmacia', o: ['iglesia', 'piscina', 'tienda'] }],
          ['Nado en la piscina.', 'I swim in the pool.', { c: 'piscina', o: ['plaza', 'iglesia', 'tienda'] }],
          ['Comemos en el restaurante.', 'We eat at the restaurant.', { enAlt: ['We eat in the restaurant.'], c: 'restaurante', o: ['supermercado', 'museo', 'teatro'] }],
          ['El museo está en la plaza.', 'The museum is in the plaza.', { enAlt: ['The museum is on the plaza.', 'The museum is in the city square.'], c: 'museo', o: ['mercado', 'negocio', 'hotel'] }],
          ['Trabajo en una tienda.', 'I work in a store.', { enAlt: ['I work at a store.', 'I work in a shop.'], c: 'tienda', o: ['iglesia', 'plaza', 'piscina'] }],
          ['La iglesia está a la derecha del hospital.', 'The church is to the right of the hospital.', { c: 'iglesia', o: ['tienda', 'farmacia', 'plaza'] }],
          ['El zoológico está lejos de mi barrio.', 'The zoo is far from my neighborhood.', { c: 'zoológico', o: ['teatro', 'mercado', 'parque'] }],
          ['El supermercado está cerca del hotel.', 'The supermarket is close to the hotel.', { enAlt: ['The supermarket is near the hotel.'], c: 'supermercado', o: ['restaurante', 'mercado', 'negocio'] }]
        ]
      },
      {
        id: 'futuro', group: 'vocab', kind: 'phrase',
        title: 'Expresando el futuro', en: 'Future expressions',
        items: [
          ['esta tarde', 'this afternoon'], ['esta noche', 'tonight'], ['esta semana', 'this week'], ['este año', 'this year'],
          ['mañana', 'tomorrow'], ['pasado mañana', 'the day after tomorrow'], ['la semana que viene', 'next week'], ['el próximo año', 'next year']
        ],
        sentences: [
          ['Esta noche voy al teatro.', 'Tonight I go to the theater.', { enAlt: ['Tonight I am going to the theater.'], c: 'noche', o: ['tarde', 'semana', 'mañana'] }],
          ['Mañana tengo un examen.', 'Tomorrow I have an exam.', { enAlt: ['Tomorrow I have a test.', 'I have an exam tomorrow.'] }],
          ['Esta tarde estudio en la biblioteca.', 'This afternoon I study in the library.', { enAlt: ['This afternoon I am studying in the library.'], c: 'tarde', o: ['noche', 'semana', 'año'] }],
          ['La semana que viene viajo a México.', 'Next week I travel to Mexico.', { enAlt: ['Next week I am traveling to Mexico.'], c: 'semana', o: ['noche', 'tarde', 'mañana'] }],
          ['Este año vivo en la residencia estudiantil.', 'This year I live in the dorm.', { enAlt: ['This year I live in the dormitory.'], c: 'año', o: ['semana', 'tarde', 'noche'] }],
          ['El próximo año tomo un curso de arte.', 'Next year I take an art course.', { enAlt: ['Next year I am taking an art course.'], c: 'próximo', o: ['pasado', 'este', 'esta'] }],
          ['Pasado mañana trabajo en la tienda.', 'The day after tomorrow I work at the store.', { c: 'Pasado', o: ['Próximo', 'Este', 'Esta'] }],
          ['Esta semana tengo que estudiar.', 'This week I have to study.', { c: 'semana', o: ['tarde', 'noche', 'año'] }]
        ]
      },
      {
        id: 'frecuencia1', group: 'vocab', kind: 'adv', nocat: true,
        title: 'Adverbios: con frecuencia', en: 'Adverbs of frequency: frequently',
        items: [
          ['a menudo', 'often'], ['bastante', 'quite often'], ['cada semana', 'each week | every week'], ['semanalmente', 'weekly'],
          ['constantemente', 'constantly'], ['generalmente', 'generally'], ['por lo general', 'in general | generally'],
          ['muchas veces', 'many times'], ['mucho', 'a lot'], ['regularmente', 'regularly'], ['siempre', 'always'],
          ['todos los días', 'every day | everyday'], ['diariamente', 'daily'], ['usualmente', 'usually']
        ],
        sentences: [
          ['Siempre estudio en la biblioteca.', 'I always study in the library.', { enAlt: ['I always study at the library.'], c: 'Siempre', o: ['Nunca', 'Jamás', 'Apenas'] }],
          ['Estudio todos los días.', 'I study every day.', { enAlt: ['I study everyday.'] }],
          ['A menudo corro en el parque.', 'I often run in the park.', { enAlt: ['Often I run in the park.'] }],
          ['Generalmente como a las doce.', 'Generally I eat at twelve.', { enAlt: ['I generally eat at twelve.'], c: 'Generalmente', o: ['Semanalmente', 'Diariamente', 'Constantemente'] }],
          ['Cada semana nado en la piscina.', 'Each week I swim in the pool.', { enAlt: ['Every week I swim in the pool.', 'I swim in the pool every week.', 'I swim in the pool each week.'] }],
          ['Usualmente estudio con Carlos.', 'I usually study with Carlos.', { enAlt: ['Usually I study with Carlos.'], c: 'Usualmente', o: ['Semanalmente', 'Rara', 'Apenas'] }],
          ['Trabajo mucho.', 'I work a lot.', { c: 'mucho', o: ['poco', 'nunca', 'apenas'] }]
        ]
      },
      {
        id: 'frecuencia2', group: 'vocab', kind: 'adv', nocat: true,
        title: 'Adverbios: poca frecuencia', en: 'Adverbs of frequency: less frequently',
        items: [
          ['a veces', 'sometimes'], ['apenas', 'hardly ever'], ['casi nunca', 'almost never'], ['de vez en cuando', 'from time to time'],
          ['jamás', 'never'], ['nunca', 'never'], ['pocas veces', 'rarely'], ['poco', 'a little | a little bit | in a little bit'],
          ['por lo menos', 'at least'], ['rara vez', 'seldom']
        ],
        sentences: [
          ['A veces como en la cafetería.', 'Sometimes I eat in the cafeteria.', { enAlt: ['I sometimes eat in the cafeteria.', 'Sometimes I eat at the cafeteria.'] }],
          ['Nunca nado en la piscina.', 'I never swim in the pool.', { c: 'Nunca', o: ['Siempre', 'Mucho', 'Bastante'] }],
          ['Casi nunca voy al cine.', 'I almost never go to the movie theater.', { enAlt: ['I almost never go to the cinema.', 'I almost never go to the movies.'], c: 'Casi', o: ['Rara', 'Pocas', 'Cada'] }],
          ['De vez en cuando voy al museo.', 'From time to time I go to the museum.', { enAlt: ['I go to the museum from time to time.'] }],
          ['Rara vez veo el béisbol.', 'I seldom watch baseball.', { enAlt: ['I rarely watch baseball.'], c: 'Rara', o: ['Poca', 'Casi', 'Cada'] }],
          ['Pocas veces salgo los lunes.', 'I rarely go out on Mondays.', { enAlt: ['I seldom go out on Mondays.'], c: 'Pocas', o: ['Muchas', 'Rara', 'Casi'] }],
          ['Estudio por lo menos tres días.', 'I study at least three days.']
        ]
      },
      {
        id: 'indefinidas', group: 'vocab', kind: 'word', nocat: true,
        title: 'Las palabras indefinidas y negativas', en: 'Indefinite and negative words',
        items: [
          ['algo', 'something | anything'],
          ['alguien', 'someone | somebody | anyone'],
          ['alguno/a(s), algún', 'some | any', { a: ['alguno', 'alguna', 'algunos', 'algunas', 'algún'], say: 'alguno, algún', id: 'alguno', noType: false }],
          ['jamás', 'never | not ever'],
          ['nada', 'nothing | not anything'],
          ['nadie', 'no one | nobody | not anyone'],
          ['ni…ni', 'neither…nor', { say: 'ni, ni', id: 'ni-ni' }],
          ['ninguno/a, ningún', 'no | none | not any', { a: ['ninguno', 'ninguna', 'ningún'], say: 'ninguno, ningún', id: 'ninguno' }],
          ['nunca', 'never | not ever'],
          ['o…o', 'either…or', { say: 'o, o', id: 'o-o' }],
          ['siempre', 'always'],
          ['también', 'also | too'],
          ['tampoco', 'neither | not either']
        ],
        sentences: [
          ['Nadie estudia los sábados.', 'Nobody studies on Saturdays.', { enAlt: ['No one studies on Saturdays.'], c: 'Nadie', o: ['Nada', 'Alguien', 'Algo'] }],
          ['Alguien canta.', 'Someone sings.', { enAlt: ['Somebody sings.', 'Someone is singing.'], c: 'Alguien', o: ['Algo', 'Nadie', 'Nada'] }],
          ['Yo también estudio química.', 'I also study chemistry.', { enAlt: ['I study chemistry too.'], c: 'también', o: ['tampoco', 'nunca', 'nadie'] }],
          ['Nunca trabajo los domingos.', 'I never work on Sundays.', { c: 'Nunca', o: ['Nadie', 'Nada', 'Siempre'] }],
          ['Siempre llego a las ocho.', 'I always arrive at eight.', { c: 'Siempre', o: ['Nunca', 'Jamás', 'Tampoco'] }],
          ['Necesito algo.', 'I need something.', { c: 'algo', o: ['alguien', 'nadie', 'también'] }],
          ['No necesito nada.', "I don't need anything.", { enAlt: ['I need nothing.'], c: 'nada', o: ['nadie', 'algo', 'nunca'] }],
          ['O estudias o trabajas.', 'Either you study or you work.'],
          ['Ni Carlos ni María bailan.', 'Neither Carlos nor María dances.', { enAlt: ['Neither Carlos nor María dance.'] }],
          ['Yo tampoco bailo.', "I don't dance either.", { c: 'tampoco', o: ['también', 'siempre', 'alguien'] }]
        ]
      },
      {
        id: 'pasatiempos', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los pasatiempos', en: 'Pastimes',
        items: [
          ['charlar', 'to chat'],
          ['jugar un juego de mesa', 'to play a board game'],
          ['dibujar', 'to draw'],
          ['jugar a los bolos', 'to go bowling'],
          ['dar una vuelta', 'to go for a walk'],
          ['dar un paseo', 'to go for a walk'],
          ['ir de paseo', 'to go for a walk'],
          ['jugar videojuegos', 'to play videogames | to play video games'],
          ['navegar el internet', 'to surf the web'],
          ['pasar el tiempo', 'to pass time | to hang out'],
          ['salir', 'to go out'],
          ['tejer', 'to knit'],
          ['tocar el piano', 'to play piano | to play the piano'],
          ['tocar la guitarra', 'to play the guitar'],
          ['trepar árboles', 'to climb trees']
        ],
        sentences: [
          ['Me gusta charlar con Luisa.', 'I like to chat with Luisa.', { c: 'charlar', o: ['dibujar', 'tejer', 'salir'] }],
          ['Los domingos doy un paseo.', 'On Sundays I go for a walk.', { c: 'paseo', o: ['piano', 'tiempo', 'juego'] }],
          ['Me gusta tocar el piano.', 'I like to play the piano.', { enAlt: ['I like to play piano.'], c: 'tocar', o: ['jugar', 'trepar', 'navegar'], why: 'Tocar is "to play" an instrument. Jugar is "to play" a game.' }],
          ['Ella toca la guitarra.', 'She plays the guitar.', { c: 'guitarra', o: ['vuelta', 'mesa', 'calle'] }],
          ['Navego el internet todos los días.', 'I surf the web every day.', { enAlt: ['I surf the web everyday.'] }],
          ['Salgo con Carlos los sábados.', 'I go out with Carlos on Saturdays.', { c: 'Salgo', o: ['Salo', 'Sale', 'Sales'] }],
          ['Mi compañera de clase dibuja bien.', 'My classmate draws well.', { c: 'dibuja', o: ['dibujo', 'dibujas', 'dibujan'] }],
          ['No me gusta tejer.', "I don't like to knit.", { c: 'tejer', o: ['trepar', 'tocar', 'charlar'] }],
          ['Paso el tiempo en el parque.', 'I hang out in the park.', { enAlt: ['I pass time in the park.', 'I hang out at the park.'] }],
          ['Me gusta jugar a los bolos.', 'I like to go bowling.', { c: 'jugar', o: ['tocar', 'trepar', 'tejer'] }]
        ]
      },
      {
        id: 'deportes', group: 'vocab', kind: 'mixed', nocat: true,
        title: 'Los deportes', en: 'Sports',
        items: [
          ['el alpinismo', 'mountaineering | mountain climbing'],
          ['andar en bicicleta', 'to go on a bike ride | to ride a bike', { k: 'v' }],
          ['el atletismo', 'track and field'],
          ['el básquetbol', 'basketball'],
          ['el béisbol', 'baseball'],
          ['esquiar (en la nieve)', 'to ski (in the snow)', { k: 'v', id: 'esquiar-en-la-nieve' }],
          ['esquiar en la tabla', 'to snowboard', { k: 'v' }],
          ['el fútbol', 'soccer'],
          ['el fútbol americano', 'American football | football'],
          ['el golf', 'golf'],
          ['levantar pesas', 'to lift weights', { k: 'v' }],
          ['la natación', 'swimming'],
          ['pescar', 'to fish | fishing', { k: 'v' }],
          ['el tenis', 'tennis'],
          ['el vóleibol', 'volleyball']
        ],
        sentences: [
          ['Practico el tenis.', 'I practice tennis.', { c: 'tenis', o: ['golf', 'fútbol', 'béisbol'] }],
          ['Me gusta el básquetbol.', 'I like basketball.', { c: 'básquetbol', o: ['béisbol', 'vóleibol', 'fútbol'] }],
          ['Ando en bicicleta en el parque.', 'I go on a bike ride in the park.', { enAlt: ['I ride a bike in the park.'] }],
          ['Levanto pesas en el gimnasio.', 'I lift weights at the gym.', { enAlt: ['I lift weights in the gym.'], c: 'pesas', o: ['bolos', 'árboles', 'tabla'] }],
          ['Esquiamos en la nieve.', 'We ski in the snow.', { c: 'nieve', o: ['tabla', 'piscina', 'calle'] }],
          ['Veo el fútbol americano los domingos.', 'I watch football on Sundays.', { enAlt: ['I watch American football on Sundays.'], c: 'Veo', o: ['Ve', 'Ves', 'Vemos'] }],
          ['Practicamos el vóleibol en el gimnasio.', 'We practice volleyball at the gym.', { enAlt: ['We practice volleyball in the gym.'], c: 'vóleibol', o: ['béisbol', 'básquetbol', 'atletismo'] }],
          ['El golf es aburrido.', 'Golf is boring.', { c: 'golf', o: ['tenis', 'fútbol', 'béisbol'] }],
          ['Me gusta pescar.', 'I like to fish.', { enAlt: ['I like fishing.'], c: 'pescar', o: ['pesas', 'esquiar', 'andar'] }]
        ]
      },
      {
        id: 'gustos', group: 'vocab', kind: 'phrase',
        title: 'Frases útiles para expresar sus gustos', en: 'Useful phrases to express like or dislike',
        items: [
          ['¿Qué te gusta hacer?', 'What do you like to do?'],
          ['A mí me gusta…', 'I like to…', { n: 'The "a mí" is added for emphasis or clarification.' }],
          ['Me gusta … más.', 'I like to … more.', { noType: true, say: 'Me gusta más', id: 'me-gusta-mas' }],
          ['Me gusta mucho.', 'I like it a lot.'],
          ['A mí también.', 'Me too | I do, too'],
          ['No me gusta…', "I don't like to…"],
          ['No me gusta para nada …', "I don't like to … at all", { noType: true, say: 'No me gusta para nada', id: 'no-me-gusta-para-nada' }],
          ['A mí tampoco.', "Me neither | I don't either"],
          ['¿Te gusta…?', 'Do you like to…?'],
          ['¿Y a ti?', 'And you?'],
          ['ni', 'neither | nor', { k: 'word' }],
          ['o', 'or', { k: 'word' }],
          ['sí', 'yes', { k: 'word' }],
          ['con', 'with', { k: 'word' }],
          ['y', 'and', { k: 'word' }],
          ['pero', 'but', { k: 'word' }],
          ['doler', 'to hurt', { k: 'v', n: 'Literally "to be painful". Works like gustar: Me duelen los pies.' }],
          ['encantar', 'to love', { k: 'v', n: 'Literally "to be enchanted". Works like gustar.' }],
          ['molestar', 'to mind | to bother', { k: 'v', n: 'Literally "to be irritating, bothersome". Works like gustar.' }]
        ],
        dialogs: [
          ['¿Qué te gusta hacer?', 'A mí me gusta dibujar.', 'I like to draw.', { g: 'gusto' }],
          ['Me gusta mucho el tenis. ¿Y a ti?', 'A mí también.', 'Me too.', { g: 'tambien' }],
          ['No me gusta pescar.', 'A mí tampoco.', 'Me neither.', { g: 'tampoco' }],
          ['¿Te gusta nadar?', 'Sí, me gusta mucho.', 'Yes, I like it a lot.', { g: 'si' }],
          ['¿Te gusta el golf?', 'No, no me gusta para nada.', "No, I don't like it at all.", { g: 'no' }]
        ]
      },
      {
        id: 'irregulares', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos irregulares en "yo"', en: 'Verbs with an irregular yo form',
        items: [
          ['dar', 'to give'], ['decir', 'to say'], ['estar', 'to be'], ['hacer', 'to do | to make'], ['ir', 'to go'], ['oír', 'to hear'],
          ['poner', 'to put'], ['salir', 'to go out'], ['seguir', 'to follow'], ['tener', 'to have'], ['traer', 'to bring'],
          ['valer', 'to be worth'], ['venir', 'to come'], ['ver', 'to watch | to see']
        ]
      },
      {
        id: 'secuencia', group: 'vocab', kind: 'word', nocat: true,
        title: 'Las palabras de secuencia', en: 'Sequence words',
        items: [
          ['antes (de)', 'before'], ['después', 'afterward | then'], ['después de', 'after'], ['durante', 'during'],
          ['entonces', 'then | so'], ['luego', 'then'], ['más tarde', 'later | later on'], ['por último', 'finally']
        ],
        sentences: [
          ['Antes de estudiar, como.', 'Before studying, I eat.', { enAlt: ['Before I study, I eat.'], c: 'Antes', o: ['Después', 'Durante', 'Luego'] }],
          ['Después de la clase, voy al gimnasio.', 'After class, I go to the gym.', { enAlt: ['After the class, I go to the gym.'], c: 'Después', o: ['Antes', 'Durante', 'Entonces'] }],
          ['Estudio y luego descanso.', 'I study and then I rest.', { enAlt: ['I study and then rest.'], c: 'luego', o: ['antes', 'durante', 'nunca'] }],
          ['Durante la clase escucho a la profesora.', 'During class I listen to the professor.', { enAlt: ['During the class I listen to the professor.'], c: 'Durante', o: ['Antes', 'Luego', 'Entonces'] }],
          ['Más tarde hago la tarea.', 'Later I do the homework.', { enAlt: ['Later on I do the homework.', 'I do the homework later.'] }],
          ['Por último, regreso a casa.', 'Finally, I return home.', { c: 'último', o: ['menos', 'general', 'tarde'] }],
          ['Entonces salgo con Luisa.', 'Then I go out with Luisa.', { enAlt: ['So I go out with Luisa.'], c: 'Entonces', o: ['Durante', 'Antes', 'Nunca'] }]
        ]
      },

      /* ---------- grammar ---------- */
      {
        id: 'g-yo', group: 'grammar', gen: 'conj', by: 'verb', person: 0,
        verbs: ['dar', 'decir', 'estar', 'hacer', 'ir', 'oír', 'poner', 'salir', 'seguir', 'tener', 'traer', 'valer', 'venir', 'ver'],
        title: 'La forma de "yo"', en: 'Irregular yo forms',
        frames: [
          { v: 'dar', es: 'un paseo', en: 'go for a walk' }, { v: 'decir', es: 'adiós', en: 'say goodbye' },
          { v: 'estar', es: 'en el parque', en: 'be in the park' }, { v: 'hacer', es: 'la tarea', en: 'do the homework' },
          { v: 'ir', es: 'al cine', en: 'go to the movie theater' }, { v: 'oír', es: 'música', en: 'hear music' },
          { v: 'poner', es: 'el libro sobre la mesa', en: 'put the book on the table' }, { v: 'salir', es: 'con Luisa', en: 'go out with Luisa' },
          { v: 'seguir', es: 'a la profesora', en: 'follow the professor' }, { v: 'tener', es: 'un examen', en: 'have an exam' },
          { v: 'traer', es: 'la guitarra', en: 'bring the guitar' }, { v: 'venir', es: 'a la clase', en: 'come to class' },
          { v: 'ver', es: 'el béisbol', en: 'watch baseball' }
        ],
        guide: [
          { p: 'These verbs do not simply add -o in the yo form. Learn each yo form by heart.' },
          { table: { head: ['Verb', 'yo', 'Verb', 'yo'], rows: [
            ['dar', 'doy', 'salir', 'salgo'], ['decir', 'digo', 'seguir', 'sigo'], ['estar', 'estoy', 'tener', 'tengo'], ['hacer', 'hago', 'traer', 'traigo'],
            ['ir', 'voy', 'valer', 'valgo'], ['oír', 'oigo', 'venir', 'vengo'], ['poner', 'pongo', 'ver', 'veo']] } },
          { tip: 'Patterns to notice: -go (hago, pongo, salgo, tengo, traigo, valgo, vengo, digo, oigo) and -oy (doy, estoy, voy).' }
        ]
      },
      {
        id: 'g-gustar', group: 'grammar',
        title: 'El verbo gustar', en: 'Gustar and verbs that work the same way',
        sentences: [
          ['Me gusta bailar.', 'I like to dance.', { c: 'gusta', o: ['gusto', 'gustan', 'gustas'] }],
          ['A mí me gusta tocar la guitarra.', 'I like to play the guitar.', { c: 'me', o: ['te', 'le', 'mi'] }],
          ['¿Te gusta nadar?', 'Do you like to swim?', { c: 'Te', o: ['Me', 'Tú', 'Le'] }],
          ['No me gusta pescar.', "I don't like to fish.", { c: 'No', o: ['Ni', 'Sí', 'Y'] }],
          ['No me gusta para nada tejer.', "I don't like to knit at all."],
          ['Me gusta mucho.', 'I like it a lot.', { c: 'mucho', o: ['poco', 'nada', 'más'] }],
          ['Me gusta dibujar más.', 'I like to draw more.', { c: 'más', o: ['mucho', 'nada', 'menos'] }],
          ['¿Qué te gusta hacer?', 'What do you like to do?', { c: 'hacer', o: ['hago', 'haces', 'hace'], why: 'After gusta, the activity stays in the infinitive.' }],
          ['Me gusta el fútbol.', 'I like soccer.', { c: 'gusta', o: ['gustan', 'gusto', 'gustas'], why: 'El fútbol is one thing, so the verb is gusta.' }],
          ['Me gustan los deportes.', 'I like sports.', { c: 'gustan', o: ['gusta', 'gusto', 'gustamos'], why: 'Los deportes is plural, so the verb is gustan.' }],
          ['Me duelen los pies.', 'My feet hurt.', { c: 'duelen', o: ['duele', 'duelo', 'dueles'], why: 'Los pies is plural, so the verb is duelen.' }],
          ['A muchas personas les encantan los dramas coreanos.', 'A lot of people love Korean dramas.', { c: 'encantan', o: ['encanta', 'encanto', 'encantamos'], why: 'Los dramas coreanos is plural, so the verb is encantan.' }],
          ['¿Le molesta la música?', 'Does the music bother you?', { c: 'molesta', o: ['molestan', 'molesto', 'molestas'], why: 'La música is one thing, so the verb is molesta.' }],
          ['Me encanta el tenis.', 'I love tennis.', { c: 'encanta', o: ['encantan', 'encanto', 'encantas'] }],
          ['Me gusta jugar videojuegos.', 'I like to play videogames.', { enAlt: ['I like to play video games.'], c: 'jugar', o: ['juego', 'juegas', 'juega'], why: 'After gusta, the activity stays in the infinitive.' }],
          ['¿Te gusta el béisbol?', 'Do you like baseball?', { c: 'gusta', o: ['gustas', 'gustan', 'gusto'] }],
          ['No me gusta levantar pesas.', "I don't like to lift weights.", { c: 'gusta', o: ['gustan', 'gusto', 'gustas'] }],
          ['Me encantan los deportes.', 'I love sports.', { c: 'encantan', o: ['encanta', 'encanto', 'encantamos'], why: 'Los deportes is plural, so the verb is encantan.' }]
        ],
        guide: [
          { p: 'Gustar does not work like "to like". Me gusta bailar says, word for word, "dancing is pleasing to me". The person who likes it is shown by me, te, le, les.' },
          { ex: [['¿Qué te gusta hacer?', 'What do you like to do?'], ['A mí me gusta…', 'I like to… (a mí adds emphasis)'], ['No me gusta para nada…', "I don't like to… at all"], ['A mí también. / A mí tampoco.', 'Me too. / Me neither.']] },
          { p: 'Use gusta with an activity or one thing, and gustan with more than one thing. Doler, encantar and molestar follow the same pattern.' },
          { ex: [['Me duelen los pies.', 'My feet hurt.'], ['A muchas personas les encantan los dramas coreanos.', 'A lot of people love Korean dramas.'], ['¿Le molesta la música?', 'Does the music bother you?']] }
        ]
      },
      {
        id: 'g-negativas', group: 'grammar', gen: 'groups',
        title: 'Indefinidas y negativas', en: 'Sorting indefinite and negative words',
        q: 'Indefinite or negative?', find: 'Which word is {b}?', odd: 'Three of these are {b}. Which one is not?',
        pairs: [['algo', 'nada'], ['alguien', 'nadie'], ['alguno', 'ninguno'], ['siempre', 'nunca'], ['también', 'tampoco'], ['o…o', 'ni…ni'], ['algún', 'ningún']],
        buckets: [
          { key: 'indef', label: 'indefinite', items: [['algo', 'something'], ['alguien', 'someone'], ['alguno', 'some, any'], ['algún', 'some, any'], ['siempre', 'always'], ['también', 'also, too'], ['o…o', 'either…or']] },
          { key: 'neg', label: 'negative', items: [['nada', 'nothing'], ['nadie', 'no one'], ['ninguno', 'none, not any'], ['ningún', 'no, not any'], ['nunca', 'never'], ['jamás', 'never'], ['tampoco', 'neither'], ['ni…ni', 'neither…nor']] }
        ],
        guide: [
          { p: 'Each indefinite word on your sheet has a negative partner.' },
          { table: { head: ['Indefinite', 'Negative'], rows: [
            ['algo (something)', 'nada (nothing)'], ['alguien (someone)', 'nadie (no one)'], ['alguno/a(s), algún (some, any)', 'ninguno/a, ningún (none, not any)'],
            ['siempre (always)', 'nunca, jamás (never)'], ['también (also, too)', 'tampoco (neither, not either)'], ['o…o (either…or)', 'ni…ni (neither…nor)']] } }
        ]
      },
      {
        id: 'g-frecuencia', group: 'grammar', gen: 'groups',
        title: '¿Con qué frecuencia?', en: 'Sorting adverbs by how often',
        q: 'Frequently or less frequently?', find: 'Which one means {b}?', odd: 'Three of these mean {b}. Which one does not?',
        buckets: [
          { key: 'mucho', label: 'con frecuencia', items: [['a menudo', 'often'], ['bastante', 'quite often'], ['cada semana', 'each week'], ['constantemente', 'constantly'],
            ['generalmente', 'generally'], ['muchas veces', 'many times'], ['mucho', 'a lot'], ['regularmente', 'regularly'], ['siempre', 'always'],
            ['todos los días', 'every day'], ['diariamente', 'daily'], ['usualmente', 'usually']] },
          { key: 'poco', label: 'poca frecuencia', items: [['a veces', 'sometimes'], ['apenas', 'hardly ever'], ['casi nunca', 'almost never'], ['de vez en cuando', 'from time to time'],
            ['jamás', 'never'], ['nunca', 'never'], ['pocas veces', 'rarely'], ['poco', 'a little bit'], ['rara vez', 'seldom']] }
        ],
        guide: [
          { p: 'Your sheet splits the adverbs of frequency into two groups: con frecuencia (frequently) and poca frecuencia (less frequently).' },
          { ex: [['Siempre estudio.', 'I always study.'], ['A veces estudio.', 'Sometimes I study.'], ['Casi nunca estudio.', 'I almost never study.'], ['Nunca estudio.', 'I never study.']] }
        ]
      }
    ],
    readings: [
      {
        id: 'barrio', title: 'My neighborhood',
        lines: [
          ['', 'Mi barrio es interesante. El supermercado está cerca de mi casa, al lado del banco. La farmacia está enfrente del parque.'],
          ['', 'Los sábados voy al cine con Luisa. Después, comemos en un restaurante.'],
          ['', 'A veces voy al gimnasio y nado en la piscina. Nunca voy a la discoteca.'],
          ['', 'Me gusta el tenis y me gusta mucho nadar. No me gusta para nada pescar.'],
          ['', 'Esta noche voy al teatro. Mañana tengo que trabajar en la tienda.']
        ],
        questions: [
          { q: 'Where is the supermarket?', options: ['Close to the house, next to the bank', 'In front of the park', 'Far from the house', 'Next to the pharmacy'] },
          { q: 'What happens on Saturdays?', options: ['The movies with Luisa, then a restaurant', 'The gym, then the pool', 'Work at the store', 'The theater with Luisa'] },
          { q: 'How often does the narrator go to the gym?', options: ['Sometimes', 'Always', 'Never', 'Every day'] },
          { q: 'Where does the narrator never go?', options: ['The night club', 'The pool', 'The movies', 'The theater'] },
          { q: 'What does the narrator not like at all?', options: ['Fishing', 'Swimming', 'Tennis', 'The theater'] },
          { q: 'What is the plan for tomorrow?', options: ['Working at the store', 'Going to the theater', 'Swimming in the pool', 'Going to the movies'], why: 'Mañana tengo que trabajar en la tienda.' }
        ]
      },
      {
        id: 'gustos', title: 'What do you like to do?',
        lines: [
          ['Ana', '¿Qué te gusta hacer?'],
          ['Luis', 'A mí me gusta tocar la guitarra. ¿Y a ti?'],
          ['Ana', 'A mí también. Y me gusta dibujar. ¿Te gusta jugar videojuegos?'],
          ['Luis', 'No, no me gusta para nada.'],
          ['Ana', 'A mí tampoco. ¿Practicas deportes?'],
          ['Luis', 'Sí. Practico el fútbol todos los días. Casi nunca veo el béisbol.'],
          ['Ana', 'Yo nado a menudo, pero nunca levanto pesas.'],
          ['Luis', 'Esta tarde doy un paseo. Luego hago la tarea y, por último, salgo con Carlos.']
        ],
        questions: [
          { q: 'What does Luis like to do?', options: ['Play the guitar', 'Play videogames', 'Draw', 'Lift weights'] },
          { q: 'Does Ana like to play the guitar?', options: ['Yes: she says "A mí también"', 'No: she says "A mí tampoco"', 'She does not say', 'Only the piano'] },
          { q: 'Who likes videogames?', options: ['Neither of them', 'Both of them', 'Only Luis', 'Only Ana'], why: 'Luis: no me gusta para nada. Ana: a mí tampoco.' },
          { q: 'How often does Luis practice soccer?', options: ['Every day', 'Almost never', 'Often', 'Each week'] },
          { q: 'What does Ana do often?', options: ['Swim', 'Lift weights', 'Watch baseball', 'Go for a walk'] },
          { q: 'What is the last thing Luis does this afternoon?', options: ['Goes out with Carlos', 'Does the homework', 'Goes for a walk', 'Practices soccer'], why: 'Por último means "finally".' }
        ]
      }
    ],
    writing: [
      {
        id: 'gustos', title: 'Likes and dislikes',
        task: 'Write two things you like to do and one thing you do not like. Then ask a friend what they like.',
        min: 14,
        checks: [
          { label: 'Me gusta…', re: '\\bme gusta' },
          { label: 'No me gusta…', re: 'no me gusta' },
          { label: 'At least 3 pastimes or sports', uses: ['pasatiempos', 'deportes'], n: 3 },
          { label: 'A question for your friend (¿Te gusta…? / ¿Y a ti?)', re: '(te gusta|y a ti)' }
        ],
        model: 'Me gusta tocar la guitarra y me gusta mucho el fútbol. No me gusta para nada pescar. ¿Te gusta nadar?'
      },
      {
        id: 'frecuencia', title: 'How often',
        task: 'Write four sentences about where you go and what you do. Put a frequency word in each (siempre, a veces, nunca…).',
        min: 18,
        checks: [
          { label: 'Three different frequency words', count: '(siempre|a menudo|a veces|casi nunca|nunca|todos los dias|de vez en cuando|rara vez|muchas veces|pocas veces|generalmente|usualmente|cada semana|jamas)', n: 3 },
          { label: 'At least 2 places in the community', uses: ['lugares1', 'lugares2'], n: 2 },
          { label: 'An irregular yo form (voy, salgo, hago, veo…)', re: '\\b(voy|salgo|hago|veo|tengo|doy|pongo|traigo|vengo|oigo|digo|estoy|sigo)\\b' }
        ],
        model: 'Siempre estudio en la biblioteca. A veces voy al cine con Luisa. Casi nunca salgo los lunes. Nunca voy a la discoteca.'
      },
      {
        id: 'secuencia', title: 'Your day in order',
        task: 'Describe what you do tomorrow, in order. Use at least three sequence words (antes de, luego, después, más tarde, por último).',
        min: 20,
        checks: [
          { label: 'Three different sequence words', count: '(antes|despues|luego|entonces|mas tarde|por ultimo|durante)', n: 3 },
          { label: 'A future expression (mañana, esta tarde, esta noche…)', re: '(manana|esta tarde|esta noche|esta semana)' },
          { label: 'At least 3 verbs in the yo form', count: '\\b(\\w+o|voy|doy|estoy|soy)\\b', n: 3 }
        ],
        model: 'Mañana voy a la universidad. Antes de la clase, estudio en la biblioteca. Luego como en la cafetería. Más tarde hago la tarea y, por último, salgo con Carlos.'
      }
    ]
  });
})(window.RP);
