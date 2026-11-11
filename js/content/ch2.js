/* Capítulo 2 — transcribed from the course vocabulary sheet (pages 2-3). */
(function (RP) {
  'use strict';

  const SUBJECTS = [
    { es: 'Él', en: 'He', g: 'm' }, { es: 'Ella', en: 'She', g: 'f' },
    { es: 'El profesor', en: 'The professor', g: 'm' }, { es: 'La profesora', en: 'The professor', g: 'f' },
    { es: 'Carlos', en: 'Carlos', g: 'm' }, { es: 'María', en: 'María', g: 'f' },
    { es: 'Diego', en: 'Diego', g: 'm' }, { es: 'Sofía', en: 'Sofía', g: 'f' }
  ];

  RP.content.chapter({
    id: 'c2', n: 2, hue: 'coral',
    title: 'Capítulo 2',
    name: 'Fechas, adjetivos, ser y estar',
    blurb: 'Días de la semana, meses del año, expresiones de tiempo, adjetivos, números 100+, países y nacionalidades, localización, ser y estar',
    units: [
      {
        id: 'dias', group: 'vocab', kind: 'day', ordered: 7,
        title: 'Los días de la semana', en: 'Days of the week',
        items: [
          ['el lunes', 'Monday'], ['el martes', 'Tuesday'], ['el miércoles', 'Wednesday'], ['el jueves', 'Thursday'],
          ['el viernes', 'Friday'], ['el sábado', 'Saturday'], ['el domingo', 'Sunday'], ['el fin de semana', 'weekend']
        ],
        sentences: [
          ['Hoy es lunes.', 'Today is Monday.', { c: 'lunes', o: ['martes', 'jueves', 'domingo'] }],
          ['Mañana es martes.', 'Tomorrow is Tuesday.', { c: 'martes', o: ['miércoles', 'lunes', 'sábado'] }],
          ['Hoy es viernes.', 'Today is Friday.', { c: 'viernes', o: ['jueves', 'sábado', 'lunes'] }],
          ['Mañana es sábado.', 'Tomorrow is Saturday.', { c: 'sábado', o: ['domingo', 'viernes', 'miércoles'] }],
          ['Pasado mañana es domingo.', 'The day after tomorrow is Sunday.', { c: 'domingo', o: ['lunes', 'sábado', 'jueves'] }],
          ['Es el martes.', "It's Tuesday.", { enAlt: ['It is on Tuesday.'] }],
          ['Es el lunes que viene.', "It's next Monday."]
        ],
        dialogs: [
          ['¿Qué día es hoy?', 'Hoy es miércoles.', 'Today is Wednesday.', { g: 'day' }],
          ['¿Cuándo es?', 'Es el jueves.', "It's Thursday.", { g: 'day' }]
        ]
      },
      {
        id: 'meses', group: 'vocab', kind: 'month', ordered: 12,
        title: 'Los meses del año', en: 'Months of the year',
        items: [
          ['enero', 'January'], ['febrero', 'February'], ['marzo', 'March'], ['abril', 'April'], ['mayo', 'May'], ['junio', 'June'],
          ['julio', 'July'], ['agosto', 'August'], ['septiembre', 'September'], ['octubre', 'October'], ['noviembre', 'November'], ['diciembre', 'December']
        ],
        sentences: [
          ['Hoy es el 22 de marzo.', 'Today is the 22nd of March.', { enAlt: ['Today is March 22.', 'Today is March 22nd.'], c: 'marzo', o: ['mayo', 'martes', 'junio'] }],
          ['Hoy es el 4 de julio.', 'Today is the 4th of July.', { enAlt: ['Today is July 4.', 'Today is July 4th.'], c: 'julio', o: ['junio', 'jueves', 'enero'] }],
          ['Es el 15 de septiembre.', "It's the 15th of September.", { enAlt: ["It's September 15.", "It's September 15th."], c: 'septiembre', o: ['noviembre', 'diciembre', 'sábado'] }],
          ['Mi cumpleaños es el 3 de mayo.', 'My birthday is the 3rd of May.', { enAlt: ['My birthday is May 3.', 'My birthday is May 3rd.'], c: 'mayo', o: ['marzo', 'martes', 'abril'] }],
          ['Hoy es el 25 de diciembre.', 'Today is the 25th of December.', { enAlt: ['Today is December 25.', 'Today is December 25th.'], c: 'diciembre', o: ['noviembre', 'domingo', 'octubre'] }]
        ]
      },
      {
        id: 'tiempo', group: 'vocab', kind: 'phrase',
        title: 'Las expresiones de tiempo', en: 'Time expressions',
        items: [
          ['¿Qué día es hoy?', 'What day is today?'],
          ['¿Cuál es la fecha de hoy?', "What is today's date?"],
          ['Hoy es…', 'Today is…'],
          ['ayer', 'yesterday'],
          ['anteayer', 'the day before yesterday'],
          ['hoy', 'today'],
          ['mañana', 'tomorrow'],
          ['pasado mañana', 'the day after tomorrow'],
          ['siempre', 'always'],
          ['¿Cuándo es…?', 'When is it…?', { ea: ['When is'] }],
          ['Es el martes', "It's Tuesday"],
          ['Es en tres días', "It's in three days"],
          ['Es el lunes que viene', "It's next Monday"],
          ['¿Cuándo es tu cumpleaños?', 'When is your birthday?'],
          ['Es el 22 de marzo', "It's the 22nd of March", { ea: ["It's March 22", "It's March 22nd"] }]
        ],
        dialogs: [
          ['¿Cuál es la fecha de hoy?', 'Hoy es el 10 de octubre.', 'Today is the 10th of October.', { g: 'date' }],
          ['¿Cuándo es tu cumpleaños?', 'Es el 22 de marzo.', "It's the 22nd of March.", { g: 'bday' }],
          ['¿Qué día es hoy?', 'Hoy es jueves.', 'Today is Thursday.', { g: 'day' }],
          ['¿Cuándo es?', 'Es en tres días.', "It's in three days.", { g: 'when' }]
        ]
      },
      {
        id: 'fisico', group: 'vocab', kind: 'adj',
        title: 'El aspecto físico', en: 'Physical attributes, usually used with ser',
        items: [
          ['alto/a', 'tall'], ['bajo/a', 'short', { h: 'height' }], ['bonito/a', 'pretty | beautiful'], ['delgado/a', 'thin | skinny'],
          ['feo/a', 'ugly'], ['gordo/a', 'fat'], ['grande', 'large | big'], ['guapo/a', 'handsome'], ['joven', 'young'],
          ['moreno/a', 'dark-haired | dark-skinned'], ['pelirrojo/a', 'red-haired'], ['pequeño/a', 'small'], ['rubio/a', 'blonde'], ['viejo/a', 'old']
        ],
        sentences: [
          ['Él es alto.', 'He is tall.', { c: 'alto', o: ['alta', 'bajo', 'joven'] }],
          ['Ella es baja.', 'She is short.', { c: 'baja', o: ['bajo', 'alta', 'joven'] }],
          ['El profesor es viejo.', 'The professor is old.', { c: 'viejo', o: ['vieja', 'joven', 'feo'] }],
          ['La profesora es joven.', 'The professor is young.', { c: 'joven', o: ['vieja', 'grande', 'rubia'] }],
          ['María es rubia.', 'María is blonde.', { c: 'rubia', o: ['rubio', 'morena', 'pelirroja'] }],
          ['Carlos es moreno.', 'Carlos is dark-haired.', { enAlt: ['Carlos is dark-skinned.'], c: 'moreno', o: ['morena', 'rubio', 'pelirrojo'] }],
          ['Ella es bonita.', 'She is pretty.', { enAlt: ['She is beautiful.'], c: 'bonita', o: ['bonito', 'fea', 'gorda'] }],
          ['Él es guapo.', 'He is handsome.', { c: 'guapo', o: ['guapa', 'feo', 'gordo'] }],
          ['El libro es pequeño.', 'The book is small.', { c: 'pequeño', o: ['pequeña', 'grande', 'delgado'] }],
          ['La mochila es grande.', 'The backpack is big.', { enAlt: ['The backpack is large.'], c: 'grande', o: ['pequeña', 'alta', 'joven'] }]
        ]
      },
      {
        id: 'person1', group: 'vocab', kind: 'adj',
        title: 'La personalidad I', en: 'Personality traits, part 1',
        items: [
          ['aburrido/a', 'boring'], ['amable', 'nice | amiable'], ['antipático/a', 'unfriendly'], ['atlético/a', 'athletic'],
          ['bueno/a', 'good'], ['cariñoso/a', 'caring'], ['cómico/a', 'funny'], ['egoísta', 'selfish'], ['famoso/a', 'famous'],
          ['generoso/a', 'generous'], ['honesto/a', 'honest'], ['impaciente', 'impatient']
        ],
        sentences: [
          ['Él es antipático.', 'He is unfriendly.', { c: 'antipático', o: ['antipática', 'simpático', 'atlético'] }],
          ['El libro es aburrido.', 'The book is boring.', { c: 'aburrido', o: ['aburrida', 'cómico', 'famoso'] }],
          ['Ella es muy generosa.', 'She is very generous.', { c: 'generosa', o: ['generoso', 'egoísta', 'famosa'] }],
          ['Él es cómico.', 'He is funny.', { c: 'cómico', o: ['cómica', 'honesto', 'bueno'] }],
          ['La profesora es amable.', 'The professor is nice.', { enAlt: ['The professor is amiable.'], c: 'amable', o: ['egoísta', 'impaciente', 'famosa'] }],
          ['Carlos es atlético.', 'Carlos is athletic.', { c: 'atlético', o: ['atlética', 'antipático', 'aburrido'] }],
          ['María es cariñosa.', 'María is caring.', { c: 'cariñosa', o: ['cariñoso', 'generosa', 'honesta'] }],
          ['El profesor es famoso.', 'The professor is famous.', { c: 'famoso', o: ['famosa', 'bueno', 'cómico'] }]
        ]
      },
      {
        id: 'person2', group: 'vocab', kind: 'adj',
        title: 'La personalidad II', en: 'Personality traits, part 2',
        items: [
          ['inteligente', 'intelligent'], ['interesante', 'interesting'], ['malo/a', 'bad'], ['paciente', 'patient'], ['perezoso/a', 'lazy'],
          ['pobre', 'poor'], ['rico/a', 'rich'], ['serio/a', 'serious'], ['simpático/a', 'nice | friendly'], ['sociable', 'social'],
          ['tímido/a', 'shy | timid'], ['tonto/a', 'foolish | silly'], ['trabajador/a', 'hard-working']
        ],
        sentences: [
          ['Ella es simpática.', 'She is nice.', { enAlt: ['She is friendly.'], c: 'simpática', o: ['simpático', 'antipática', 'tímida'] }],
          ['La profesora es inteligente.', 'The professor is intelligent.', { c: 'inteligente', o: ['interesante', 'paciente', 'perezosa'] }],
          ['El estudiante es perezoso.', 'The student is lazy.', { c: 'perezoso', o: ['perezosa', 'trabajador', 'serio'] }],
          ['María es trabajadora.', 'María is hard-working.', { c: 'trabajadora', o: ['trabajador', 'perezosa', 'tímida'] }],
          ['Carlos es tímido.', 'Carlos is shy.', { enAlt: ['Carlos is timid.'], c: 'tímido', o: ['tímida', 'tonto', 'serio'] }],
          ['El libro es interesante.', 'The book is interesting.', { c: 'interesante', o: ['inteligente', 'paciente', 'sociable'] }],
          ['Yo soy paciente.', 'I am patient.', { c: 'paciente', o: ['pobre', 'sociable', 'interesante'] }],
          ['Tú eres sociable.', 'You are social.', { c: 'sociable', o: ['serio', 'pobre', 'paciente'] }],
          ['Él es rico.', 'He is rich.', { c: 'rico', o: ['rica', 'pobre', 'malo'] }]
        ]
      },
      {
        id: 'numeros', group: 'vocab', gen: 'num',
        title: 'Los números 100+', en: 'Numbers 100 and up',
        sets: [
          { key: 'cien', label: '100 to 199', list: [100, 101, 102, 110, 115, 120, 125, 133, 144, 150, 167, 175, 180, 199] },
          { key: 'cientos', label: '200, 300 … 900', list: [200, 300, 400, 500, 600, 700, 800, 900] },
          { key: 'c201-999', label: '201 to 999', list: [215, 250, 321, 365, 410, 480, 512, 555, 590, 640, 701, 750, 777, 808, 860, 912, 990] },
          { key: 'mil', label: '1.000 to 9.999', list: [1000, 1500, 2000, 2500, 3000, 4200, 5000, 5600, 6000, 7300, 8000, 9100, 1900, 2026, 1492] },
          { key: 'miles', label: '10.000 to 999.000', list: [10000, 15000, 20000, 40000, 50000, 75000, 100000, 120000, 200000, 250000, 500000, 800000] },
          { key: 'millones', label: 'Millions', list: [1000000, 2000000, 3000000, 5000000, 10000000, 1500000, 2500000] }
        ],
        guide: [
          { p: '100 on its own is cien. As soon as anything follows it, it becomes ciento: ciento uno, ciento quince.' },
          { table: { head: ['Number', 'Spanish'], rows: [['200', 'doscientos'], ['300', 'trescientos'], ['400', 'cuatrocientos'], ['500', 'quinientos'],
            ['600', 'seiscientos'], ['700', 'setecientos'], ['800', 'ochocientos'], ['900', 'novecientos']] } },
          { tip: 'Watch the three irregular ones: quinientos (500), setecientos (700), novecientos (900).' },
          { p: '1.000 is mil (no "un"). 2.000 is dos mil. 1.000.000 is un millón and 2.000.000 is dos millones. Spanish writes a period where English writes a comma.' },
          { ex: [['mil quinientos', '1.500'], ['cuarenta mil', '40.000'], ['cien mil', '100.000']] }
        ]
      },
      {
        id: 'nacion1', group: 'vocab', kind: 'nat', nocat: true,
        title: 'Los países y las nacionalidades I', en: 'Countries and nationalities, part 1',
        items: [
          ['¿De dónde eres? Yo soy de…', 'Where are you from? I am from…', { k: 'phrase', noType: true }],
          ['¿Cuál es tu nacionalidad? Yo soy…', 'What is your nationality? I am…', { k: 'phrase', noType: true }],
          ['argentino/a', 'from Argentina | Argentine | Argentinian'],
          ['boliviano/a', 'from Bolivia | Bolivian'],
          ['chileno/a', 'from Chile | Chilean'],
          ['colombiano/a', 'from Colombia | Colombian'],
          ['costarricense', 'from Costa Rica | Costa Rican'],
          ['cubano/a', 'from Cuba | Cuban'],
          ['dominicano/a', 'from the Dominican Republic | Dominican', { n: 'Country: República Dominicana' }],
          ['ecuatoriano/a', 'from Ecuador | Ecuadorian'],
          ['estadounidense', 'from the United States | American', { n: 'Country: Estados Unidos' }]
        ],
        sentences: [
          ['Yo soy de México.', 'I am from Mexico.', { c: 'soy', o: ['es', 'eres', 'son'] }],
          ['Ella es de Costa Rica.', 'She is from Costa Rica.', { c: 'es', o: ['soy', 'eres', 'son'] }],
          ['Él es cubano.', 'He is Cuban.', { enAlt: ['He is from Cuba.'], c: 'cubano', o: ['cubana', 'chileno', 'colombiano'] }],
          ['Ella es colombiana.', 'She is Colombian.', { enAlt: ['She is from Colombia.'], c: 'colombiana', o: ['colombiano', 'boliviana', 'cubana'] }],
          ['Soy estadounidense.', 'I am American.', { enAlt: ['I am from the United States.'] }],
          ['Carlos es chileno.', 'Carlos is Chilean.', { enAlt: ['Carlos is from Chile.'], c: 'chileno', o: ['chilena', 'cubano', 'argentino'] }],
          ['María es argentina.', 'María is Argentine.', { enAlt: ['María is Argentinian.', 'María is from Argentina.'], c: 'argentina', o: ['argentino', 'dominicana', 'ecuatoriana'] }]
        ],
        dialogs: [
          ['¿Cuál es tu nacionalidad?', 'Yo soy colombiano.', 'I am Colombian.', { g: 'nat' }],
          ['¿De dónde eres?', 'Yo soy de Costa Rica.', 'I am from Costa Rica.', { g: 'from' }]
        ]
      },
      {
        id: 'nacion2', group: 'vocab', kind: 'nat', nocat: true,
        title: 'Los países y las nacionalidades II', en: 'Countries and nationalities, part 2',
        items: [
          ['guatemalteco/a', 'from Guatemala | Guatemalan'],
          ['ecuatoguineano/a', 'from Equatorial Guinea | Equatorial Guinean', { n: 'Country: Guinea Ecuatorial' }],
          ['hondureño/a', 'from Honduras | Honduran'],
          ['mexicano/a', 'from Mexico | Mexican', { n: 'Country: México' }],
          ['nicaragüense', 'from Nicaragua | Nicaraguan'],
          ['panameño/a', 'from Panama | Panamanian', { n: 'Country: Panamá' }],
          ['paraguayo/a', 'from Paraguay | Paraguayan'],
          ['peruano/a', 'from Peru | Peruvian', { n: 'Country: Perú' }],
          ['puertorriqueño/a', 'from Puerto Rico | Puerto Rican'],
          ['salvadoreño/a', 'from El Salvador | Salvadoran'],
          ['uruguayo/a', 'from Uruguay | Uruguayan'],
          ['venezolano/a', 'from Venezuela | Venezuelan']
        ],
        sentences: [
          ['Ella es mexicana.', 'She is Mexican.', { enAlt: ['She is from Mexico.'], c: 'mexicana', o: ['mexicano', 'peruana', 'panameña'] }],
          ['Él es peruano.', 'He is Peruvian.', { enAlt: ['He is from Peru.'], c: 'peruano', o: ['peruana', 'paraguayo', 'uruguayo'] }],
          ['Nosotros somos de Venezuela.', 'We are from Venezuela.', { c: 'somos', o: ['son', 'soy', 'sois'] }],
          ['Ellos son de Honduras.', 'They are from Honduras.', { c: 'son', o: ['somos', 'es', 'eres'] }],
          ['Diego es puertorriqueño.', 'Diego is Puerto Rican.', { enAlt: ['Diego is from Puerto Rico.'], c: 'puertorriqueño', o: ['puertorriqueña', 'salvadoreño', 'hondureño'] }],
          ['Sofía es guatemalteca.', 'Sofía is Guatemalan.', { enAlt: ['Sofía is from Guatemala.'], c: 'guatemalteca', o: ['guatemalteco', 'venezolana', 'uruguaya'] }]
        ]
      },
      {
        id: 'lugar', group: 'vocab', kind: 'adv',
        title: 'Los adverbios con localización', en: 'Adverbs used with location, and ¿dónde? questions',
        items: [
          ['allá', 'over there'], ['allí', 'there'], ['aquí', 'here'], ['con', 'with'], ['sin', 'without']
        ],
        sentences: [
          ['Soy de Santa Ana, California.', "I'm from Santa Ana, California."],
          ['¿Dónde está Santa Ana?', 'Where is Santa Ana?', { c: 'está', o: ['es', 'estoy', 'están'] }],
          ['Santa Ana está cerca de Costa Mesa.', 'Santa Ana is close to Costa Mesa.', { enAlt: ['Santa Ana is near Costa Mesa.'], c: 'cerca', o: ['lejos', 'dentro', 'debajo'] }],
          ['El libro está aquí.', 'The book is here.', { c: 'aquí', o: ['allí', 'allá', 'sin'] }],
          ['La mochila está allí.', 'The backpack is there.', { c: 'allí', o: ['aquí', 'con', 'sin'] }],
          ['El profesor está allá.', 'The professor is over there.', { c: 'allá', o: ['aquí', 'con', 'sin'] }],
          ['Estoy aquí con María.', 'I am here with María.', { c: 'con', o: ['sin', 'allí', 'de'] }],
          ['Estoy sin el libro.', 'I am without the book.', { c: 'sin', o: ['con', 'aquí', 'allá'] }]
        ],
        dialogs: [
          ['¿Dónde está Santa Ana?', 'Santa Ana está cerca de Costa Mesa.', 'Santa Ana is close to Costa Mesa.', { g: 'where' }],
          ['¿De dónde eres?', 'Soy de Santa Ana, California.', "I'm from Santa Ana, California.", { g: 'from' }]
        ]
      },
      {
        id: 'preposiciones', group: 'vocab', kind: 'prep',
        title: 'Las preposiciones', en: 'Prepositions + location, used with estar',
        items: [
          ['a la derecha de', 'to the right of'], ['a la izquierda de', 'to the left of'], ['al lado de', 'beside | next to'],
          ['alrededor de', 'around'], ['cerca de', 'close to | near'], ['debajo de', 'below | under'], ['dentro de', 'inside of | inside'],
          ['detrás de', 'behind | behind of'], ['en', 'on | in | at'], ['encima de', 'on | above | on top of'], ['enfrente de', 'in front of'],
          ['entre', 'between | among'], ['fuera de', 'outside of | outside'], ['lejos de', 'far from'], ['sobre', 'on | over']
        ],
        sentences: [
          ['El libro está sobre la mesa.', 'The book is on the table.', { c: 'sobre', o: ['entre', 'sin', 'con'] }],
          ['El lápiz está debajo de la silla.', 'The pencil is under the chair.', { enAlt: ['The pencil is below the chair.'], c: 'debajo', o: ['encima', 'dentro', 'lejos'] }],
          ['La mochila está al lado del escritorio.', 'The backpack is next to the desk.', { enAlt: ['The backpack is beside the desk.'] }],
          ['El cuaderno está dentro de la mochila.', 'The notebook is inside the backpack.', { enAlt: ['The notebook is inside of the backpack.'], c: 'dentro', o: ['fuera', 'debajo', 'lejos'] }],
          ['El reloj está en la pared.', 'The clock is on the wall.', { c: 'en', o: ['entre', 'sin', 'de'] }],
          ['La pizarra está detrás del profesor.', 'The whiteboard is behind the professor.', { c: 'detrás', o: ['enfrente', 'dentro', 'encima'] }],
          ['El papel está encima del escritorio.', 'The paper is on top of the desk.', { enAlt: ['The paper is on the desk.', 'The paper is above the desk.'], c: 'encima', o: ['debajo', 'dentro', 'detrás'] }],
          ['La silla está enfrente de la mesa.', 'The chair is in front of the table.', { c: 'enfrente', o: ['detrás', 'debajo', 'dentro'] }],
          ['La calculadora está al lado de la computadora.', 'The calculator is next to the computer.', { enAlt: ['The calculator is beside the computer.'] }],
          ['La basura está cerca de la puerta.', 'The trash is close to the door.', { enAlt: ['The trash is near the door.'], c: 'cerca', o: ['lejos', 'dentro', 'encima'] }],
          ['La ventana está a la izquierda de la puerta.', 'The window is to the left of the door.', { c: 'izquierda', o: ['derecha', 'lado', 'mesa'] }],
          ['La puerta está a la derecha de la pizarra.', 'The door is to the right of the whiteboard.', { c: 'derecha', o: ['izquierda', 'lado', 'silla'] }],
          ['El estudiante está entre la puerta y la ventana.', 'The student is between the door and the window.', { c: 'entre', o: ['sobre', 'sin', 'en'] }],
          ['La luz está en el techo.', 'The light is on the ceiling.'],
          ['El profesor está lejos de la puerta.', 'The professor is far from the door.', { c: 'lejos', o: ['cerca', 'dentro', 'debajo'] }],
          ['El teléfono móvil está fuera de la mochila.', 'The cell phone is outside of the backpack.', { enAlt: ['The cell phone is outside the backpack.'], c: 'fuera', o: ['dentro', 'debajo', 'cerca'] }],
          ['Los estudiantes están alrededor de la mesa.', 'The students are around the table.', { c: 'alrededor', o: ['encima', 'debajo', 'dentro'] }]
        ]
      },

      /* ---------- grammar ---------- */
      {
        id: 'ser', group: 'grammar', gen: 'conj', verbs: ['ser'], gloss: { ser: 'to be' }, eng: { ser: '' },
        title: 'El verbo ser', en: 'Pronouns and the verb ser',
        frames: [
          { es: 'de México', en: 'be from Mexico' }, { es: 'de Colombia', en: 'be from Colombia' },
          { es: 'de Estados Unidos', en: 'be from the United States' }, { es: 'de Perú', en: 'be from Peru' },
          { es: 'de Santa Ana', en: 'be from Santa Ana' }, { es: 'estudiante', en: 'be a student', only: [0, 1, 2] }
        ],
        guide: [
          { p: 'Ser means "to be". Each subject pronoun has its own form.' },
          { verbs: ['ser'], en: ['I am', 'you are (informal)', 'he / she is, you are (formal)', 'we are', 'you all are (informal, Spain)', 'they / you all are'] },
          { tip: 'Your sheet pairs physical and personality adjectives with ser: Él es alto. Ella es simpática.' }
        ]
      },
      {
        id: 'estar', group: 'grammar', gen: 'conj', verbs: ['estar'], gloss: { estar: 'to be' }, eng: { estar: '' },
        title: 'El verbo estar', en: 'Pronouns and the verb estar',
        frames: [
          { es: 'aquí', en: 'be here' }, { es: 'allí', en: 'be there' }, { es: 'cerca de la puerta', en: 'be close to the door' },
          { es: 'lejos de la ventana', en: 'be far from the window' }, { es: 'al lado de la mesa', en: 'be next to the table' },
          { es: 'en California', en: 'be in California' }, { es: 'bien', en: 'be well' }, { es: 'enfrente de la pizarra', en: 'be in front of the whiteboard' }
        ],
        guide: [
          { p: 'Estar also means "to be". Every form except estamos carries an accent on the ending or is irregular: estoy, estás, está, estáis, están.' },
          { verbs: ['estar'], en: ['I am', 'you are (informal)', 'he / she is, you are (formal)', 'we are', 'you all are (informal, mainly Spain)', 'they / you all are'] },
          { tip: 'Your sheet pairs prepositions of location with estar: Santa Ana está cerca de Costa Mesa.' }
        ]
      },
      {
        id: 'concordancia', group: 'grammar', gen: 'agree', from: ['fisico', 'person1', 'person2'], subjects: SUBJECTS,
        title: 'Adjetivos: -o / -a', en: 'Making adjectives agree',
        guide: [
          { p: 'On your sheet, adjectives written with /a have two forms: the -o form describes a male, the -a form describes a female.' },
          { ex: [['Él es alto.', 'He is tall.'], ['Ella es alta.', 'She is tall.'], ['Carlos es trabajador.', 'Carlos is hard-working.'], ['María es trabajadora.', 'María is hard-working.']] },
          { p: 'Adjectives listed without /a stay the same for both: grande, joven, inteligente, interesante, paciente, pobre, sociable, amable, egoísta, impaciente.' },
          { ex: [['Él es inteligente.', 'He is intelligent.'], ['Ella es inteligente.', 'She is intelligent.']] }
        ]
      },
      {
        id: 'serestar', group: 'grammar', gen: 'serEstar',
        title: '¿Ser o estar? (primeros usos)', en: 'Ser or estar: first uses',
        cats: [
          { key: 'desc', verb: 'ser', word: 'Description', rule: 'Physical and personality traits usually go with ser.', s: [
            ['Él es alto.', 'He is tall.', 'es'], ['Ella es simpática.', 'She is nice.', 'es'], ['Yo soy paciente.', 'I am patient.', 'soy'],
            ['Tú eres inteligente.', 'You are intelligent.', 'eres'], ['La profesora es joven.', 'The professor is young.', 'es'],
            ['El libro es interesante.', 'The book is interesting.', 'es']] },
          { key: 'origin', verb: 'ser', word: 'Origin', rule: 'Where someone is from uses ser de.', s: [
            ['Soy de Santa Ana, California.', "I'm from Santa Ana, California.", 'Soy'], ['¿De dónde eres?', 'Where are you from?', 'eres'],
            ['Ella es de Perú.', 'She is from Peru.', 'es'], ['Nosotros somos de México.', 'We are from Mexico.', 'somos'],
            ['Ellos son de Cuba.', 'They are from Cuba.', 'son']] },
          { key: 'date', verb: 'ser', word: 'Day and date', rule: 'Days and dates use ser.', s: [
            ['Hoy es lunes.', 'Today is Monday.', 'es'], ['Es el martes.', "It's Tuesday.", 'Es'],
            ['Mi cumpleaños es el 22 de marzo.', 'My birthday is the 22nd of March.', 'es'], ['Hoy es el 3 de mayo.', 'Today is the 3rd of May.', 'es']] },
          { key: 'place', verb: 'estar', word: 'Location', rule: 'Where something or someone is uses estar.', s: [
            ['Santa Ana está cerca de Costa Mesa.', 'Santa Ana is close to Costa Mesa.', 'está'], ['¿Dónde está Santa Ana?', 'Where is Santa Ana?', 'está'],
            ['El libro está sobre la mesa.', 'The book is on the table.', 'está'], ['Yo estoy aquí.', 'I am here.', 'estoy'],
            ['Los estudiantes están allí.', 'The students are there.', 'están'], ['Nosotros estamos en California.', 'We are in California.', 'estamos'],
            ['Tú estás lejos de la puerta.', 'You are far from the door.', 'estás']] },
          { key: 'feel', verb: 'estar', word: 'How you are doing', rule: 'Saying how you are (bien, mal, regular) uses estar.', s: [
            ['Estoy muy bien.', "I'm very well.", 'Estoy'], ['¿Cómo estás?', 'How are you?', 'estás'], ['¿Cómo está usted?', 'How are you?', 'está'],
            ['Estoy mal.', "I'm not doing well.", 'Estoy'], ['Estoy regular.', "I'm OK.", 'Estoy']] }
        ],
        guide: [
          { p: 'Both verbs mean "to be". From this chapter\'s sheet:' },
          { table: { head: ['Use ser for', 'Use estar for'], rows: [
            ['physical attributes: Él es alto.', 'location with a preposition: Está cerca de…'],
            ['personality: Ella es simpática.', 'where something is: ¿Dónde está…?'],
            ['origin: Soy de Santa Ana.', 'how you are: Estoy bien.'],
            ['days and dates: Hoy es lunes.', '']] } },
          { tip: '¿De dónde eres? asks where you are from (ser). ¿Dónde está…? asks where something is (estar).' }
        ]
      }
    ],
    readings: [
      {
        id: 'clase', title: 'The professor and the student',
        lines: [
          ['', 'Hoy es lunes. Es el 3 de marzo.'],
          ['', 'La profesora Ruiz es de México. Es mexicana. Es alta y morena. Es muy inteligente y simpática. No es antipática.'],
          ['', 'El estudiante Marcos es de Colombia. Es colombiano. Es joven, bajo y rubio. Es cómico y sociable. Es perezoso.'],
          ['', 'Hoy Marcos está cerca de la puerta. La profesora está enfrente de la pizarra.']
        ],
        questions: [
          { q: 'What is the date?', options: ['Monday, March 3', 'Tuesday, March 3', 'Monday, May 3', 'Monday, March 13'] },
          { q: 'What does the professor look like?', options: ['Tall and dark-haired', 'Short and blonde', 'Tall and blonde', 'Young and red-haired'] },
          { q: 'Which word describes the professor?', options: ['simpática', 'antipática', 'perezosa', 'baja'], why: 'The text says "No es antipática."' },
          { q: 'What is Marcos like?', options: ['Funny, social and lazy', 'Serious and hard-working', 'Shy and patient', 'Unfriendly and selfish'] },
          { q: 'Where is Marcos today?', options: ['Close to the door', 'In front of the whiteboard', 'Far from the door', 'Next to the window'] },
          { q: 'Where is Marcos from?', options: ['Colombia', 'Mexico', 'Cuba', 'Costa Rica'] }
        ]
      },
      {
        id: 'cumple', title: 'When is your birthday?',
        lines: [
          ['Luis', '¿De dónde eres, Ana?'],
          ['Ana', 'Soy de Costa Rica. Soy costarricense. ¿Y tú?'],
          ['Luis', 'Soy de Estados Unidos. Soy estadounidense.'],
          ['Ana', '¿Cuándo es tu cumpleaños?'],
          ['Luis', 'Es el 22 de marzo. ¿Y tu cumpleaños?'],
          ['Ana', 'Es en tres días. Es el jueves.'],
          ['Luis', '¿Qué día es hoy?'],
          ['Ana', 'Hoy es lunes.']
        ],
        questions: [
          { q: 'Where is Ana from?', options: ['Costa Rica', 'The United States', 'Cuba', 'Puerto Rico'] },
          { q: "What is Luis's nationality?", options: ['estadounidense', 'costarricense', 'cubano', 'mexicano'] },
          { q: "When is Luis's birthday?", options: ['March 22', 'May 22', 'March 2', 'In three days'] },
          { q: "When is Ana's birthday?", options: ['In three days, on Thursday', 'Today', 'On Monday', 'March 22'] },
          { q: 'What day is it today?', options: ['Monday', 'Thursday', 'Tuesday', 'Sunday'] }
        ]
      }
    ],
    writing: [
      {
        id: 'personas', title: 'Describe two people',
        task: 'Describe two people, one male and one female. Say where each one is from and give each at least two traits.',
        min: 14,
        checks: [
          { label: 'The verb ser (es, soy, son…)', re: '\\b(es|soy|eres|somos|son)\\b' },
          { label: 'Where someone is from (es de… or a nationality)', re: '\\b(es|soy|son|somos) de\\b', orUses: ['nacion1', 'nacion2'] },
          { label: 'At least 4 adjectives from the chapter', uses: ['fisico', 'person1', 'person2'], n: 4 },
          { label: 'A feminine -a ending', re: '\\b\\w+a\\b' }
        ],
        model: 'Carlos es de Cuba. Es alto y cómico. María es de Colombia. Es baja, inteligente y muy simpática.'
      },
      {
        id: 'fecha', title: 'Dates and birthdays',
        task: "Write today's day and date, then say when your birthday is.",
        min: 10,
        checks: [
          { label: 'Hoy es…', re: 'hoy es' },
          { label: 'A day of the week', uses: ['dias'], n: 1 },
          { label: 'A month', uses: ['meses'], n: 1 },
          { label: 'Your birthday (Mi cumpleaños es el…)', re: 'cumpleanos' }
        ],
        model: 'Hoy es lunes. Hoy es el 10 de noviembre. Mi cumpleaños es el 22 de marzo.'
      },
      {
        id: 'donde', title: 'Where things are',
        task: 'Write four sentences that say where things in the classroom are. Use está and a preposition each time.',
        min: 20,
        checks: [
          { label: 'The verb estar (está / están)', re: '\\besta(n)?\\b' },
          { label: 'At least 3 different prepositions', uses: ['preposiciones'], n: 3 },
          { label: 'At least 4 classroom words', uses: ['c1.salon1', 'c1.salon2'], n: 4 }
        ],
        model: 'El libro está sobre la mesa. La mochila está debajo de la silla. El reloj está en la pared. La profesora está enfrente de la pizarra.'
      }
    ]
  });
})(window.RP);
