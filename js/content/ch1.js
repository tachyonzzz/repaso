/* Capítulo 1 — transcribed from the course vocabulary sheet (page 1).
   Sentences, dialogs and readings are built only from words on the sheet, plus names. */
(function (RP) {
  'use strict';
  const range = RP.util.range;

  RP.content.chapter({
    id: 'c1', n: 1, hue: 'sun',
    title: 'Capítulo 1',
    name: 'Saludos y el salón de clase',
    blurb: 'Saludos y respuestas, presentaciones, despedidas, salón de clase, colores, números 0–100, mandatos, alfabeto',
    units: [
      {
        id: 'saludos', group: 'vocab', kind: 'phrase',
        title: 'Los saludos y las respuestas', en: 'Greetings and responses',
        items: [
          ['Hola', 'Hi | Hello'],
          ['Buenos días', 'Good morning'],
          ['Buenas tardes', 'Good afternoon'],
          ['Buenas noches', 'Good evening'],
          ['¿Cómo está (usted)?', 'How are you?', { h: 'formal' }],
          ['¿Cómo estás (tú)?', 'How are you?', { h: 'informal' }],
          ['¿Qué tal?', "How's it going?", { h: 'informal' }],
          ['Estoy (muy) bien.', "I'm (very) well"],
          ['Estoy bastante bien.', "I'm quite well"],
          ['Estoy más o menos.', "I'm OK"],
          ['Estoy regular.', "I'm OK"],
          ['Estoy mal.', "I'm sick | I'm not doing well"],
          ['Gracias, ¿y usted?', 'Thank you, and you?', { h: 'formal' }],
          ['Gracias, ¿y tú?', 'Thank you, and you?', { h: 'informal' }]
        ],
        sentences: [
          ['Hola, buenos días.', 'Hello, good morning.'],
          ['Buenas tardes, ¿cómo está usted?', 'Good afternoon, how are you?'],
          ['Estoy muy bien, gracias.', "I'm very well, thank you.", { c: 'muy', o: ['mal', 'más', 'menos'] }],
          ['Hola, ¿qué tal?', "Hi, how's it going?"],
          ['Estoy bastante bien, ¿y tú?', "I'm quite well, and you?", { c: 'bastante', o: ['buenas', 'regular', 'gracias'] }],
          ['Estoy mal, gracias.', "I'm not doing well, thank you.", { enAlt: ["I'm sick, thank you."] }]
        ],
        dialogs: [
          ['¿Cómo estás?', 'Estoy bien, gracias. ¿Y tú?', "I'm well, thanks. And you?", { g: 'how' }],
          ['Buenos días, ¿cómo está usted?', 'Estoy muy bien, gracias. ¿Y usted?', "I'm very well, thank you. And you?", { g: 'how' }],
          ['¿Qué tal?', 'Estoy más o menos.', "I'm OK.", { g: 'how' }]
        ]
      },
      {
        id: 'presentaciones', group: 'vocab', kind: 'phrase',
        title: 'Las presentaciones', en: 'Introductions',
        items: [
          ['señor', 'Mr.', { n: 'Abbreviation: Sr.' }],
          ['señora', 'Mrs.', { n: 'Abbreviation: Sra.' }],
          ['señorita', 'Miss', { n: 'Abbreviation: Srta.' }],
          ['¿Cómo se llama (usted)?', 'What is your name?', { h: 'formal' }],
          ['¿Cómo te llamas (tú)?', 'What is your name?', { h: 'informal' }],
          ['Me llamo…', 'My name is… | I call myself…'],
          ['Mi nombre es…', 'My name is…'],
          ['Le presento a…', 'May I present… | Let me introduce you to…', { h: 'formal' }],
          ['Te presento a…', 'May I present… | Let me introduce you to…', { h: 'informal' }],
          ['Este es…', 'This is…', { h: 'introducing a male' }],
          ['Esta es…', 'This is…', { h: 'introducing a female' }],
          ['Encantado/a', 'Delighted to meet you'],
          ['El gusto es mío.', 'The pleasure is mine'],
          ['Mucho gusto', 'Nice to meet you'],
          ['Igualmente', 'likewise | same'],
          ['¿De dónde es (usted)?', 'Where are you from?', { h: 'formal' }],
          ['¿De dónde eres (tú)?', 'Where are you from?', { h: 'informal' }],
          ['Soy de…', "I'm from…"]
        ],
        sentences: [
          ['Me llamo Ana.', 'My name is Ana.', { c: 'llamo', o: ['llama', 'llamas', 'nombre'] }],
          ['Mi nombre es Carlos.', 'My name is Carlos.', { c: 'nombre', o: ['llamo', 'gusto', 'señor'] }],
          ['Soy de California.', "I'm from California.", { c: 'de', o: ['es', 'a', 'mi'] }],
          ['Te presento a Diego.', 'Let me introduce you to Diego.', { enAlt: ['May I present Diego.'], c: 'Te', o: ['Me', 'Mi', 'Tú'] }],
          ['Este es Diego.', 'This is Diego.', { c: 'Este', o: ['Esta', 'Estoy', 'Es'], why: 'Este introduces a male, esta introduces a female.' }],
          ['Esta es María.', 'This is María.', { c: 'Esta', o: ['Este', 'Estoy', 'Es'], why: 'Este introduces a male, esta introduces a female.' }],
          ['Mucho gusto, señor García.', 'Nice to meet you, Mr. García.'],
          ['Buenos días, señora Ruiz.', 'Good morning, Mrs. Ruiz.'],
          ['Encantado, señorita López.', 'Delighted to meet you, Miss López.', { alt: ['Encantada, señorita López.'] }]
        ],
        dialogs: [
          ['¿Cómo te llamas?', 'Me llamo Ana.', 'My name is Ana.', { g: 'name' }],
          ['¿Cómo se llama usted?', 'Mi nombre es Carlos.', 'My name is Carlos.', { g: 'name' }],
          ['¿De dónde eres?', 'Soy de México.', "I'm from Mexico.", { g: 'from' }],
          ['¿De dónde es usted?', 'Soy de Colombia.', "I'm from Colombia.", { g: 'from' }],
          ['Mucho gusto.', 'Igualmente.', 'Likewise.', { g: 'meet' }],
          ['Encantado.', 'El gusto es mío.', 'The pleasure is mine.', { g: 'meet' }],
          ['Te presento a María.', 'Mucho gusto, María.', 'Nice to meet you, María.', { g: 'meet' }]
        ]
      },
      {
        id: 'despedidas', group: 'vocab', kind: 'phrase',
        title: 'Las despedidas', en: 'Farewells',
        items: [
          ['Adiós', 'Goodbye'],
          ['Chao', 'Bye'],
          ['Hasta luego', 'See you later'],
          ['Hasta mañana', 'See you tomorrow'],
          ['Hasta pronto', 'See you soon'],
          ['¡Nos vemos!', 'See you (later)']
        ],
        sentences: [
          ['Adiós, hasta mañana.', 'Goodbye, see you tomorrow.', { c: 'mañana', o: ['luego', 'pronto', 'gusto'] }],
          ['Chao, hasta luego.', 'Bye, see you later.', { c: 'luego', o: ['mañana', 'pronto', 'bien'] }],
          ['Hasta pronto, Ana.', 'See you soon, Ana.', { c: 'pronto', o: ['luego', 'mañana', 'mal'] }],
          ['Adiós, señora López.', 'Goodbye, Mrs. López.']
        ],
        dialogs: [
          ['Adiós, hasta mañana.', 'Hasta mañana.', 'See you tomorrow.', { g: 'bye' }],
          ['Hasta luego.', '¡Nos vemos!', 'See you!', { g: 'bye' }],
          ['Chao.', 'Adiós, hasta pronto.', 'Goodbye, see you soon.', { g: 'bye' }]
        ]
      },
      {
        id: 'salon1', group: 'vocab', kind: 'n',
        title: 'El salón de clase I', en: 'Classroom, part 1',
        items: [
          ['la basura', 'trash'],
          ['el bolígrafo', 'pen'],
          ['la calculadora', 'calculator'],
          ['la carpeta', 'folder | binder'],
          ['la computadora', 'computer'],
          ['la computadora portátil', 'laptop'],
          ['el cuaderno', 'notebook'],
          ['el diccionario', 'dictionary'],
          ['el escritorio', 'desk'],
          ['el estudiante', 'student'],
          ['el lápiz', 'pencil'],
          ['el libro', 'book | textbook'],
          ['la luz', 'light'],
          ['el mapa', 'map'],
          ['el marcador', 'marker'],
          ['la mesa', 'table'],
          ['la mochila', 'backpack']
        ]
      },
      {
        id: 'salon2', group: 'vocab', kind: 'n',
        title: 'El salón de clase II', en: 'Classroom, part 2',
        items: [
          ['el papel', 'paper'],
          ['la pared', 'wall'],
          ['el piso', 'floor'],
          ['la pizarra', 'whiteboard'],
          ['el profesor', 'professor', { h: 'male' }],
          ['la profesora', 'professor', { h: 'female' }],
          ['el proyector', 'projector'],
          ['la puerta', 'door'],
          ['el pupitre', "student's desk"],
          ['el reloj', 'clock | watch'],
          ['la silla', 'chair'],
          ['el techo', 'ceiling'],
          ['el teléfono', 'telephone | phone'],
          ['el teléfono móvil', 'cell phone'],
          ['la tiza', 'chalk'],
          ['la ventana', 'window']
        ]
      },
      {
        id: 'colores', group: 'vocab', kind: 'color', nocat: true,
        title: 'Los colores', en: 'Colors',
        items: [
          ['amarillo', 'yellow', { sw: '#F5C400' }],
          ['anaranjado', 'orange', { sw: '#F28C1E' }],
          ['azul', 'blue', { sw: '#2F6FDE' }],
          ['blanco', 'white', { sw: '#FFFFFF' }],
          ['gris', 'gray', { sw: '#8E9196' }],
          ['marrón', 'brown', { sw: '#7A4E2D' }],
          ['morado', 'purple', { sw: '#7B3FB5' }],
          ['negro', 'black', { sw: '#1A1A1A' }],
          ['rojo', 'red', { sw: '#D93025' }],
          ['rosado', 'pink', { sw: '#F48FB1' }],
          ['verde', 'green', { sw: '#2E9E4F' }]
        ],
        sentences: [
          ['el libro rojo', 'the red book', { c: 'rojo', o: ['verde', 'negro', 'azul'] }],
          ['el lápiz amarillo', 'the yellow pencil', { c: 'amarillo', o: ['anaranjado', 'morado', 'gris'] }],
          ['el bolígrafo azul', 'the blue pen', { c: 'azul', o: ['rojo', 'blanco', 'rosado'] }],
          ['la mochila verde', 'the green backpack', { c: 'verde', o: ['gris', 'azul', 'marrón'] }],
          ['el cuaderno negro', 'the black notebook', { c: 'negro', o: ['blanco', 'rojo', 'morado'] }],
          ['la silla gris', 'the gray chair', { c: 'gris', o: ['verde', 'azul', 'marrón'] }],
          ['la puerta marrón', 'the brown door', { c: 'marrón', o: ['gris', 'verde', 'azul'] }],
          ['el marcador morado', 'the purple marker', { c: 'morado', o: ['rosado', 'amarillo', 'negro'] }],
          ['el papel blanco', 'the white paper', { c: 'blanco', o: ['negro', 'rojo', 'anaranjado'] }],
          ['el teléfono rosado', 'the pink telephone', { enAlt: ['the pink phone'], c: 'rosado', o: ['rojo', 'morado', 'amarillo'] }]
        ]
      },
      {
        id: 'numeros', group: 'vocab', gen: 'num', math: true,
        title: 'Los números 0–100', en: 'Numbers 0 to 100',
        sets: [
          { key: 'n0-10', label: '0 to 10', range: [0, 10] },
          { key: 'n11-15', label: '11 to 15', range: [11, 15] },
          { key: 'n16-19', label: '16 to 19', range: [16, 19] },
          { key: 'n20-29', label: '20 to 29', range: [20, 29] },
          { key: 'tens', label: '30, 40, 50 … 100', list: [30, 40, 50, 60, 70, 80, 90, 100] },
          { key: 'n31-99', label: '31 to 99', list: range(31, 99).filter(n => n % 10 !== 0) }
        ],
        guide: [
          { p: '0 to 15 each have their own word. 16 to 29 are written as one word: dieciséis, veintidós, veintitrés, veintiséis carry an accent.' },
          { p: 'From 31 on, tens and ones are joined with "y": treinta y uno, cuarenta y cuatro, noventa y nueve.' },
          { ex: [['veinticinco', '25'], ['treinta y tres', '33'], ['cien', '100']] }
        ]
      },
      {
        id: 'mandatos', group: 'vocab', kind: 'command', nocat: true,
        title: 'Los mandatos', en: 'Commands',
        items: [
          ['Abran', 'Open', { h: 'command' }],
          ['Caminen', 'Walk', { h: 'command' }],
          ['Cierren', 'Close', { h: 'command' }],
          ['Escriban', 'Write', { h: 'command' }],
          ['Escuchen', 'Listen', { h: 'command' }],
          ['Hablen', 'Talk', { h: 'command' }],
          ['Lean', 'Read', { h: 'command' }],
          ['Levanten la mano', 'Raise your hand', { h: 'command' }],
          ['Pónganse de pie', 'Stand up', { h: 'command' }],
          ['Saquen', 'Take out', { h: 'command' }],
          ['Siéntense', 'Sit down', { h: 'command' }]
        ],
        sentences: [
          ['Abran el libro.', 'Open the book.', { c: 'Abran', o: ['Cierren', 'Lean', 'Saquen'] }],
          ['Cierren la puerta.', 'Close the door.', { c: 'Cierren', o: ['Abran', 'Caminen', 'Hablen'] }],
          ['Saquen el cuaderno.', 'Take out the notebook.', { c: 'Saquen', o: ['Lean', 'Escuchen', 'Hablen'] }],
          ['Lean el libro.', 'Read the book.', { c: 'Lean', o: ['Hablen', 'Caminen', 'Escuchen'] }],
          ['Abran la ventana.', 'Open the window.', { c: 'Abran', o: ['Lean', 'Escriban', 'Hablen'] }],
          ['Cierren el libro.', 'Close the book.', { c: 'Cierren', o: ['Escuchen', 'Caminen', 'Hablen'] }],
          ['Saquen el lápiz y el papel.', 'Take out the pencil and the paper.'],
          ['Caminen a la puerta.', 'Walk to the door.', { c: 'Caminen', o: ['Lean', 'Escriban', 'Saquen'] }]
        ]
      },
      {
        id: 'alfabeto', group: 'vocab', gen: 'alpha',
        title: 'El alfabeto', en: 'The alphabet',
        letters: [
          ['A', 'a'], ['B', 'be'], ['C', 'ce'], ['D', 'de'], ['E', 'e'], ['F', 'efe'], ['G', 'ge'], ['H', 'hache'], ['I', 'i'],
          ['J', 'jota'], ['K', 'ka'], ['L', 'ele'], ['M', 'eme'], ['N', 'ene'], ['Ñ', 'eñe'], ['O', 'o'], ['P', 'pe'], ['Q', 'cu'],
          ['R', 'erre'], ['S', 'ese'], ['T', 'te'], ['U', 'u'], ['V', 've'], ['W', 'doble v'], ['X', 'equis'], ['Y', 'ye | i griega'], ['Z', 'zeta']
        ],
        words: ['mesa', 'silla', 'libro', 'luz', 'mapa', 'papel', 'piso', 'tiza', 'reloj', 'techo', 'puerta', 'pared', 'gris', 'rojo',
          'azul', 'verde', 'negro', 'hola', 'chao', 'gusto', 'bien', 'señor', 'mochila', 'ventana', 'cuaderno', 'pizarra', 'basura', 'blanco', 'morado', 'equis', 'jota', 'efe', 'doce', 'quince'],
        guide: [
          { p: 'Each letter has a name. You use the names to spell words aloud.' },
          { ex: [['hache', 'H'], ['jota', 'J'], ['eñe', 'Ñ'], ['doble v', 'W'], ['equis', 'X'], ['ye / i griega', 'Y'], ['zeta', 'Z']] }
        ]
      },
      {
        id: 'formal', group: 'grammar', gen: 'groups',
        title: 'Tú o usted', en: 'Formal and informal',
        q: 'Formal or informal?', find: 'Which one is {b}?', odd: 'Three of these are {b}. Which one is not?',
        buckets: [
          { key: 'formal', label: 'formal (usted)', items: [
            ['¿Cómo está usted?', 'How are you?'], ['Gracias, ¿y usted?', 'Thank you, and you?'], ['¿Cómo se llama usted?', 'What is your name?'],
            ['Le presento a…', 'Let me introduce you to…'], ['¿De dónde es usted?', 'Where are you from?']] },
          { key: 'informal', label: 'informal (tú)', items: [
            ['¿Cómo estás?', 'How are you?'], ['¿Qué tal?', "How's it going?"], ['Gracias, ¿y tú?', 'Thank you, and you?'],
            ['¿Cómo te llamas?', 'What is your name?'], ['Te presento a…', 'Let me introduce you to…'], ['¿De dónde eres?', 'Where are you from?']] }
        ],
        guide: [
          { p: 'Your sheet marks several phrases as formal or informal. The formal ones go with usted; the informal ones go with tú.' },
          { table: { head: ['Formal (usted)', 'Informal (tú)'], rows: [
            ['¿Cómo está (usted)?', '¿Cómo estás (tú)?'], ['Gracias, ¿y usted?', 'Gracias, ¿y tú?'], ['¿Cómo se llama (usted)?', '¿Cómo te llamas (tú)?'],
            ['Le presento a…', 'Te presento a…'], ['¿De dónde es (usted)?', '¿De dónde eres (tú)?']] } },
          { tip: 'Spot the difference in the verb: está / estás, se llama / te llamas, es / eres.' }
        ]
      },
      {
        id: 'genero', group: 'grammar', gen: 'groups', auto: 'gender', from: ['salon1', 'salon2'], silent: false,
        title: 'El y la', en: 'The article of each classroom noun',
        q: 'El or la?', find: 'Which noun takes "{b}"?', odd: 'Three of these take "{b}". Which one does not?',
        guide: [
          { p: 'Every noun on your classroom list comes with el or la. Learn the article together with the noun.' },
          { ex: [['el libro', 'the book'], ['la mesa', 'the table'], ['el mapa', 'the map'], ['la luz', 'the light'], ['el lápiz', 'the pencil'], ['la pared', 'the wall']] },
          { tip: 'Many el nouns end in -o and many la nouns end in -a, but the list has exceptions such as el mapa. When in doubt, check the sheet.' }
        ]
      }
    ],
    readings: [
      {
        id: 'profesora', title: 'Meeting the professor',
        lines: [
          ['Profesora', 'Buenos días. Me llamo Elena Ruiz. Soy la profesora. ¿Cómo se llama usted?'],
          ['Marcos', 'Buenos días, profesora. Me llamo Marcos.'],
          ['Profesora', 'Mucho gusto, Marcos. ¿De dónde es usted?'],
          ['Marcos', 'Soy de Colombia. ¿Y usted?'],
          ['Profesora', 'Soy de México.'],
          ['Marcos', 'Encantado, profesora Ruiz.'],
          ['Profesora', 'Igualmente. Hasta mañana, Marcos.'],
          ['Marcos', 'Hasta mañana.']
        ],
        questions: [
          { q: "What is the professor's name?", options: ['Elena Ruiz', 'Marcos Ruiz', 'Elena López', 'María García'] },
          { q: 'Where is Marcos from?', options: ['Colombia', 'Mexico', 'California', 'Peru'] },
          { q: 'Where is the professor from?', options: ['Mexico', 'Colombia', 'Cuba', 'Chile'] },
          { q: 'Is this conversation formal or informal?', options: ['Formal: they use usted', 'Informal: they use tú', 'Informal: they say chao', 'You cannot tell'], why: '¿Cómo se llama usted? and ¿De dónde es usted? are the formal forms.' },
          { q: 'When will they see each other again?', options: ['Tomorrow', 'Later today', 'Soon, no day given', 'Never'], why: 'Hasta mañana means "see you tomorrow".' }
        ]
      },
      {
        id: 'companeros', title: 'Two classmates',
        lines: [
          ['Daniel', 'Hola. ¿Qué tal?'],
          ['Sofía', 'Estoy bastante bien, gracias. ¿Y tú?'],
          ['Daniel', 'Estoy más o menos. ¿Cómo te llamas?'],
          ['Sofía', 'Me llamo Sofía. ¿Y tú?'],
          ['Daniel', 'Mi nombre es Daniel. Te presento a Luis.'],
          ['Sofía', 'Mucho gusto, Luis.'],
          ['Luis', 'Igualmente, Sofía. ¿De dónde eres?'],
          ['Sofía', 'Soy de Perú.'],
          ['Daniel', '¡Nos vemos!'],
          ['Sofía', 'Chao, hasta luego.']
        ],
        questions: [
          { q: 'How is Sofía doing?', options: ['Quite well', 'OK, so-so', 'Not well', 'Very well'] },
          { q: 'How is Daniel doing?', options: ['OK, so-so', 'Quite well', 'Sick', 'Very well'], why: 'Estoy más o menos means "I\'m OK".' },
          { q: 'Who does Daniel introduce?', options: ['Luis', 'Sofía', 'A professor', 'Nobody'] },
          { q: 'Where is Sofía from?', options: ['Peru', 'Mexico', 'Colombia', 'California'] },
          { q: 'Is this conversation formal or informal?', options: ['Informal: they use tú', 'Formal: they use usted', 'Formal: they say señor', 'You cannot tell'] }
        ]
      }
    ],
    writing: [
      {
        id: 'intro', title: 'Introduce yourself',
        task: 'You meet a new classmate. Greet them, say your name, say where you are from, and say goodbye.',
        min: 10,
        checks: [
          { label: 'A greeting', re: '\\b(hola|buenos dias|buenas tardes|buenas noches)\\b' },
          { label: 'Your name (Me llamo… / Mi nombre es…)', re: '(me llamo|mi nombre es)' },
          { label: 'Where you are from (Soy de…)', re: 'soy de' },
          { label: 'A farewell', re: '\\b(adios|chao|hasta luego|hasta manana|hasta pronto|nos vemos)\\b' }
        ],
        model: 'Hola, buenos días. Me llamo Ana. Soy de California. Mucho gusto. ¡Hasta luego!'
      },
      {
        id: 'formal', title: 'A formal conversation',
        task: 'Write a short conversation between a student and a professor who are meeting for the first time. Keep it formal: use usted.',
        min: 16,
        checks: [
          { label: 'A formal question with usted', re: '\\busted\\b' },
          { label: 'Asking or giving a name', re: '(se llama|me llamo|mi nombre es)' },
          { label: 'A polite reply (mucho gusto, encantado/a, igualmente)', re: '(mucho gusto|encantad[oa]|igualmente|el gusto es mio)' },
          { label: 'No informal tú forms', not: '(como estas|te llamas|de donde eres|y tu\\b)' }
        ],
        model: '— Buenas tardes. ¿Cómo se llama usted?\n— Me llamo Carlos. ¿Y usted?\n— Mi nombre es Elena Ruiz. Mucho gusto.\n— Igualmente, profesora. ¿Cómo está usted?\n— Estoy muy bien, gracias.'
      },
      {
        id: 'salon', title: 'What is in the classroom',
        task: 'Name five things from the classroom list and give each one a color. Example: el libro rojo.',
        min: 12,
        checks: [
          { label: 'At least 5 classroom words', uses: ['salon1', 'salon2'], n: 5 },
          { label: 'At least 3 colors', uses: ['colores'], n: 3 },
          { label: 'Articles (el / la)', re: '\\b(el|la)\\b' }
        ],
        model: 'el libro rojo, la mochila azul, el lápiz amarillo, la silla gris, el cuaderno verde'
      }
    ]
  });
})(window.RP);
