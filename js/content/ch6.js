/* Capítulo 6 — transcribed from the course vocabulary sheet (pages 9-10). */
(function (RP) {
  'use strict';

  const PEOPLE = [
    { es: 'Él', en: 'He', g: 'm' }, { es: 'Ella', en: 'She', g: 'f' },
    { es: 'Mi padre', en: 'My father', g: 'm' }, { es: 'Mi madre', en: 'My mother', g: 'f' },
    { es: 'Mi hermano', en: 'My brother', g: 'm' }, { es: 'Mi hermana', en: 'My sister', g: 'f' },
    { es: 'Carlos', en: 'Carlos', g: 'm' }, { es: 'María', en: 'María', g: 'f' }
  ];

  RP.content.chapter({
    id: 'c6', n: 6, hue: 'rose',
    title: 'Capítulo 6',
    name: 'La comida y las celebraciones',
    blurb: 'Comida, bebidas, utensilios, verbos, adjetivos de emoción y condición, celebraciones y días feriados, pronombres de objeto directo, ser vs. estar',
    units: [
      {
        id: 'comidas', group: 'vocab', kind: 'n',
        title: 'Las comidas y las bebidas', en: 'Meals and drinks',
        groups: [
          { label: 'Las comidas', en: 'Meals', items: [
            ['el desayuno', 'breakfast'], ['el almuerzo', 'lunch'], ['la merienda', 'snack'], ['la cena', 'dinner | supper']] },
          { label: 'Las bebidas', en: 'Drinks', items: [
            ['el agua', 'water'], ['la cerveza', 'beer'], ['el jugo', 'juice'], ['el zumo', 'juice'], ['la leche', 'milk'],
            ['el refresco', 'soda | pop'], ['el vino tinto', 'red wine'], ['el vino blanco', 'white wine']] }
        ],
        sentences: [
          ['El desayuno es a las ocho.', 'Breakfast is at eight.', { c: 'desayuno', o: ['almuerzo', 'refresco', 'jugo'] }],
          ['La cena es a las siete.', 'Dinner is at seven.', { enAlt: ['Supper is at seven.'], c: 'cena', o: ['merienda', 'leche', 'cerveza'] }],
          ['Bebo agua todos los días.', 'I drink water every day.', { c: 'agua', o: ['leche', 'cerveza', 'cena'] }],
          ['Me gusta el jugo de naranja.', 'I like orange juice.', { c: 'jugo', o: ['vino', 'refresco', 'desayuno'] }],
          ['No bebo cerveza.', "I don't drink beer.", { c: 'cerveza', o: ['leche', 'merienda', 'cena'] }],
          ['Mi hermano bebe leche.', 'My brother drinks milk.', { c: 'leche', o: ['cena', 'cerveza', 'merienda'] }],
          ['Quiero un refresco.', 'I want a soda.', { enAlt: ['I want a pop.'], c: 'refresco', o: ['desayuno', 'almuerzo', 'jugo'] }],
          ['Mis padres beben vino tinto.', 'My parents drink red wine.', { c: 'tinto', o: ['blanco', 'rojo', 'negro'], why: 'Red wine is vino tinto, not vino rojo.' }],
          ['Como una merienda a las cuatro.', 'I eat a snack at four.', { c: 'merienda', o: ['cena', 'leche', 'cerveza'] }]
        ]
      },
      {
        id: 'proteinas', group: 'vocab', kind: 'n',
        title: 'Las proteínas, las grasas y los productos lácteos', en: 'Proteins, fat and milk products',
        items: [
          ['el camarón', 'shrimp'], ['la carne', 'meat'], ['la crema', 'cream'], ['el huevo', 'egg'], ['la mantequilla', 'butter'],
          ['el pavo', 'turkey'], ['el pescado', 'fish', { h: 'food' }], ['el pollo', 'chicken'], ['el queso', 'cheese'], ['el yogur', 'yogurt']
        ],
        sentences: [
          ['Como pollo con arroz.', 'I eat chicken with rice.', { c: 'pollo', o: ['pavo', 'queso', 'huevo'] }],
          ['Me gusta el queso.', 'I like cheese.', { c: 'queso', o: ['pavo', 'huevo', 'pollo'] }],
          ['No como carne.', "I don't eat meat.", { c: 'carne', o: ['crema', 'mantequilla', 'leche'] }],
          ['Quiero un huevo.', 'I want an egg.', { c: 'huevo', o: ['queso', 'pavo', 'yogur'] }],
          ['Mi abuela cocina pescado.', 'My grandmother cooks fish.', { c: 'pescado', o: ['pavo', 'camarón', 'pollo'] }],
          ['El pavo es para la cena.', 'The turkey is for dinner.', { c: 'pavo', o: ['pollo', 'queso', 'huevo'] }],
          ['Me encanta el yogur.', 'I love yogurt.', { c: 'yogur', o: ['queso', 'huevo', 'pavo'] }],
          ['Como pan con mantequilla.', 'I eat bread with butter.', { c: 'mantequilla', o: ['crema', 'carne', 'leche'] }]
        ]
      },
      {
        id: 'verduras', group: 'vocab', kind: 'n',
        title: 'Las verduras y los carbohidratos', en: 'Vegetables and carbohydrates',
        groups: [
          { label: 'Las verduras', en: 'Vegetables', items: [
            ['el brócoli', 'broccoli'], ['la cebolla', 'onion'], ['la ensalada', 'salad'], ['la lechuga', 'lettuce'],
            ['el maíz', 'corn | maize'], ['el pepino', 'cucumber'], ['el tomate', 'tomato'], ['la zanahoria', 'carrot']] },
          { label: 'Los carbohidratos', en: 'Carbohydrates', items: [
            ['el arroz', 'rice'], ['el azúcar', 'sugar'], ['el cereal', 'cereal'], ['los frijoles', 'beans'], ['el pan', 'bread'],
            ['las papas', 'potatoes'], ['las patatas', 'potatoes']] }
        ],
        sentences: [
          ['La ensalada tiene lechuga y tomate.', 'The salad has lettuce and tomato.'],
          ['No me gusta la cebolla.', "I don't like onion.", { enAlt: ["I don't like onions."], c: 'cebolla', o: ['lechuga', 'zanahoria', 'ensalada'] }],
          ['Como arroz y frijoles.', 'I eat rice and beans.', { c: 'frijoles', o: ['papas', 'patatas', 'pepinos'] }],
          ['Quiero pan.', 'I want bread.', { c: 'pan', o: ['arroz', 'maíz', 'cereal'] }],
          ['Me gustan las papas.', 'I like potatoes.', { c: 'gustan', o: ['gusta', 'gusto', 'gustas'], why: 'Las papas is plural, so the verb is gustan.' }],
          ['El conejo come una zanahoria.', 'The rabbit eats a carrot.', { c: 'zanahoria', o: ['cebolla', 'lechuga', 'ensalada'] }],
          ['Como cereal con leche.', 'I eat cereal with milk.', { c: 'cereal', o: ['arroz', 'azúcar', 'brócoli'] }],
          ['Me encanta el maíz.', 'I love corn.', { c: 'maíz', o: ['pan', 'arroz', 'pepino'] }],
          ['No quiero azúcar.', "I don't want sugar.", { c: 'azúcar', o: ['arroz', 'cereal', 'pan'] }]
        ]
      },
      {
        id: 'frutas', group: 'vocab', kind: 'n',
        title: 'Las frutas y los condimentos', en: 'Fruits and condiments',
        groups: [
          { label: 'Las frutas', en: 'Fruits', items: [
            ['el durazno', 'peach'], ['la fresa', 'strawberry'], ['la manzana', 'apple'], ['el melón', 'cantaloupe | melon'], ['la naranja', 'orange'],
            ['la piña', 'pineapple'], ['la banana', 'banana'], ['la sandía', 'watermelon'], ['las uvas', 'grapes']] },
          { label: 'Los condimentos', en: 'Condiments', items: [
            ['la mayonesa', 'mayonnaise'], ['la mostaza', 'mustard'], ['el pepinillo', 'pickle'], ['la pimienta', 'pepper | black pepper'],
            ['la sal', 'salt'], ['la salsa de tomate', 'ketchup'], ['la salsa picante', 'hot sauce | spicy sauce']] }
        ],
        sentences: [
          ['Me gustan las uvas.', 'I like grapes.', { c: 'uvas', o: ['fresas', 'manzanas', 'piñas'] }],
          ['La manzana es roja.', 'The apple is red.', { c: 'manzana', o: ['naranja', 'banana', 'piña'] }],
          ['La banana es amarilla.', 'The banana is yellow.', { c: 'banana', o: ['fresa', 'manzana', 'sandía'] }],
          ['Quiero una naranja.', 'I want an orange.', { c: 'naranja', o: ['manzana', 'sandía', 'fresa'] }],
          ['Me encanta la sandía.', 'I love watermelon.', { c: 'sandía', o: ['piña', 'fresa', 'sal'] }],
          ['Necesito sal y pimienta.', 'I need salt and pepper.', { c: 'pimienta', o: ['mostaza', 'mayonesa', 'piña'] }],
          ['No me gusta la mostaza.', "I don't like mustard.", { c: 'mostaza', o: ['mayonesa', 'pimienta', 'manzana'] }],
          ['Prefiero la salsa picante.', 'I prefer hot sauce.', { enAlt: ['I prefer spicy sauce.'], c: 'picante', o: ['tomate', 'dental', 'tinto'] }],
          ['Como papas con salsa de tomate.', 'I eat potatoes with ketchup.'],
          ['La fresa es roja.', 'The strawberry is red.', { c: 'fresa', o: ['piña', 'banana', 'naranja'] }]
        ]
      },
      {
        id: 'postres', group: 'vocab', kind: 'n',
        title: 'Los postres y los utensilios', en: 'Desserts and utensils',
        groups: [
          { label: 'Los postres', en: 'Desserts', items: [
            ['el flan', 'flan | custard'], ['el helado', 'ice cream'], ['las galletas', 'cookies'], ['el pastel', 'cake | pie']] },
          { label: 'Los utensilios', en: 'Utensils', items: [
            ['la copa', 'wine glass'], ['la cuchara', 'spoon'], ['el cuchillo', 'knife'], ['la olla', 'pot'], ['el plato', 'plate'],
            ['la servilleta', 'napkin'], ['la taza', 'coffee cup | tea cup | cup', { ea: ['coffee or tea cup'] }], ['el tenedor', 'fork'], ['el vaso', 'water glass | glass']] }
        ],
        sentences: [
          ['De postre quiero helado.', 'For dessert I want ice cream.', { c: 'helado', o: ['flan', 'pastel', 'plato'] }],
          ['Me encantan las galletas.', 'I love cookies.', { c: 'encantan', o: ['encanta', 'encanto', 'encantas'], why: 'Las galletas is plural, so the verb is encantan.' }],
          ['Como con tenedor y cuchillo.', 'I eat with a fork and knife.', { enAlt: ['I eat with a fork and a knife.', 'I eat with fork and knife.'], c: 'tenedor', o: ['vaso', 'plato', 'helado'] }],
          ['Necesito una cuchara.', 'I need a spoon.', { c: 'cuchara', o: ['copa', 'olla', 'taza'] }],
          ['El vaso está sobre la mesa.', 'The glass is on the table.', { enAlt: ['The water glass is on the table.'], c: 'vaso', o: ['plato', 'tenedor', 'cuchillo'] }],
          ['La taza está sucia.', 'The cup is dirty.', { c: 'taza', o: ['copa', 'olla', 'cuchara'] }],
          ['El plato está limpio.', 'The plate is clean.', { c: 'plato', o: ['vaso', 'tenedor', 'cuchillo'] }],
          ['Pongo la servilleta al lado del plato.', 'I put the napkin next to the plate.', { enAlt: ['I put the napkin beside the plate.'], c: 'servilleta', o: ['cuchara', 'copa', 'olla'] }],
          ['Mi madre cocina en la olla.', 'My mother cooks in the pot.', { c: 'olla', o: ['copa', 'taza', 'cuchara'] }],
          ['Quiero pastel y flan.', 'I want cake and flan.']
        ]
      },
      {
        id: 'verbos', group: 'vocab', kind: 'v', nocat: true,
        title: 'Los verbos', en: 'Verbs for celebrations',
        items: [
          ['besar', 'to kiss'], ['brindar', 'to make a toast | to toast'], ['casarse con', 'to marry | to get married to'],
          ['cumplir años', 'to have a birthday'], ['celebrar', 'to celebrate'], ['decorar', 'to decorate'],
          ['disfrazarse', 'to wear a disguise | to wear a costume'], ['divertirse', 'to have fun'], ['escoger', 'to choose'],
          ['recordar', 'to remember'], ['respetar', 'to respect']
        ],
        sentences: [
          ['Celebramos mi cumpleaños.', 'We celebrate my birthday.', { c: 'Celebramos', o: ['Decoramos', 'Brindamos', 'Respetamos'] }],
          ['Brindamos con champán.', 'We make a toast with champagne.', { enAlt: ['We toast with champagne.'], c: 'Brindamos', o: ['Besamos', 'Decoramos', 'Celebramos'] }],
          ['Mi madre decora la casa.', 'My mother decorates the house.', { c: 'decora', o: ['celebra', 'respeta', 'besa'] }],
          ['Mi hermana se casa con su novio.', 'My sister marries her boyfriend.', { enAlt: ['My sister is marrying her boyfriend.', 'My sister gets married to her boyfriend.'], c: 'casa', o: ['besa', 'celebra', 'decora'] }],
          ['Mañana cumplo veinte años.', 'Tomorrow I turn twenty.', { enAlt: ['Tomorrow I turn twenty years old.', 'Tomorrow I turn 20.'], c: 'cumplo', o: ['celebro', 'recuerdo', 'respeto'] }],
          ['Me divierto con mi familia.', 'I have fun with my family.', { c: 'divierto', o: ['diverto', 'divierte', 'divertimos'] }],
          ['Respeto a mis abuelos.', 'I respect my grandparents.', { c: 'Respeto', o: ['Recuerdo', 'Celebro', 'Decoro'] }],
          ['Recuerdo la fecha.', 'I remember the date.', { c: 'Recuerdo', o: ['Recordo', 'Recuerda', 'Recordamos'] }],
          ['Me disfrazo el Día de las Brujas.', 'I wear a costume on Halloween.', { enAlt: ['I wear a disguise on Halloween.'] }],
          ['Ella escoge un regalo.', 'She chooses a gift.', { enAlt: ['She chooses a present.'], c: 'escoge', o: ['escojo', 'escoges', 'escogen'] }]
        ]
      },
      {
        id: 'emocion1', group: 'vocab', kind: 'adj',
        title: 'Adjetivos de emoción I', en: 'Adjectives of emotion (estar + adjective), part 1',
        items: [
          ['aburrido/a', 'bored', { n: 'With estar it means bored. In Chapter 2, with ser, it meant boring.' }], ['alegre', 'happy'], ['asustado/a', 'frightened'],
          ['avergonzado/a', 'embarrassed'], ['borracho/a', 'drunk'], ['cansado/a', 'tired'], ['confundido/a', 'confused'], ['contento/a', 'happy'],
          ['deprimido/a', 'depressed'], ['emocionado/a', 'excited'], ['enamorado/a', 'in love']
        ],
        sentences: [
          ['Estoy cansado.', "I'm tired.", { alt: ['Estoy cansada.'], c: 'cansado', o: ['contento', 'confundido', 'asustado'] }],
          ['Ella está contenta.', 'She is happy.', { c: 'contenta', o: ['contento', 'cansada', 'asustada'] }],
          ['Estoy aburrido en la clase.', "I'm bored in class.", { alt: ['Estoy aburrida en la clase.'], enAlt: ["I'm bored in the class."], c: 'Estoy', o: ['Soy', 'Es', 'Está'], why: 'Estar aburrido = to be bored. Ser aburrido = to be boring.' }],
          ['Carlos está enamorado.', 'Carlos is in love.', { c: 'enamorado', o: ['enamorada', 'emocionado', 'avergonzado'] }],
          ['El perro está asustado.', 'The dog is frightened.', { c: 'asustado', o: ['asustada', 'cansado', 'borracho'] }],
          ['Luis está confundido.', 'Luis is confused.', { c: 'confundido', o: ['confundida', 'deprimido', 'contento'] }],
          ['Mi hermana está emocionada.', 'My sister is excited.', { c: 'emocionada', o: ['emocionado', 'enamorada', 'cansada'] }],
          ['Mi abuelo está alegre.', 'My grandfather is happy.', { c: 'alegre', o: ['triste', 'alegra', 'cansado'] }]
        ]
      },
      {
        id: 'emocion2', group: 'vocab', kind: 'adj',
        title: 'Adjetivos de emoción II', en: 'Adjectives of emotion (estar + adjective), part 2',
        items: [
          ['enojado/a', 'angry'], ['estresado/a', 'stressed'], ['feliz', 'happy'], ['frustrado/a', 'frustrated'], ['nervioso/a', 'nervous'],
          ['ocupado/a', 'busy'], ['orgulloso/a', 'proud'], ['preocupado/a', 'worried'], ['sorprendido/a', 'surprised'], ['tranquilo/a', 'calm'], ['triste', 'sad']
        ],
        sentences: [
          ['Mi madre está preocupada.', 'My mother is worried.', { c: 'preocupada', o: ['preocupado', 'ocupada', 'sorprendida'] }],
          ['Él está nervioso.', 'He is nervous.', { c: 'nervioso', o: ['nerviosa', 'orgulloso', 'tranquilo'] }],
          ['Estoy feliz.', "I'm happy.", { c: 'feliz', o: ['triste', 'felizo', 'ocupado'] }],
          ['Mi hermano está enojado.', 'My brother is angry.', { c: 'enojado', o: ['enojada', 'estresado', 'ocupado'] }],
          ['La profesora está ocupada.', 'The professor is busy.', { c: 'ocupada', o: ['ocupado', 'preocupada', 'orgullosa'] }],
          ['Mi abuela está orgullosa.', 'My grandmother is proud.', { c: 'orgullosa', o: ['orgulloso', 'nerviosa', 'ocupada'] }],
          ['María está triste.', 'María is sad.', { c: 'triste', o: ['feliz', 'trista', 'tranquila'] }],
          ['Estoy estresado.', "I'm stressed.", { alt: ['Estoy estresada.'], c: 'estresado', o: ['enojado', 'frustrado', 'sorprendido'] }],
          ['Mi padre está tranquilo.', 'My father is calm.', { c: 'tranquilo', o: ['tranquila', 'nervioso', 'frustrado'] }],
          ['Ana está sorprendida.', 'Ana is surprised.', { c: 'sorprendida', o: ['sorprendido', 'preocupada', 'frustrada'] }]
        ]
      },
      {
        id: 'condicion', group: 'vocab', kind: 'adj',
        title: 'Los adjetivos de condición', en: 'Adjectives of condition (estar + adjective)',
        items: [
          ['abierto/a', 'open'], ['cerrado/a', 'closed'], ['cómodo/a', 'comfortable'], ['desordenado/a', 'messy | disorderly'], ['despierto/a', 'awake'],
          ['dormido/a', 'sleepy | asleep'], ['en forma', 'in shape', { k: 'phrase' }], ['enfermo/a', 'sick'], ['equivocado/a', 'wrong'], ['interesado/a', 'interested'],
          ['limpio/a', 'clean'], ['listo/a', 'ready'], ['muerto/a', 'dead'], ['sucio/a', 'dirty'], ['vivo/a', 'alive']
        ],
        sentences: [
          ['La puerta está cerrada.', 'The door is closed.', { c: 'cerrada', o: ['cerrado', 'abierta', 'limpia'] }],
          ['La ventana está abierta.', 'The window is open.', { c: 'abierta', o: ['abierto', 'cerrada', 'sucia'] }],
          ['Estoy enfermo.', "I'm sick.", { alt: ['Estoy enferma.'], c: 'enfermo', o: ['listo', 'vivo', 'cómodo'] }],
          ['El plato está sucio.', 'The plate is dirty.', { c: 'sucio', o: ['sucia', 'limpio', 'listo'] }],
          ['La mesa está limpia.', 'The table is clean.', { c: 'limpia', o: ['limpio', 'sucia', 'lista'] }],
          ['Estoy listo.', "I'm ready.", { alt: ['Estoy lista.'], c: 'listo', o: ['limpio', 'vivo', 'muerto'] }],
          ['Estás equivocado.', 'You are wrong.', { alt: ['Estás equivocada.'], c: 'equivocado', o: ['interesado', 'desordenado', 'despierto'] }],
          ['La casa está desordenada.', 'The house is messy.', { c: 'desordenada', o: ['desordenado', 'interesada', 'equivocada'] }],
          ['Mi abuelo está en forma.', 'My grandfather is in shape.'],
          ['El pez está vivo.', 'The fish is alive.', { c: 'vivo', o: ['viva', 'muerto', 'listo'] }],
          ['Estoy despierto.', "I'm awake.", { alt: ['Estoy despierta.'], c: 'despierto', o: ['dormido', 'cómodo', 'enfermo'] }]
        ]
      },
      {
        id: 'celebraciones1', group: 'vocab', kind: 'n', nocat: true,
        title: 'Las celebraciones y los días feriados I', en: 'Celebrations and holidays, part 1',
        items: [
          ['el aniversario', 'anniversary'], ['el Año Nuevo', "New Year's Day | New Year"], ['el bautizo', 'baptism'], ['la boda', 'wedding'],
          ['el carnaval', 'Carnival'], ['el cumpleaños', 'birthday'], ['el Día de Acción de Gracias', 'Thanksgiving'],
          ['el Día de las Brujas', 'Halloween'], ['el Día de los Enamorados', "Valentine's Day"], ['el Día de la Independencia', 'Independence Day'],
          ['el Día de la Madre', "Mother's Day"], ['el Día de los Muertos', "Day of the Dead | All Souls' Day"], ['el Día del Padre', "Father's Day"]
        ],
        sentences: [
          ['Mi cumpleaños es en mayo.', 'My birthday is in May.', { c: 'cumpleaños', o: ['aniversario', 'bautizo', 'carnaval'] }],
          ['El Día de la Independencia es el 4 de julio.', 'Independence Day is the 4th of July.', { enAlt: ['Independence Day is July 4.', 'Independence Day is July 4th.'] }],
          ['La boda es el sábado.', 'The wedding is on Saturday.', { c: 'boda', o: ['madre', 'bruja', 'fecha'] }],
          ['El Año Nuevo es en enero.', "New Year's Day is in January.", { c: 'Nuevo', o: ['Viejo', 'Bueno', 'Santo'] }],
          ['Me encanta el Día de las Brujas.', 'I love Halloween.', { c: 'Brujas', o: ['Muertos', 'Gracias', 'Madres'] }],
          ['El Día de los Enamorados es en febrero.', "Valentine's Day is in February."],
          ['El Día de Acción de Gracias es en noviembre.', 'Thanksgiving is in November.'],
          ['Celebramos el Día de la Madre en mayo.', "We celebrate Mother's Day in May.", { c: 'Madre', o: ['Padre', 'Independencia', 'Navidad'] }],
          ['El Día de los Muertos es en noviembre.', 'The Day of the Dead is in November.', { enAlt: ['Day of the Dead is in November.'] }]
        ]
      },
      {
        id: 'celebraciones2', group: 'vocab', kind: 'n', nocat: true,
        title: 'Las celebraciones y los días feriados II', en: 'Celebrations and holidays, part 2',
        items: [
          ['el Día de los Reyes Magos', 'Epiphany | Visit of the Three Magi', { ea: ['Three Kings Day'] }], ['el Día de tu Santo', "your saint's day"],
          ['la graduación', 'graduation'], ['el Jánuca', 'Hanukkah'], ['la Navidad', 'Christmas'], ['la Nochebuena', 'Christmas Eve'],
          ['la Nochevieja', "New Year's Eve"], ['la Pascua', 'Easter'], ['la Pascua Judía', 'Jewish Passover | Passover'],
          ['la Quinceañera', 'girl celebrating her 15th birthday', { ea: ['15th birthday celebration', 'quinceañera', 'fifteenth birthday'] }], ['el Ramadán', 'Ramadan'],
          ['la Semana Santa', 'Holy Week | Easter Week']
        ],
        sentences: [
          ['La Navidad es en diciembre.', 'Christmas is in December.', { c: 'Navidad', o: ['Nochevieja', 'Pascua', 'graduación'] }],
          ['La graduación es en junio.', 'The graduation is in June.', { enAlt: ['Graduation is in June.'], c: 'graduación', o: ['Navidad', 'Pascua', 'Nochebuena'] }],
          ['La Nochebuena es el 24 de diciembre.', 'Christmas Eve is the 24th of December.', { enAlt: ['Christmas Eve is December 24.', 'Christmas Eve is December 24th.'], c: 'Nochebuena', o: ['Nochevieja', 'Navidad', 'Pascua'] }],
          ['La Nochevieja es el 31 de diciembre.', "New Year's Eve is the 31st of December.", { enAlt: ["New Year's Eve is December 31.", "New Year's Eve is December 31st."], c: 'Nochevieja', o: ['Nochebuena', 'Navidad', 'Pascua'] }],
          ['El Día de los Reyes Magos es el 6 de enero.', 'Epiphany is the 6th of January.', { enAlt: ['Three Kings Day is January 6.', 'Epiphany is January 6.', 'Epiphany is January 6th.'] }],
          ['Mi prima celebra su Quinceañera.', 'My cousin celebrates her quinceañera.', { enAlt: ['My cousin celebrates her 15th birthday.'] }]
        ]
      },
      {
        id: 'palabras', group: 'vocab', kind: 'n', nocat: true,
        title: 'Las palabras asociadas con celebraciones', en: 'Words associated with celebrations',
        items: [
          ['los antepasados', 'ancestors'], ['los bocadillos', 'appetizers | sandwiches', { n: 'Sandwiches in Spain.' }], ['el brindis', 'toast'],
          ['el champán', 'champagne'], ['la costumbre', 'habit | tradition | custom'], ['el desfile', 'parade'], ['los dulces', 'candies | candy | sweets'],
          ['los fuegos artificiales', 'fireworks'], ['los globos', 'balloons'], ['la invitación', 'invitation'], ['los invitados', 'guests | invited people'],
          ['los novios', 'bride and groom'], ['la ofrenda', 'offering | altar'], ['el pastel', 'cake'], ['los regalos', 'presents | gifts'], ['las velas', 'candles']
        ],
        sentences: [
          ['Los invitados brindan con champán.', 'The guests make a toast with champagne.', { enAlt: ['The guests toast with champagne.'], c: 'invitados', o: ['antepasados', 'regalos', 'globos'] }],
          ['El pastel tiene velas.', 'The cake has candles.', { c: 'velas', o: ['globos', 'dulces', 'regalos'] }],
          ['Los regalos están sobre la mesa.', 'The presents are on the table.', { enAlt: ['The gifts are on the table.'], c: 'regalos', o: ['novios', 'invitados', 'antepasados'] }],
          ['Vemos los fuegos artificiales.', 'We watch the fireworks.', { enAlt: ['We see the fireworks.'] }],
          ['Decoramos la casa con globos.', 'We decorate the house with balloons.', { c: 'globos', o: ['dulces', 'novios', 'invitados'] }],
          ['El desfile es en la calle.', 'The parade is on the street.', { enAlt: ['The parade is in the street.'], c: 'desfile', o: ['brindis', 'champán', 'pastel'] }],
          ['Recordamos a los antepasados.', 'We remember the ancestors.', { enAlt: ['We remember our ancestors.'], c: 'antepasados', o: ['invitados', 'regalos', 'globos'] }],
          ['Los novios están en la iglesia.', 'The bride and groom are in the church.', { enAlt: ['The bride and groom are at the church.'], c: 'novios', o: ['globos', 'dulces', 'regalos'] }],
          ['La ofrenda tiene velas y dulces.', 'The offering has candles and candies.', { enAlt: ['The altar has candles and candy.', 'The offering has candles and candy.', 'The altar has candles and candies.'] }],
          ['Mando la invitación.', 'I send the invitation.', { c: 'invitación', o: ['costumbre', 'ofrenda', 'vela'] }]
        ]
      },

      /* ---------- grammar ---------- */
      {
        id: 'g-dop', group: 'grammar', gen: 'dop', skip: ['el agua'],
        title: 'Los pronombres de objeto directo', en: 'Direct object pronouns',
        pronouns: [
          { key: 'me', mean: 'me', short: 'me' },
          { key: 'te', mean: 'you', short: 'you (one person, informal)' },
          { key: 'lo', mean: 'you (masculine); him; it (masculine)', short: 'him / it (masc.)' },
          { key: 'la', mean: 'you (feminine); her; it (feminine)', short: 'her / it (fem.)' },
          { key: 'nos', mean: 'us', short: 'us' },
          { key: 'os', mean: 'you (with vosotros)', short: 'you all (Spain)', vos: true },
          { key: 'los', mean: 'you (masculine plural); them (masculine plural)', short: 'them (masc.)' },
          { key: 'las', mean: 'you (feminine plural); them (feminine plural)', short: 'them (fem.)' }
        ],
        guide: [
          { p: 'A direct object pronoun stands in for a noun so you do not have to repeat it.' },
          { table: { head: ['Pronoun', 'Meaning'], rows: [
            ['me', 'me'], ['te', 'you'], ['lo', 'you (masculine); him; it (masculine)'], ['la', 'you (feminine); her; it (feminine)'],
            ['nos', 'us'], ['os', 'you'], ['los', 'you (masculine plural); them (masculine plural)'], ['las', 'you (feminine plural); them (feminine plural)']] } },
          { p: 'For a thing, match the pronoun to the noun\'s article:' },
          { ex: [['el pastel → lo', 'the cake → it'], ['la manzana → la', 'the apple → it'], ['los regalos → los', 'the presents → them'], ['las velas → las', 'the candles → them']] }
        ]
      },
      {
        id: 'g-estar-adj', group: 'grammar', gen: 'agree', verbWord: 'está', from: ['emocion1', 'emocion2', 'condicion'], subjects: PEOPLE,
        title: 'Estar + adjetivo', en: 'Emotions and conditions with estar',
        guide: [
          { p: 'Your sheet groups these adjectives under "estar + adj". They describe how someone feels or what state something is in right now.' },
          { ex: [['Estoy feliz.', "I'm happy."], ['La puerta está cerrada.', 'The door is closed.'], ['Mi hermano está cansado.', 'My brother is tired.'], ['Mi hermana está cansada.', 'My sister is tired.']] },
          { tip: 'Adjectives written with /a change with the person: cansado / cansada. Alegre, feliz and triste do not change.' },
          { p: 'Aburrido changes meaning with the verb: ser aburrido is "to be boring", estar aburrido is "to be bored".' }
        ]
      },
      {
        id: 'g-serestar', group: 'grammar', gen: 'serEstar', acro: { ser: 'DOCTOR', estar: 'PLACE' },
        title: 'Ser vs. estar', en: 'D.O.C.T.O.R. and P.L.A.C.E.',
        cats: [
          { key: 'D', verb: 'ser', letter: 'D', pos: 0, word: 'Date', rule: 'D in DOCTOR.', s: [
            ['Hoy es lunes.', 'Today is Monday.', 'es'], ['Hoy es el 22 de marzo.', 'Today is the 22nd of March.', 'es'], ['Mañana es viernes.', 'Tomorrow is Friday.', 'es'],
            ['Mi cumpleaños es el 3 de mayo.', 'My birthday is the 3rd of May.', 'es'], ['La Navidad es el 25 de diciembre.', 'Christmas is the 25th of December.', 'es']] },
          { key: 'O1', verb: 'ser', letter: 'O', pos: 1, word: 'Occupation', rule: 'The first O in DOCTOR.', s: [
            ['Ella es profesora.', 'She is a professor.', 'es'], ['Yo soy estudiante.', 'I am a student.', 'soy'], ['Él es profesor.', 'He is a professor.', 'es'],
            ['Nosotros somos estudiantes.', 'We are students.', 'somos'], ['Tú eres estudiante.', 'You are a student.', 'eres']] },
          { key: 'C1', verb: 'ser', letter: 'C', pos: 2, word: 'Characteristic', rule: 'C in DOCTOR.', s: [
            ['Él es alto.', 'He is tall.', 'es'], ['Mi hermana es simpática.', 'My sister is nice.', 'es'], ['El libro es interesante.', 'The book is interesting.', 'es'],
            ['Tú eres inteligente.', 'You are intelligent.', 'eres'], ['Mi abuelo es generoso.', 'My grandfather is generous.', 'es'], ['La manzana es roja.', 'The apple is red.', 'es']] },
          { key: 'T', verb: 'ser', letter: 'T', pos: 3, word: 'Time', rule: 'T in DOCTOR.', s: [
            ['Son las tres.', "It's three o'clock.", 'Son'], ['Es la una.', "It's one o'clock.", 'Es'], ['Es mediodía.', "It's noon.", 'Es'],
            ['Son las ocho y media.', "It's half past eight.", 'Son'], ['La clase es a las diez.', 'The class is at ten.', 'es']] },
          { key: 'O2', verb: 'ser', letter: 'O', pos: 4, word: 'Origin', rule: 'The second O in DOCTOR.', s: [
            ['Somos de México.', 'We are from Mexico.', 'Somos'], ['Soy de Santa Ana, California.', "I'm from Santa Ana, California.", 'Soy'], ['Ella es de Perú.', 'She is from Peru.', 'es'],
            ['¿De dónde eres?', 'Where are you from?', 'eres'], ['Mis abuelos son de Cuba.', 'My grandparents are from Cuba.', 'son']] },
          { key: 'R', verb: 'ser', letter: 'R', pos: 5, word: 'Relationship', rule: 'R in DOCTOR.', s: [
            ['Ella es mi hermana.', 'She is my sister.', 'es'], ['Él es mi tío.', 'He is my uncle.', 'es'], ['Ellos son mis abuelos.', 'They are my grandparents.', 'son'],
            ['Tú eres mi primo.', 'You are my cousin.', 'eres'], ['Carmen es mi tía.', 'Carmen is my aunt.', 'es']] },
          { key: 'P', verb: 'estar', letter: 'P', pos: 0, word: 'Position', rule: 'P in PLACE.', s: [
            ['El libro está sobre la mesa.', 'The book is on the table.', 'está'], ['El lápiz está debajo de la silla.', 'The pencil is under the chair.', 'está'],
            ['La mochila está al lado del escritorio.', 'The backpack is next to the desk.', 'está'], ['Los regalos están sobre la mesa.', 'The presents are on the table.', 'están'],
            ['El vaso está encima de la mesa.', 'The glass is on top of the table.', 'está']] },
          { key: 'L', verb: 'estar', letter: 'L', pos: 1, word: 'Location', rule: 'L in PLACE.', s: [
            ['Estamos en casa.', 'We are at home.', 'Estamos'], ['Santa Ana está cerca de Costa Mesa.', 'Santa Ana is close to Costa Mesa.', 'está'],
            ['Estoy en la biblioteca.', 'I am in the library.', 'Estoy'], ['Mis padres están en el restaurante.', 'My parents are at the restaurant.', 'están'],
            ['¿Dónde estás?', 'Where are you?', 'estás']] },
          { key: 'A', verb: 'estar', letter: 'A', pos: 2, word: 'Action', rule: 'A in PLACE: something happening right now.', s: [
            ['Estoy estudiando.', 'I am studying.', 'Estoy'], ['Estamos bailando.', 'We are dancing.', 'Estamos'], ['Ella está trabajando.', 'She is working.', 'está'],
            ['Mis hermanos están cocinando.', 'My brothers are cooking.', 'están'], ['Estás hablando.', 'You are talking.', 'Estás']] },
          { key: 'C2', verb: 'estar', letter: 'C', pos: 3, word: 'Condition', rule: 'C in PLACE.', s: [
            ['La puerta está cerrada.', 'The door is closed.', 'está'], ['La ventana está abierta.', 'The window is open.', 'está'], ['Estoy enfermo.', "I'm sick.", 'Estoy'],
            ['El plato está sucio.', 'The plate is dirty.', 'está'], ['La mesa está limpia.', 'The table is clean.', 'está'], ['Estoy listo.', "I'm ready.", 'Estoy']] },
          { key: 'E', verb: 'estar', letter: 'E', pos: 4, word: 'Emotion', rule: 'E in PLACE.', s: [
            ['Estoy feliz.', "I'm happy.", 'Estoy'], ['Ella está triste.', 'She is sad.', 'está'], ['Mi mamá está preocupada.', 'My mom is worried.', 'está'],
            ['Estoy nervioso.', "I'm nervous.", 'Estoy'], ['Mi hermano está enojado.', 'My brother is angry.', 'está'], ['Estás cansado.', 'You are tired.', 'Estás']] }
        ],
        guide: [
          { p: 'In Spanish, ser and estar both mean "to be", but they are used in different contexts. Ser is used, generally, for permanent or inherent characteristics. Estar is used, generally, for temporary states or locations.' },
          { table: { head: ['SER: D.O.C.T.O.R.', 'Example'], rows: [
            ['D: Date', 'Hoy es lunes.'], ['O: Occupation', 'Ella es profesora.'], ['C: Characteristic', 'Él es alto.'],
            ['T: Time', 'Son las tres.'], ['O: Origin', 'Somos de México.'], ['R: Relationship', 'Ella es mi hermana.']] } },
          { table: { head: ['ESTAR: P.L.A.C.E.', 'Example'], rows: [
            ['P: Position', 'El libro está sobre la mesa.'], ['L: Location', 'Estamos en casa.'], ['A: Action', 'Estoy estudiando.'],
            ['C: Condition', 'La puerta está cerrada.'], ['E: Emotion', 'Estoy feliz.']] } },
          { tip: 'The Action sentences here follow the pattern of your sheet\'s example, Estoy estudiando. Review the textbook for more.' }
        ]
      }
    ],
    readings: [
      {
        id: 'cumple', title: "My grandmother's birthday",
        lines: [
          ['', 'Hoy es el cumpleaños de mi abuela. Cumple ochenta años. La familia está en casa de mi tía.'],
          ['', 'Mi madre decora la mesa con globos y velas. Mi padre cocina pollo con arroz y una ensalada de lechuga y tomate.'],
          ['', 'De postre comemos pastel y helado. Los invitados brindan con champán.'],
          ['', 'Mi abuela está muy contenta y sorprendida. Mi primo Diego no come pastel: está enfermo.'],
          ['', 'Los regalos están sobre la mesa. ¡Mi abuela los abre!']
        ],
        questions: [
          { q: 'How old is the grandmother turning?', options: ['80', '70', '18', '90'] },
          { q: 'Where is the family?', options: ["At the aunt's house", 'At a restaurant', "At the grandmother's house", 'At the church'] },
          { q: 'What does the father cook?', options: ['Chicken with rice and a salad', 'Turkey with potatoes', 'Fish with rice', 'Cake and ice cream'] },
          { q: 'What is for dessert?', options: ['Cake and ice cream', 'Flan and cookies', 'Fruit', 'Candy'] },
          { q: 'How does the grandmother feel?', options: ['Happy and surprised', 'Tired and worried', 'Nervous', 'Sad'] },
          { q: 'Why does Diego not eat cake?', options: ['He is sick', 'He does not like cake', 'He is busy', 'He is asleep'] },
          { q: 'In "¡Mi abuela los abre!", what does "los" stand for?', options: ['los regalos', 'los invitados', 'los globos', 'la mesa'], why: 'Los replaces a masculine plural noun: los regalos.' }
        ]
      },
      {
        id: 'feriados', title: "My family's celebrations",
        lines: [
          ['', 'En mi familia celebramos muchos días feriados. Me gusta mucho la Navidad.'],
          ['', 'En la Nochebuena comemos pavo y bebemos jugo de naranja. En la Nochevieja brindamos con champán y vemos los fuegos artificiales.'],
          ['', 'El Día de los Muertos recordamos a los antepasados. Ponemos una ofrenda con velas, dulces y bocadillos.'],
          ['', 'El Día de la Independencia vemos el desfile en la plaza.'],
          ['', 'Este año mi hermana se casa con su novio. ¡La boda es en mayo! Estamos muy emocionados.']
        ],
        questions: [
          { q: 'What does the family eat on Christmas Eve?', options: ['Turkey', 'Chicken', 'Fish', 'Cake'] },
          { q: "What happens on New Year's Eve?", options: ['A toast with champagne and fireworks', 'A parade in the plaza', 'A wedding', 'An offering with candles'] },
          { q: 'What does the family do on the Day of the Dead?', options: ['Remembers the ancestors', 'Watches a parade', 'Gets married', 'Wears costumes'] },
          { q: 'What is on the offering?', options: ['Candles, candies and appetizers', 'Balloons and presents', 'Turkey and juice', 'Champagne and cake'] },
          { q: 'Where does the family watch the parade?', options: ['In the plaza', 'On the street', 'At the church', 'At home'] },
          { q: 'What is happening this year?', options: ['The sister is getting married in May', 'The sister is graduating in May', 'The family is traveling', 'The grandmother turns eighty'] }
        ]
      }
    ],
    writing: [
      {
        id: 'comida', title: 'What you eat',
        task: 'Say what you eat and drink for breakfast, lunch and dinner. Add one food you do not like.',
        min: 20,
        checks: [
          { label: 'At least 2 meals (desayuno, almuerzo, cena, merienda)', count: '(desayuno|almuerzo|cena|merienda)', n: 2 },
          { label: 'At least 5 foods or drinks', uses: ['comidas', 'proteinas', 'verduras', 'frutas', 'postres'], n: 5 },
          { label: 'Como or bebo', re: '\\b(como|bebo|almuerzo|tomo)\\b' },
          { label: 'A food you do not like (No me gusta…)', re: 'no me gustan?' }
        ],
        model: 'En el desayuno como cereal con leche y una banana. Almuerzo pollo con arroz y bebo agua. En la cena como pescado con ensalada. No me gusta la cebolla.'
      },
      {
        id: 'emociones', title: 'How everyone feels',
        task: 'Write five sentences with estar + an adjective of emotion or condition. Use different people, and at least one feminine form.',
        min: 14,
        checks: [
          { label: 'Two different forms of estar', count: '\\b(estoy|estas|esta|estamos|estan)\\b', n: 2 },
          { label: 'At least 5 adjectives of emotion or condition', uses: ['emocion1', 'emocion2', 'condicion'], n: 5 },
          { label: 'A feminine -a ending', re: '\\b\\w+(ada|ida|osa|ia|ta|ma|va)\\b' }
        ],
        model: 'Estoy cansado. Mi madre está preocupada. Mi hermano está enfermo. La puerta está cerrada. Mi abuela está contenta.'
      },
      {
        id: 'celebracion', title: 'A celebration',
        task: 'Describe how your family celebrates one holiday: when it is, what you eat, and what you do.',
        min: 20,
        checks: [
          { label: 'A celebration or holiday', uses: ['celebraciones1', 'celebraciones2'], n: 1 },
          { label: 'At least 2 celebration words (regalos, velas, invitados…)', uses: ['palabras'], n: 2 },
          { label: 'At least 2 foods or drinks', uses: ['comidas', 'proteinas', 'verduras', 'frutas', 'postres'], n: 2 },
          { label: 'A nosotros verb (celebramos, comemos…)', re: '\\w+(amos|emos|imos)\\b' }
        ],
        model: 'En mi familia celebramos la Navidad en diciembre. Decoramos la casa con velas. Comemos pavo y pastel. Los invitados traen regalos y brindamos con champán.'
      }
    ]
  });
})(window.RP);
