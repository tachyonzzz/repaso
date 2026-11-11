/* Capítulo 5 — transcribed from the course vocabulary sheet (page 8). */
(function (RP) {
  'use strict';

  RP.content.chapter({
    id: 'c5', n: 5, hue: 'lilac',
    title: 'Capítulo 5',
    name: 'La familia y la rutina diaria',
    blurb: 'Familia, mascotas, partes del cuerpo, verbos de la rutina diaria, objetos de la rutina diaria y verbos con cambio de raíz',
    units: [
      {
        id: 'familia1', group: 'vocab', kind: 'n',
        title: 'La familia I', en: 'Family, part 1',
        items: [
          ['el abuelo', 'grandfather'], ['la abuela', 'grandmother'], ['el padre', 'father'], ['papá', 'dad', { k: 'n' }],
          ['la madre', 'mother'], ['mamá', 'mom', { k: 'n' }], ['el hermano', 'brother'], ['la hermana', 'sister'],
          ['el hijo', 'son'], ['la hija', 'daughter'], ['el esposo', 'husband'], ['la esposa', 'wife']
        ],
        sentences: [
          ['Mi madre es muy simpática.', 'My mother is very nice.', { enAlt: ['My mother is very friendly.'], c: 'madre', o: ['padre', 'hija', 'esposa'] }],
          ['Mi padre es alto.', 'My father is tall.', { c: 'padre', o: ['madre', 'hermano', 'hijo'] }],
          ['Tengo dos hermanos.', 'I have two brothers.', { enAlt: ['I have two siblings.'], c: 'hermanos', o: ['hijos', 'abuelos', 'esposos'] }],
          ['Mi hermana tiene veinte años.', 'My sister is twenty years old.', { enAlt: ['My sister is 20 years old.'], c: 'hermana', o: ['hermano', 'hija', 'abuela'] }],
          ['Mi abuela vive en México.', 'My grandmother lives in Mexico.', { c: 'abuela', o: ['abuelo', 'esposa', 'madre'] }],
          ['Mi esposo es de Chile.', 'My husband is from Chile.', { c: 'esposo', o: ['esposa', 'hijo', 'abuelo'] }],
          ['La hija de Ana estudia biología.', "Ana's daughter studies biology.", { c: 'hija', o: ['hijo', 'madre', 'hermana'] }],
          ['Mi abuelo es viejo.', 'My grandfather is old.', { c: 'abuelo', o: ['abuela', 'padre', 'hijo'] }],
          ['Mi mamá cocina bien.', 'My mom cooks well.', { c: 'mamá', o: ['papá', 'hija', 'esposa'] }],
          ['Mi papá trabaja en un banco.', 'My dad works in a bank.', { enAlt: ['My dad works at a bank.'], c: 'papá', o: ['mamá', 'hijo', 'esposo'] }]
        ]
      },
      {
        id: 'familia2', group: 'vocab', kind: 'n',
        title: 'La familia II', en: 'Family, part 2',
        items: [
          ['el nieto', 'grandson'], ['la nieta', 'granddaughter'], ['el novio', 'boyfriend'], ['la novia', 'girlfriend'],
          ['la pareja', 'couple'], ['el pariente', 'relative'], ['el primo', 'cousin', { h: 'male' }], ['la prima', 'cousin', { h: 'female' }],
          ['el sobrino', 'nephew'], ['la sobrina', 'niece'], ['el tío', 'uncle'], ['la tía', 'aunt']
        ],
        sentences: [
          ['Mi tía es la hermana de mi madre.', "My aunt is my mother's sister.", { enAlt: ['My aunt is the sister of my mother.'], c: 'tía', o: ['tío', 'prima', 'sobrina'] }],
          ['Mi primo vive en Perú.', 'My cousin lives in Peru.', { c: 'primo', o: ['prima', 'tío', 'nieto'] }],
          ['Mi sobrina tiene tres años.', 'My niece is three years old.', { c: 'sobrina', o: ['sobrino', 'nieta', 'prima'] }],
          ['El novio de Ana es cubano.', "Ana's boyfriend is Cuban.", { c: 'novio', o: ['novia', 'primo', 'tío'] }],
          ['Mi nieto es muy inteligente.', 'My grandson is very intelligent.', { c: 'nieto', o: ['nieta', 'sobrino', 'primo'] }],
          ['Mi tío toca la guitarra.', 'My uncle plays the guitar.', { c: 'tío', o: ['tía', 'primo', 'sobrino'] }],
          ['Tengo un pariente en Colombia.', 'I have a relative in Colombia.', { c: 'pariente', o: ['pareja', 'primo', 'nieto'] }],
          ['Mi novia estudia enfermería.', 'My girlfriend studies nursing.', { c: 'novia', o: ['novio', 'nieta', 'tía'] }]
        ]
      },
      {
        id: 'familia3', group: 'vocab', kind: 'n',
        title: 'La familia III', en: 'In-laws, half- and step-family',
        items: [
          ['el cuñado', 'brother-in-law'], ['la cuñada', 'sister-in-law'],
          ['los medio hermanos', 'half-siblings'], ['el medio hermano', 'half-brother'], ['la media hermana', 'half-sister'],
          ['los hermanastros', 'stepsiblings'], ['el hermanastro', 'stepbrother'], ['la hermanastra', 'stepsister'],
          ['el hijastro', 'stepson'], ['la hijastra', 'stepdaughter'], ['el padrastro', 'stepfather'], ['la madrastra', 'stepmother'],
          ['el suegro', 'father-in-law'], ['la suegra', 'mother-in-law']
        ],
        sentences: [
          ['Mi cuñado es el esposo de mi hermana.', "My brother-in-law is my sister's husband.", { enAlt: ['My brother-in-law is the husband of my sister.'], c: 'cuñado', o: ['suegro', 'padrastro', 'hijastro'] }],
          ['Mi suegra es la madre de mi esposo.', "My mother-in-law is my husband's mother.", { enAlt: ['My mother-in-law is the mother of my husband.'], c: 'suegra', o: ['cuñada', 'madrastra', 'hijastra'] }],
          ['Mi padrastro es simpático.', 'My stepfather is nice.', { enAlt: ['My stepfather is friendly.'], c: 'padrastro', o: ['suegro', 'cuñado', 'hermanastro'] }],
          ['Tengo una media hermana.', 'I have a half-sister.', { enAlt: ['I have a half sister.'] }],
          ['Mi hermanastro vive con nosotros.', 'My stepbrother lives with us.', { c: 'hermanastro', o: ['hijastro', 'padrastro', 'cuñado'] }],
          ['Mi madrastra trabaja en un hospital.', 'My stepmother works in a hospital.', { enAlt: ['My stepmother works at a hospital.'], c: 'madrastra', o: ['suegra', 'cuñada', 'hermanastra'] }]
        ]
      },
      {
        id: 'tipos', group: 'vocab', kind: 'phrase', nocat: true,
        title: 'Los tipos de familia', en: 'Types of family',
        items: [
          ['familia nuclear o pequeña', 'nuclear family | small family'],
          ['familia extendida o grande', 'extended family | large family'],
          ['primera, segunda, tercera generación', 'first, second, third generation', { noType: true }],
          ['la familia política', 'political family', { n: 'The sheet translates it literally. It is the family you gain through marriage.' }],
          ['la familia moderna', 'modern family'],
          ['la familia tradicional', 'traditional family']
        ]
      },
      {
        id: 'mascotas', group: 'vocab', kind: 'n',
        title: 'Las mascotas', en: 'Pets',
        items: [
          ['el conejo', 'rabbit'], ['el gato', 'cat'], ['la gata', 'cat', { h: 'female' }], ['el pájaro', 'bird'],
          ['el perro', 'dog'], ['la perra', 'dog', { h: 'female' }], ['el pez', 'fish', { h: 'one' }], ['los peces', 'fish', { h: 'more than one' }],
          ['la tortuga', 'turtle']
        ],
        sentences: [
          ['Tengo un perro y una gata.', 'I have a dog and a cat.'],
          ['Mi tortuga come y duerme.', 'My turtle eats and sleeps.', { c: 'tortuga', o: ['gata', 'perra', 'mascota'] }],
          ['El pájaro canta.', 'The bird sings.', { c: 'pájaro', o: ['perro', 'conejo', 'pez'] }],
          ['Los peces nadan.', 'The fish swim.', { c: 'peces', o: ['perros', 'gatos', 'conejos'] }],
          ['El conejo es blanco.', 'The rabbit is white.', { c: 'conejo', o: ['gato', 'perro', 'pájaro'] }],
          ['Mi gato duerme mucho.', 'My cat sleeps a lot.', { c: 'gato', o: ['pez', 'pájaro', 'conejo'] }],
          ['El perro juega en el parque.', 'The dog plays in the park.', { c: 'perro', o: ['pez', 'gato', 'pájaro'] }]
        ]
      },
      {
        id: 'cuerpo1', group: 'vocab', kind: 'n',
        title: 'Las partes del cuerpo I', en: 'Parts of the body, part 1',
        items: [
          ['la boca', 'mouth'], ['los brazos', 'arms'], ['el cerebro', 'brain'], ['el cuello', 'neck'],
          ['los dedos (de las manos)', 'fingers'], ['los dedos de los pies', 'toes'], ['los dientes', 'teeth'], ['la espalda', 'back'],
          ['el estómago', 'stomach'], ['la frente', 'forehead'], ['los huesos', 'bones'], ['los labios', 'lips']
        ],
        sentences: [
          ['Me duele la espalda.', 'My back hurts.', { c: 'espalda', o: ['boca', 'frente', 'lengua'] }],
          ['Me duele el estómago.', 'My stomach hurts.', { c: 'estómago', o: ['cerebro', 'cuello', 'pecho'] }],
          ['Me duele el cuello.', 'My neck hurts.', { c: 'cuello', o: ['cerebro', 'estómago', 'pecho'] }],
          ['Me duelen los brazos.', 'My arms hurt.', { c: 'brazos', o: ['labios', 'huesos', 'dientes'] }],
          ['Me duelen los dientes.', 'My teeth hurt.', { c: 'dientes', o: ['dedos', 'labios', 'brazos'] }],
          ['Me cepillo los dientes.', 'I brush my teeth.', { c: 'dientes', o: ['dedos', 'huesos', 'brazos'] }]
        ]
      },
      {
        id: 'cuerpo2', group: 'vocab', kind: 'n',
        title: 'Las partes del cuerpo II', en: 'Parts of the body, part 2',
        items: [
          ['la lengua', 'tongue'], ['las manos', 'hands'], ['los músculos', 'muscles'], ['la nariz', 'nose'], ['los ojos', 'eyes'],
          ['el oído', 'ear', { h: 'inside' }], ['la oreja', 'ear', { h: 'outside' }], ['el pecho', 'chest'], ['la piel', 'skin'],
          ['las piernas', 'legs'], ['los pies', 'feet']
        ],
        sentences: [
          ['Me duelen los pies.', 'My feet hurt.', { c: 'pies', o: ['ojos', 'músculos', 'dedos'] }],
          ['Me duelen los ojos.', 'My eyes hurt.', { c: 'ojos', o: ['pies', 'músculos', 'oídos'] }],
          ['Me lavo las manos.', 'I wash my hands.', { c: 'manos', o: ['piernas', 'orejas', 'lenguas'] }],
          ['Me duelen las piernas.', 'My legs hurt.', { c: 'piernas', o: ['manos', 'orejas', 'pieles'] }],
          ['Me duele la nariz.', 'My nose hurts.', { c: 'nariz', o: ['piel', 'lengua', 'oreja'] }],
          ['Me duele el oído.', 'My ear hurts.', { c: 'oído', o: ['pecho', 'ojo', 'pie'] }],
          ['Me duele el pecho.', 'My chest hurts.', { c: 'pecho', o: ['oído', 'pie', 'ojo'] }]
        ]
      },
      {
        id: 'rutina1', group: 'vocab', kind: 'v', nocat: true,
        title: 'La rutina diaria I', en: 'Daily routine (reflexive verbs), part 1',
        items: [
          ['arreglarse', 'to get ready'],
          ['acostarse', 'to go to bed', { n: 'Stem change o → ue: me acuesto.' }],
          ['afeitarse', 'to shave'],
          ['bañarse', 'to bathe | to take a bath'],
          ['cepillarse el pelo', "to brush one's hair"],
          ['cepillarse los dientes', "to brush one's teeth"],
          ['despertarse', 'to wake up', { n: 'Stem change e → ie: me despierto.' }],
          ['dormirse', 'to fall asleep', { n: 'Stem change o → ue: me duermo.' }],
          ['ducharse', 'to take a shower | to shower'],
          ['lavarse el pelo', "to wash one's hair"]
        ],
        sentences: [
          ['Me despierto a las seis.', 'I wake up at six.', { c: 'despierto', o: ['despierta', 'despertamos', 'despiertas'] }],
          ['Me ducho todos los días.', 'I take a shower every day.', { enAlt: ['I shower every day.'], c: 'ducho', o: ['ducha', 'duchas', 'duchan'] }],
          ['Me cepillo los dientes.', 'I brush my teeth.', { c: 'cepillo', o: ['cepilla', 'cepillas', 'cepillan'] }],
          ['Él se afeita.', 'He shaves.', { c: 'se', o: ['me', 'te', 'nos'] }],
          ['Nos acostamos a las once.', 'We go to bed at eleven.', { c: 'Nos', o: ['Se', 'Me', 'Te'] }],
          ['Me duermo a las once.', 'I fall asleep at eleven.', { c: 'duermo', o: ['dormo', 'duerme', 'dormimos'] }],
          ['Me arreglo.', 'I get ready.', { c: 'Me', o: ['Se', 'Te', 'Nos'] }],
          ['Me baño.', 'I bathe.', { enAlt: ['I take a bath.'], c: 'Me', o: ['Se', 'Te', 'Nos'] }]
        ]
      },
      {
        id: 'rutina2', group: 'vocab', kind: 'v', nocat: true,
        title: 'La rutina diaria II', en: 'Daily routine (reflexive verbs), part 2',
        items: [
          ['lavarse la cara', "to wash one's face"],
          ['lavarse los dientes', "to wash one's teeth | to brush one's teeth"],
          ['lavarse las manos', "to wash one's hands"],
          ['levantarse', 'to get up'],
          ['maquillarse', 'to put on make-up | to put on makeup'],
          ['peinarse', "to comb one's hair"],
          ['ponerse la ropa', 'to put on clothes'],
          ['quitarse la ropa', 'to take clothes off | to remove | to take off clothes'],
          ['secarse el pelo', "to dry one's hair"],
          ['vestirse', 'to get dressed', { n: 'Stem change e → i: me visto.' }]
        ],
        sentences: [
          ['Me levanto a las siete.', 'I get up at seven.', { c: 'levanto', o: ['levanta', 'levantas', 'levantan'] }],
          ['Ella se maquilla.', 'She puts on make-up.', { enAlt: ['She puts on makeup.'], c: 'se', o: ['me', 'te', 'nos'] }],
          ['Me visto.', 'I get dressed.', { c: 'visto', o: ['vesto', 'viste', 'vestimos'] }],
          ['Te peinas.', 'You comb your hair.', { c: 'Te', o: ['Me', 'Se', 'Nos'] }],
          ['Me lavo la cara.', 'I wash my face.', { c: 'lavo', o: ['lava', 'lavas', 'lavan'] }],
          ['Ellos se secan el pelo.', 'They dry their hair.', { c: 'se', o: ['me', 'te', 'nos'] }],
          ['Me pongo la ropa.', 'I put on clothes.', { enAlt: ['I put on my clothes.', 'I put my clothes on.'], c: 'pongo', o: ['pono', 'pone', 'ponemos'] }],
          ['Me quito la ropa.', 'I take my clothes off.', { enAlt: ['I take off my clothes.', 'I take clothes off.'], c: 'quito', o: ['quita', 'quitas', 'quitan'] }]
        ]
      },
      {
        id: 'objetos', group: 'vocab', kind: 'n',
        title: 'Los objetos de la rutina diaria', en: 'Daily routine objects',
        items: [
          ['el acondicionador', 'conditioner'], ['la afeitadora eléctrica', 'electric razor'], ['la afeitadora manual', 'manual razor'],
          ['el cepillo (de dientes)', '(tooth)brush', { ea: ['toothbrush', 'brush'] }], ['la colonia', 'cologne'], ['el champú', 'shampoo'],
          ['el desodorante', 'deodorant'], ['el espejo', 'mirror'], ['el jabón', 'soap'], ['la pasta dental', 'toothpaste'], ['el peine', 'comb'],
          ['el perfume', 'perfume'], ['el pijama', 'pajama | pajamas'], ['el secador', 'hair dryer'], ['la toalla', 'towel']
        ],
        sentences: [
          ['Me lavo el pelo con champú.', 'I wash my hair with shampoo.', { c: 'champú', o: ['jabón', 'peine', 'espejo'] }],
          ['Me lavo las manos con jabón.', 'I wash my hands with soap.', { c: 'jabón', o: ['champú', 'perfume', 'peine'] }],
          ['Me seco con la toalla.', 'I dry myself with the towel.', { enAlt: ['I dry off with the towel.'], c: 'toalla', o: ['colonia', 'pasta', 'afeitadora'] }],
          ['Me peino con el peine.', 'I comb my hair with the comb.', { c: 'peine', o: ['espejo', 'jabón', 'pijama'] }],
          ['Me cepillo los dientes con la pasta dental.', 'I brush my teeth with toothpaste.', { enAlt: ['I brush my teeth with the toothpaste.'] }],
          ['Me afeito con la afeitadora eléctrica.', 'I shave with the electric razor.', { c: 'eléctrica', o: ['manual', 'dental', 'diaria'] }],
          ['Necesito un cepillo de dientes.', 'I need a toothbrush.', { c: 'cepillo', o: ['espejo', 'peine', 'secador'] }],
          ['Me seco el pelo con el secador.', 'I dry my hair with the hair dryer.', { c: 'secador', o: ['espejo', 'peine', 'perfume'] }],
          ['El pijama es azul.', 'The pajamas are blue.', { enAlt: ['The pajama is blue.'], c: 'pijama', o: ['peine', 'espejo', 'jabón'] }]
        ]
      },
      {
        id: 'verbos-ie', group: 'vocab', kind: 'v', nocat: true,
        title: 'Verbos con cambio e → ie', en: 'Stem-changing verbs e → ie',
        items: [
          ['cerrar', 'to close'], ['comenzar', 'to start | to begin'], ['empezar', 'to start | to begin'], ['entender', 'to understand'],
          ['pensar', 'to think'], ['preferir', 'to prefer'], ['perder', 'to lose'], ['querer', 'to want'], ['sentir', 'to feel'],
          ['tener', 'to have'], ['venir', 'to come']
        ]
      },
      {
        id: 'verbos-i', group: 'vocab', kind: 'v', nocat: true,
        title: 'Verbos con cambio e → i', en: 'Stem-changing verbs e → i',
        items: [
          ['decir', 'to say | to tell'], ['pedir', 'to ask | to ask for'], ['reír', 'to laugh'], ['repetir', 'to repeat'],
          ['seguir', 'to follow | to continue'], ['servir', 'to serve'], ['sonreír', 'to smile']
        ]
      },
      {
        id: 'verbos-ue', group: 'vocab', kind: 'v', nocat: true,
        title: 'Verbos con cambio o → ue', en: 'Stem-changing verbs o → ue',
        items: [
          ['almorzar', 'to eat lunch'], ['costar', 'to cost'], ['devolver', 'to return a thing | to give back', { ea: ['to return'] }], ['dormir', 'to sleep'],
          ['encontrar', 'to find'], ['jugar', 'to play', { n: 'u → ue: juego, juegas, juega, jugamos, jugáis, juegan.' }], ['poder', 'to be able | can'],
          ['recordar', 'to remember'], ['volver', 'to return | to come back']
        ]
      },

      /* ---------- grammar ---------- */
      {
        id: 'g-cambio', group: 'grammar', gen: 'groups', silent: true,
        title: '¿Qué cambio de raíz?', en: 'Which stem change does each verb have?',
        q: 'Which stem change?', find: 'Which verb changes {b}?', odd: 'Three of these change {b}. Which one does not?',
        buckets: [
          { key: 'ie', label: 'e → ie', items: [['cerrar', 'to close'], ['comenzar', 'to start'], ['empezar', 'to start'], ['entender', 'to understand'], ['pensar', 'to think'],
            ['preferir', 'to prefer'], ['perder', 'to lose'], ['querer', 'to want'], ['sentir', 'to feel'], ['tener', 'to have'], ['venir', 'to come'], ['despertarse', 'to wake up']] },
          { key: 'i', label: 'e → i', items: [['decir', 'to say'], ['pedir', 'to ask for'], ['reír', 'to laugh'], ['repetir', 'to repeat'], ['seguir', 'to follow'],
            ['servir', 'to serve'], ['sonreír', 'to smile'], ['vestirse', 'to get dressed']] },
          { key: 'ue', label: 'o → ue', items: [['almorzar', 'to eat lunch'], ['costar', 'to cost'], ['devolver', 'to give back'], ['dormir', 'to sleep'], ['encontrar', 'to find'],
            ['poder', 'to be able'], ['recordar', 'to remember'], ['volver', 'to return'], ['acostarse', 'to go to bed'], ['dormirse', 'to fall asleep']] }
        ],
        guide: [
          { p: 'Your sheet sorts the stem-changing verbs into three lists. The vowel in the stem changes in every form except nosotros and vosotros.' },
          { table: { head: ['e → ie', 'e → i', 'o → ue'], rows: [
            ['querer → quiero', 'pedir → pido', 'poder → puedo'], ['pensar → pienso', 'servir → sirvo', 'dormir → duermo'],
            ['preferir → prefiero', 'repetir → repito', 'volver → vuelvo'], ['queremos (no change)', 'pedimos (no change)', 'podemos (no change)']] } },
          { tip: 'Jugar is the only u → ue verb on the list: juego, juegas, juega, jugamos, jugáis, juegan.' },
          { p: 'Three daily-routine verbs change too: despertarse (e → ie), acostarse and dormirse (o → ue), vestirse (e → i).' }
        ]
      },
      {
        id: 'g-ie', group: 'grammar', gen: 'conj', verbsFrom: ['verbos-ie'],
        title: 'Conjugar e → ie', en: 'Present tense of e → ie verbs',
        frames: [
          { v: 'cerrar', es: 'la puerta', en: 'close the door' }, { v: 'comenzar', es: 'la tarea', en: 'start the homework' },
          { v: 'empezar', es: 'a las ocho', en: 'start at eight' }, { v: 'entender', es: 'la tarea', en: 'understand the homework' },
          { v: 'pensar', es: 'mucho', en: 'think a lot' }, { v: 'preferir', es: 'el tenis', en: 'prefer tennis' },
          { v: 'perder', es: 'el libro', en: 'lose the book' }, { v: 'querer', es: 'un perro', en: 'want a dog' },
          { v: 'tener', es: 'dos hermanos', en: 'have two brothers' }, { v: 'venir', es: 'a la clase', en: 'come to class' }
        ],
        guide: [
          { p: 'In e → ie verbs the last e of the stem becomes ie, except in the nosotros and vosotros forms.' },
          { verbs: ['querer', 'pensar'] },
          { tip: 'Tener and venir also have irregular yo forms: tengo, vengo. The rest of their forms follow e → ie: tienes, vienes.' }
        ]
      },
      {
        id: 'g-i', group: 'grammar', gen: 'conj', verbsFrom: ['verbos-i'],
        title: 'Conjugar e → i', en: 'Present tense of e → i verbs',
        frames: [
          { v: 'pedir', es: 'un libro', en: 'ask for a book' }, { v: 'repetir', es: 'la clase', en: 'repeat the class' },
          { v: 'servir', es: 'en el restaurante', en: 'serve in the restaurant' }, { v: 'seguir', es: 'a la profesora', en: 'follow the professor' },
          { v: 'decir', es: 'adiós', en: 'say goodbye' }, { v: 'reír', es: 'mucho', en: 'laugh a lot' }, { v: 'sonreír', es: 'mucho', en: 'smile a lot' }
        ],
        guide: [
          { p: 'In e → i verbs the last e of the stem becomes i, except in the nosotros and vosotros forms.' },
          { verbs: ['pedir', 'servir'] },
          { tip: 'Decir and seguir have irregular yo forms (digo, sigo). Reír and sonreír carry accents: río, ríes, ríe, reímos, reís, ríen.' }
        ]
      },
      {
        id: 'g-ue', group: 'grammar', gen: 'conj', verbsFrom: ['verbos-ue'],
        title: 'Conjugar o → ue', en: 'Present tense of o → ue verbs (and jugar)',
        frames: [
          { v: 'almorzar', es: 'en la cafetería', en: 'eat lunch in the cafeteria' }, { v: 'dormir', es: 'mucho', en: 'sleep a lot' },
          { v: 'encontrar', es: 'el libro', en: 'find the book' }, { v: 'jugar', es: 'en el parque', en: 'play in the park' },
          { v: 'poder', es: 'nadar', en: 'be able to swim' }, { v: 'recordar', es: 'la fecha', en: 'remember the date' },
          { v: 'volver', es: 'a casa', en: 'return home' }, { v: 'devolver', es: 'el libro', en: 'return the book' }
        ],
        guide: [
          { p: 'In o → ue verbs the last o of the stem becomes ue, except in the nosotros and vosotros forms.' },
          { verbs: ['poder', 'dormir'] },
          { p: 'Jugar changes u → ue, exactly as printed on your sheet:' },
          { verbs: ['jugar'] }
        ]
      },
      {
        id: 'g-reflexivos', group: 'grammar', gen: 'conj',
        verbs: ['levantarse', 'despertarse', 'acostarse', 'dormirse', 'ducharse', 'bañarse', 'afeitarse', 'maquillarse', 'peinarse', 'vestirse', 'arreglarse', 'lavarse', 'cepillarse', 'ponerse', 'quitarse', 'secarse'],
        gloss: { lavarse: 'to wash (oneself)', cepillarse: 'to brush', ponerse: 'to put on', quitarse: 'to take off', secarse: 'to dry (oneself)' },
        eng: { lavarse: '', cepillarse: '', ponerse: '', quitarse: '', secarse: '', peinarse: '', maquillarse: '' },
        title: 'Los verbos reflexivos', en: 'Conjugating daily-routine verbs',
        frames: [
          { v: 'levantarse', es: 'a las siete', en: 'get up at seven' }, { v: 'despertarse', es: 'a las seis', en: 'wake up at six' },
          { v: 'acostarse', es: 'a las once', en: 'go to bed at eleven' }, { v: 'ducharse', es: 'todos los días', en: 'take a shower every day' },
          { v: 'vestirse', es: 'antes de comer', en: 'get dressed before eating' }, { v: 'dormirse', es: 'a las once', en: 'fall asleep at eleven' },
          { v: 'arreglarse', es: 'antes de salir', en: 'get ready before going out' }, { v: 'afeitarse', es: 'todos los días', en: 'shave every day' },
          { v: 'bañarse', es: 'esta noche', en: 'bathe tonight' }
        ],
        guide: [
          { p: 'Daily-routine verbs on your sheet end in -se: they are reflexive. Take off -se, conjugate the verb as usual, and put the matching pronoun in front.' },
          { table: { head: ['Subject', 'Pronoun', 'levantarse'], rows: [
            ['yo', 'me', 'me levanto'], ['tú', 'te', 'te levantas'], ['él / ella / usted', 'se', 'se levanta'],
            ['nosotros/as', 'nos', 'nos levantamos'], ['vosotros/as', 'os', 'os levantáis'], ['ellos / ellas / ustedes', 'se', 'se levantan']] } },
          { tip: 'Stem changes still apply: me despierto, me acuesto, me duermo, me visto. Ponerse keeps its irregular yo: me pongo.' }
        ]
      }
    ],
    readings: [
      {
        id: 'familia', title: 'My family',
        lines: [
          ['', 'Mi familia es grande. Mi padre se llama Jorge y mi madre se llama Elena.'],
          ['', 'Tengo dos hermanos: mi hermano Luis y mi hermana Sofía. Mi abuela vive con nosotros.'],
          ['', 'Mi tío Pablo es el hermano de mi padre. Su esposa, mi tía Carmen, es muy simpática. Tienen un hijo: mi primo Diego.'],
          ['', 'Tenemos dos mascotas: un perro y una tortuga. El perro duerme mucho y juega en el parque. La tortuga come y duerme.']
        ],
        questions: [
          { q: "What is the father's name?", options: ['Jorge', 'Pablo', 'Luis', 'Diego'] },
          { q: 'Who lives with the family?', options: ['The grandmother', 'The aunt', 'The cousin', 'The grandfather'] },
          { q: 'Who is Pablo?', options: ["The narrator's uncle", "The narrator's brother", "The narrator's cousin", "The narrator's grandfather"], why: 'Pablo es el hermano de mi padre: my father\'s brother is my uncle.' },
          { q: 'Who is Carmen?', options: ["Pablo's wife", "Pablo's sister", "Jorge's wife", "Diego's sister"] },
          { q: 'How is Diego related to the narrator?', options: ['Cousin', 'Brother', 'Nephew', 'Uncle'] },
          { q: 'Which pets does the family have?', options: ['A dog and a turtle', 'A dog and a cat', 'A cat and a bird', 'A rabbit and a fish'] },
          { q: 'What does the dog do?', options: ['Sleeps a lot and plays in the park', 'Eats and sleeps', 'Swims in the pool', 'Sings'] }
        ]
      },
      {
        id: 'rutina', title: 'My routine',
        lines: [
          ['', 'Todos los días me despierto a las seis y media de la mañana, pero me levanto a las siete.'],
          ['', 'Me ducho y me lavo el pelo con champú. Luego me seco el pelo con la toalla y me cepillo los dientes.'],
          ['', 'Me visto y me peino enfrente del espejo. Mi hermano se afeita con la afeitadora eléctrica.'],
          ['', 'Almuerzo a la una en la cafetería. Vuelvo a casa a las cinco.'],
          ['', 'A las once de la noche me acuesto y me duermo.']
        ],
        questions: [
          { q: 'When does the narrator wake up?', options: ['6:30 in the morning', '7:00 in the morning', '6:00 in the morning', '7:30 in the morning'] },
          { q: 'When does the narrator get up?', options: ['7:00', '6:30', '6:00', '8:00'], why: 'Me despierto (I wake up) at 6:30, but me levanto (I get up) at 7:00.' },
          { q: 'What does the narrator wash their hair with?', options: ['Shampoo', 'Soap', 'Conditioner', 'Toothpaste'] },
          { q: 'Where does the narrator comb their hair?', options: ['In front of the mirror', 'In the shower', 'In the cafeteria', 'Next to the window'] },
          { q: 'Who shaves with an electric razor?', options: ['The brother', 'The narrator', 'The father', 'The uncle'] },
          { q: 'When does the narrator return home?', options: ['5:00', '1:00', '11:00', '7:00'], why: 'Vuelvo a casa a las cinco.' },
          { q: 'What happens at 11:00 at night?', options: ['The narrator goes to bed and falls asleep', 'The narrator eats lunch', 'The narrator takes a shower', 'The narrator gets dressed'] }
        ]
      }
    ],
    writing: [
      {
        id: 'familia', title: 'Your family',
        task: 'Describe your family. Name at least four relatives and say something about each one: age, where they live, or what they are like.',
        min: 20,
        checks: [
          { label: 'At least 4 family words', uses: ['familia1', 'familia2', 'familia3'], n: 4 },
          { label: 'A verb about them (es, tiene, vive, se llama…)', re: '\\b(es|son|tiene|tienen|vive|viven|se llama|trabaja|estudia)\\b' },
          { label: 'At least 2 describing words from Chapter 2', uses: ['c2.fisico', 'c2.person1', 'c2.person2'], n: 2 },
          { label: 'Mi or mis', re: '\\bmis?\\b' }
        ],
        model: 'Mi familia es pequeña. Mi madre se llama Elena y es muy simpática. Mi padre tiene cincuenta años y es alto. Mi hermano vive en California y mi abuela vive con nosotros.'
      },
      {
        id: 'rutina', title: 'Your morning routine',
        task: 'Describe your morning in order. Use at least five reflexive verbs (me despierto, me levanto…) and at least one time.',
        min: 20,
        checks: [
          { label: 'Five different reflexive verbs with me', count: '\\bme (\\w+)', n: 5 },
          { label: 'A time (a las…)', re: 'a las? \\w+' },
          { label: 'A sequence word (luego, después, antes, por último)', re: '(luego|despues|antes|por ultimo|entonces|mas tarde)' },
          { label: 'A daily-routine object', uses: ['objetos'], n: 1 }
        ],
        model: 'Me despierto a las seis y media y me levanto a las siete. Me ducho y me lavo el pelo con champú. Luego me visto y me peino. Por último, me cepillo los dientes.'
      },
      {
        id: 'cambio', title: 'Stem-changing verbs',
        task: 'Write five sentences, each with a different stem-changing verb (quiero, puedo, prefiero, duermo, juego, pido…).',
        min: 18,
        checks: [
          { label: 'Five different stem-changing verb forms', count: '\\b(quiero|quieres|quiere|quieren|puedo|puedes|puede|pueden|prefiero|prefiere|duermo|duerme|duermen|juego|juega|juegan|pido|pide|piden|pienso|piensa|entiendo|entiende|empiezo|empieza|comienzo|comienza|vuelvo|vuelve|almuerzo|almuerza|recuerdo|recuerda|encuentro|encuentra|cierro|cierra|pierdo|pierde|sirvo|sirve|repito|repite|sigo|sigue|digo|dice|vengo|viene|tengo|tiene|rio|rie|sonrio|sonrie|devuelvo|devuelve|cuesta|siento|siente)\\b', n: 5 },
          { label: 'At least one form that is not yo', re: '\\b(quiere|quieres|quieren|puede|puedes|pueden|prefiere|duerme|duermen|juega|juegan|pide|piden|piensa|entiende|empieza|comienza|vuelve|almuerza|recuerda|encuentra|cierra|pierde|sirve|repite|sigue|dice|viene|tiene|rie|sonrie|devuelve|cuesta|siente)\\b' }
        ],
        model: 'Quiero un perro. Prefiero el tenis. Almuerzo en la cafetería a la una. Mi gato duerme mucho. Juego videojuegos con mi hermano.'
      }
    ]
  });
})(window.RP);
