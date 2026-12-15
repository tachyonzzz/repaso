/* Map data for the Final tab: South America and Central America.
   Borders are stored once as shared segments of [longitude, latitude] points, and each
   country is a ring of segments ("-name" walks a segment backwards). Neighbours therefore
   always meet exactly. The outlines are simplified for a study map, not for navigation. */
(function (RP) {
  'use strict';

  const SA_SEG = {
    // --- north-west ---
    coCarib: [[-77.4, 8.7], [-76.8, 8.0], [-76.3, 8.9], [-75.6, 9.5], [-75.5, 10.6], [-74.8, 11.1], [-74.2, 11.3], [-73.3, 11.3], [-72.2, 12.2], [-71.7, 12.4], [-71.1, 12.1], [-71.3, 11.85]],
    coPanama: [[-77.4, 8.7], [-77.2, 7.9], [-77.9, 7.2]],
    coPac: [[-77.9, 7.2], [-77.4, 6.6], [-77.5, 5.5], [-77.3, 4.0], [-77.5, 2.7], [-78.6, 2.5], [-78.9, 1.4]],
    bCoEc: [[-78.9, 1.4], [-77.7, 0.8], [-76.3, 0.4], [-75.2, -0.1]],
    ecCoast: [[-78.9, 1.4], [-80.1, 0.8], [-80.5, -0.4], [-80.9, -1.1], [-81.0, -2.2], [-80.0, -2.6], [-80.3, -3.4]],
    bEcPe: [[-75.2, -0.1], [-75.6, -1.6], [-76.6, -2.6], [-78.2, -3.4], [-78.7, -4.6], [-79.5, -5.0], [-80.4, -4.4], [-80.3, -3.4]],
    bCoPe: [[-75.2, -0.1], [-73.6, -1.3], [-72.0, -2.4], [-70.1, -2.7], [-70.7, -3.8], [-69.9, -4.2]],
    bCoBr: [[-69.9, -4.2], [-69.4, -1.2], [-70.0, 0.6], [-69.1, 0.6], [-69.8, 1.7], [-68.2, 1.7], [-67.5, 1.8], [-66.9, 1.2]],
    bCoVe: [[-71.3, 11.85], [-72.2, 11.1], [-73.0, 9.2], [-72.4, 8.3], [-72.4, 7.4], [-70.9, 7.0], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 4.5], [-67.3, 2.6], [-66.9, 1.2]],
    veCoast: [[-71.3, 11.85], [-71.7, 11.0], [-70.3, 11.4], [-70.0, 12.2], [-69.8, 11.5], [-68.4, 11.2], [-68.2, 10.6], [-66.2, 10.6], [-65.0, 10.1], [-64.3, 10.5], [-63.0, 10.7], [-61.9, 10.7], [-62.6, 10.1], [-61.0, 9.6], [-60.9, 8.6], [-59.8, 8.3]],
    bVeBr: [[-66.9, 1.2], [-65.4, 0.7], [-63.4, 2.2], [-64.6, 4.1], [-62.8, 3.7], [-60.7, 5.2]],
    bVeGy: [[-60.7, 5.2], [-61.4, 5.9], [-61.1, 6.7], [-60.3, 7.0], [-59.8, 8.3]],
    // --- the Guianas ---
    gyCoast: [[-59.8, 8.3], [-58.5, 7.3], [-58.1, 6.8], [-57.1, 5.9]],
    bGyBr: [[-60.7, 5.2], [-60.0, 4.5], [-59.7, 3.3], [-60.0, 2.3], [-59.0, 1.3], [-57.9, 1.6], [-56.5, 1.9]],
    bGySr: [[-57.1, 5.9], [-57.3, 5.0], [-58.0, 4.0], [-57.6, 3.3], [-56.5, 1.9]],
    srCoast: [[-57.1, 5.9], [-55.9, 5.9], [-55.0, 6.0], [-54.0, 5.8]],
    bSrBr: [[-56.5, 1.9], [-55.9, 2.0], [-54.6, 2.3]],
    bSrGf: [[-54.0, 5.8], [-54.4, 5.0], [-54.0, 3.6], [-54.6, 2.3]],
    gfCoast: [[-54.0, 5.8], [-53.0, 5.5], [-52.3, 4.9], [-51.6, 4.4]],
    bGfBr: [[-54.6, 2.3], [-52.9, 2.2], [-51.7, 4.0], [-51.6, 4.4]],
    // --- Brazil's Atlantic coast ---
    brCoast: [[-51.6, 4.4], [-51.0, 3.9], [-50.7, 2.1], [-50.0, 0.9], [-50.2, 0.2], [-48.4, -0.3], [-48.0, -0.7], [-47.0, -0.7], [-44.6, -1.8], [-44.3, -2.5], [-43.4, -2.4], [-41.5, -2.9], [-40.0, -2.8], [-38.5, -3.7], [-37.2, -4.8], [-35.3, -5.2], [-34.8, -7.1], [-34.9, -8.1], [-35.7, -9.7], [-37.0, -10.9], [-38.5, -13.0], [-39.0, -14.8], [-38.9, -16.0], [-39.2, -17.7], [-39.7, -19.6], [-40.3, -20.3], [-41.0, -21.9], [-42.0, -22.95], [-43.2, -23.0], [-44.7, -23.3], [-46.3, -24.0], [-48.0, -25.2], [-48.6, -26.2], [-48.6, -27.6], [-48.8, -28.6], [-50.0, -29.3], [-51.1, -31.0], [-52.1, -32.2], [-53.4, -33.7]],
    // --- Andes and the centre ---
    bPeBr: [[-69.9, -4.2], [-72.9, -5.2], [-73.1, -6.5], [-74.0, -7.4], [-73.2, -9.4], [-72.2, -10.0], [-70.6, -9.5], [-70.6, -11.0], [-69.6, -11.0]],
    bPeBo: [[-69.6, -11.0], [-68.9, -12.6], [-69.4, -14.8], [-69.0, -16.2], [-69.5, -17.5]],
    bPeCl: [[-69.5, -17.5], [-69.9, -18.1], [-70.4, -18.35]],
    peCoast: [[-80.3, -3.4], [-81.3, -4.7], [-81.1, -6.0], [-79.9, -6.9], [-79.0, -8.2], [-78.2, -10.1], [-77.1, -12.1], [-76.2, -13.8], [-75.2, -15.4], [-73.3, -16.3], [-72.0, -17.0], [-71.3, -17.7], [-70.4, -18.35]],
    bBoBr: [[-69.6, -11.0], [-68.6, -11.1], [-66.6, -9.9], [-65.3, -9.8], [-65.3, -11.5], [-64.3, -12.5], [-62.8, -13.0], [-61.8, -13.5], [-60.5, -13.8], [-60.2, -16.3], [-58.3, -16.3], [-58.4, -17.3], [-57.5, -18.0], [-57.8, -19.0], [-58.2, -20.2]],
    bBoPy: [[-58.2, -20.2], [-59.1, -19.3], [-61.7, -19.6], [-62.3, -20.5], [-62.6, -22.2]],
    bBoAr: [[-62.6, -22.2], [-63.9, -22.0], [-64.3, -22.8], [-65.2, -22.1], [-66.3, -21.8], [-67.2, -22.8]],
    bBoCl: [[-67.2, -22.8], [-68.2, -21.5], [-68.6, -19.8], [-69.0, -18.2], [-69.5, -17.5]],
    bClAr: [[-67.2, -22.8], [-67.0, -23.0], [-68.4, -24.5], [-68.5, -27.1], [-69.6, -28.5], [-70.0, -30.4], [-70.5, -31.5], [-69.8, -33.3], [-70.5, -35.2], [-71.1, -36.6], [-71.2, -38.5], [-71.8, -40.0], [-71.9, -42.0], [-71.7, -44.5], [-71.6, -46.5], [-72.3, -47.8], [-73.2, -49.3], [-72.3, -50.7], [-72.4, -51.7], [-71.9, -52.0], [-68.4, -52.3]],
    clCoast: [[-70.4, -18.35], [-70.2, -20.2], [-70.1, -21.5], [-70.5, -23.3], [-70.7, -25.4], [-70.9, -27.1], [-71.5, -28.5], [-71.3, -29.9], [-71.7, -30.9], [-71.5, -32.0], [-71.6, -33.0], [-72.0, -34.5], [-72.6, -35.5], [-73.2, -37.0], [-73.6, -37.7], [-73.3, -39.4], [-73.8, -40.5], [-73.8, -41.8], [-74.2, -42.8], [-73.8, -43.6], [-74.6, -45.0], [-75.6, -46.6], [-74.6, -47.8], [-75.5, -49.0], [-75.4, -50.5], [-74.8, -52.0], [-73.5, -53.2], [-71.9, -53.8], [-70.9, -53.5], [-70.9, -52.9], [-69.6, -52.5], [-68.4, -52.3]],
    // --- the south-east ---
    arCoast: [[-58.4, -33.9], [-58.4, -34.6], [-57.2, -35.5], [-57.3, -36.2], [-56.7, -36.9], [-57.5, -38.0], [-59.0, -38.7], [-61.5, -39.0], [-62.2, -38.8], [-62.1, -40.6], [-62.8, -41.0], [-65.0, -40.8], [-64.9, -42.2], [-63.6, -42.6], [-64.3, -42.9], [-65.0, -43.3], [-65.3, -44.9], [-67.5, -46.0], [-67.6, -46.6], [-65.8, -47.2], [-65.9, -47.9], [-67.6, -49.3], [-68.9, -50.3], [-69.2, -51.6], [-68.4, -52.3]],
    bArUy: [[-57.6, -30.2], [-58.2, -32.2], [-58.4, -33.9]],
    uyCoast: [[-53.4, -33.7], [-53.8, -34.4], [-54.9, -34.95], [-56.2, -34.9], [-57.8, -34.5], [-58.4, -33.9]],
    bUyBr: [[-57.6, -30.2], [-56.8, -30.1], [-56.0, -30.8], [-55.0, -31.3], [-54.0, -31.9], [-53.1, -32.7], [-53.4, -33.7]],
    bArBr: [[-54.6, -25.6], [-53.8, -25.9], [-53.7, -26.9], [-55.7, -28.3], [-57.6, -30.2]],
    bPyAr: [[-62.6, -22.2], [-61.0, -23.8], [-57.6, -25.3], [-58.6, -27.3], [-56.4, -27.5], [-55.6, -27.3], [-54.6, -25.6]],
    bPyBr: [[-58.2, -20.2], [-57.9, -22.1], [-55.7, -22.3], [-55.4, -23.9], [-54.3, -24.0], [-54.6, -25.6]]
  };
  // Tierra del Fuego is split between Chile and Argentina
  const TDF_CL = [[-68.6, -52.8], [-69.6, -52.85], [-70.4, -53.1], [-70.4, -53.7], [-70.0, -54.2], [-71.0, -54.3], [-70.3, -55.0], [-68.6, -54.9]];
  const TDF_AR = [[-68.6, -52.8], [-68.0, -53.3], [-67.6, -53.9], [-66.3, -54.5], [-65.2, -54.65], [-65.3, -54.95], [-66.8, -55.0], [-68.6, -54.9]];

  const SA_COUNTRIES = [
    { id: 've', es: 'Venezuela', names: ['Venezuela'], capital: 'Caracas', caps: ['Caracas'], capAt: [[-66.9, 10.5]], center: [-66.2, 7.4], spanish: true,
      ring: ['veCoast', '-bVeGy', '-bVeBr', '-bCoVe'] },
    { id: 'co', es: 'Colombia', names: ['Colombia'], capital: 'Bogotá', caps: ['Bogotá'], capAt: [[-74.1, 4.7]], center: [-73.4, 3.6], spanish: true,
      ring: ['coCarib', 'bCoVe', '-bCoBr', '-bCoPe', '-bCoEc', '-coPac', '-coPanama'] },
    { id: 'ec', es: 'Ecuador', names: ['Ecuador'], capital: 'Quito', caps: ['Quito'], capAt: [[-78.5, -0.2]], center: [-78.3, -1.5], spanish: true,
      ring: ['ecCoast', '-bEcPe', '-bCoEc'] },
    { id: 'pe', es: 'Perú', names: ['Perú', 'Peru'], capital: 'Lima', caps: ['Lima'], capAt: [[-77.0, -12.0]], center: [-75.4, -9.4], spanish: true,
      ring: ['peCoast', '-bPeCl', '-bPeBo', '-bPeBr', '-bCoPe', 'bEcPe'] },
    { id: 'bo', es: 'Bolivia', names: ['Bolivia'], capital: 'La Paz y Sucre', caps: ['La Paz', 'Sucre', 'La Paz y Sucre', 'Sucre y La Paz', 'La Paz, Sucre', 'Sucre, La Paz', 'La Paz and Sucre', 'Sucre and La Paz'],
      capAt: [[-68.1, -16.5], [-65.3, -19.0]], center: [-64.6, -16.9], spanish: true,
      note: 'Bolivia has two capitals: La Paz (seat of government) and Sucre (constitutional capital). Either one is accepted.',
      ring: ['bBoBr', 'bBoPy', 'bBoAr', 'bBoCl', '-bPeBo'] },
    { id: 'cl', es: 'Chile', names: ['Chile'], capital: 'Santiago', caps: ['Santiago', 'Santiago de Chile'], capAt: [[-70.7, -33.4]], center: [-70.9, -35.6], spanish: true,
      ring: ['clCoast', '-bClAr', 'bBoCl', 'bPeCl'], extra: [TDF_CL] },
    { id: 'ar', es: 'Argentina', names: ['Argentina'], capital: 'Buenos Aires', caps: ['Buenos Aires'], capAt: [[-58.4, -34.6]], center: [-64.8, -35.0], spanish: true,
      ring: ['-bBoAr', 'bPyAr', 'bArBr', 'bArUy', 'arCoast', '-bClAr'], extra: [TDF_AR] },
    { id: 'py', es: 'Paraguay', names: ['Paraguay'], capital: 'Asunción', caps: ['Asunción'], capAt: [[-57.6, -25.3]], center: [-58.4, -23.2], spanish: true,
      ring: ['-bBoPy', 'bPyBr', '-bPyAr'] },
    { id: 'uy', es: 'Uruguay', names: ['Uruguay'], capital: 'Montevideo', caps: ['Montevideo'], capAt: [[-56.2, -34.9]], center: [-56.0, -32.8], spanish: true,
      ring: ['uyCoast', '-bArUy', 'bUyBr'] },
    { id: 'br', es: 'Brasil', names: ['Brasil', 'Brazil'], capital: 'Brasilia', caps: ['Brasilia', 'Brasília'], capAt: [[-47.9, -15.8]], center: [-52.5, -9.5], spanish: false,
      note: 'Brazil speaks Portuguese, so it is not on your nationalities list.',
      ring: ['brCoast', '-bUyBr', '-bArBr', '-bPyBr', '-bBoBr', '-bPeBr', 'bCoBr', 'bVeBr', 'bGyBr', 'bSrBr', 'bGfBr'] },
    { id: 'gy', es: 'Guyana', names: ['Guyana'], capital: 'Georgetown', caps: ['Georgetown'], capAt: [[-58.2, 6.8]], center: [-58.9, 4.9], spanish: false,
      note: 'Guyana speaks English.',
      ring: ['gyCoast', 'bGySr', '-bGyBr', 'bVeGy'] },
    { id: 'sr', es: 'Surinam', names: ['Surinam', 'Suriname'], capital: 'Paramaribo', caps: ['Paramaribo'], capAt: [[-55.2, 5.8]], center: [-55.9, 4.0], spanish: false,
      note: 'Suriname speaks Dutch.',
      ring: ['srCoast', 'bSrGf', '-bSrBr', '-bGySr'] }
  ];
  // shown on the map for context, never asked: it is a territory of France, not a country
  const SA_TERRITORIES = [{ id: 'gf', es: 'Guayana Francesa', note: 'a territory of France, not a country', ring: ['gfCoast', '-bGfBr', '-bSrGf'] }];


  /* ---------- Central America ---------- */
  const CA_SEG = {
    // México's border with Guatemala and Belize
    bMxGt: [[-92.23, 14.54], [-92.15, 15.07], [-91.73, 16.07], [-90.44, 16.07], [-90.44, 16.41], [-91.0, 16.9], [-91.44, 17.25], [-90.98, 17.25], [-90.98, 17.82], [-89.15, 17.82]],
    bMxBz: [[-89.15, 17.82], [-88.85, 17.9], [-88.55, 18.3], [-88.3, 18.48]],
    mxEdge: [[-88.3, 18.48], [-88.0, 18.75], [-92.8, 18.75], [-92.8, 14.95], [-92.23, 14.54]],
    // Belize and Guatemala
    bzCoast: [[-88.3, 18.48], [-88.1, 18.15], [-88.2, 17.6], [-88.25, 17.1], [-88.35, 16.5], [-88.6, 16.2], [-88.9, 15.9]],
    bBzGt: [[-89.15, 17.82], [-89.15, 15.9], [-88.9, 15.9]],
    gtCarib: [[-88.9, 15.9], [-88.6, 15.7], [-88.2, 15.72]],
    bGtHn: [[-88.2, 15.72], [-88.7, 15.35], [-89.15, 15.07], [-89.2, 14.6], [-89.35, 14.42]],
    bGtSv: [[-89.35, 14.42], [-89.6, 14.2], [-90.1, 13.73]],
    gtPac: [[-90.1, 13.73], [-91.0, 13.95], [-91.8, 14.25], [-92.23, 14.54]],
    // El Salvador and Honduras
    bSvHn: [[-89.35, 14.42], [-88.8, 14.15], [-88.2, 13.95], [-87.75, 13.85], [-87.8, 13.4]],
    svCoast: [[-87.8, 13.4], [-87.9, 13.15], [-88.5, 13.2], [-89.3, 13.48], [-89.8, 13.52], [-90.1, 13.73]],
    hnCarib: [[-88.2, 15.72], [-87.6, 15.85], [-86.8, 15.78], [-86.0, 16.0], [-85.0, 15.95], [-84.3, 15.8], [-83.75, 15.3], [-83.15, 15.0]],
    bHnNi: [[-83.15, 15.0], [-83.9, 14.85], [-84.7, 14.7], [-85.2, 14.35], [-86.0, 14.05], [-86.7, 13.3], [-86.9, 13.25], [-87.3, 12.98]],
    hnFonseca: [[-87.3, 12.98], [-87.5, 13.2], [-87.8, 13.4]],
    // Nicaragua and Costa Rica
    niCarib: [[-83.15, 15.0], [-83.4, 14.4], [-83.2, 14.0], [-83.5, 13.0], [-83.55, 12.4], [-83.7, 11.6], [-83.65, 10.93]],
    bNiCr: [[-83.65, 10.93], [-84.2, 10.8], [-84.7, 11.08], [-85.6, 11.2], [-85.7, 11.08]],
    niPac: [[-85.7, 11.08], [-86.2, 11.6], [-86.7, 12.1], [-87.2, 12.5], [-87.67, 12.92], [-87.3, 12.98]],
    crCarib: [[-82.56, 9.57], [-83.03, 9.99], [-83.4, 10.4], [-83.65, 10.93]],
    crPac: [[-85.7, 11.08], [-85.9, 10.6], [-85.65, 9.9], [-85.1, 9.6], [-84.8, 10.0], [-84.6, 9.6], [-84.0, 9.3], [-83.6, 8.75], [-83.7, 8.4], [-83.3, 8.4], [-82.9, 8.03]],
    bCrPa: [[-82.9, 8.03], [-82.8, 8.4], [-82.95, 9.0], [-82.6, 9.5], [-82.56, 9.57]],
    // Panamá and the edge of Colombia
    paCarib: [[-82.56, 9.57], [-82.2, 9.3], [-81.6, 8.95], [-80.8, 8.9], [-79.9, 9.35], [-79.5, 9.6], [-78.5, 9.4], [-77.8, 8.8], [-77.4, 8.7]],
    bPaCo: [[-77.4, 8.7], [-77.2, 7.9], [-77.9, 7.2]],
    paPac: [[-77.9, 7.2], [-78.2, 7.6], [-78.4, 8.3], [-79.0, 8.8], [-79.5, 8.95], [-80.1, 8.6], [-80.5, 8.2], [-80.0, 7.5], [-80.4, 7.2], [-80.9, 7.6], [-81.2, 7.8], [-81.7, 8.1], [-82.3, 8.2], [-82.9, 8.03]],
    coEdge: [[-77.4, 8.7], [-76.8, 8.0], [-76.5, 8.35], [-76.5, 6.85], [-77.7, 6.85], [-77.9, 7.2]]
  };
  const CA_COUNTRIES = [
    { id: 'gt', es: 'Guatemala', names: ['Guatemala'], capital: 'Ciudad de Guatemala', caps: ['Ciudad de Guatemala', 'la Ciudad de Guatemala', 'Guatemala', 'Guatemala City'],
      capAt: [[-90.51, 14.63]], center: [-90.3, 15.6], spanish: true, ring: ['bMxGt', 'bBzGt', 'gtCarib', 'bGtHn', 'bGtSv', 'gtPac'] },
    { id: 'bz', es: 'Belice', names: ['Belice', 'Belize'], capital: 'Belmopán', caps: ['Belmopán'], capAt: [[-88.77, 17.25]], center: [-88.7, 16.9], spanish: false,
      note: 'Belize speaks English, so it is not on your nationalities list. Its capital is Belmopán, not Belize City.', ring: ['bzCoast', '-bBzGt', 'bMxBz'] },
    { id: 'sv', es: 'El Salvador', names: ['El Salvador', 'Salvador'], capital: 'San Salvador', caps: ['San Salvador'], capAt: [[-89.19, 13.69]], center: [-88.85, 13.78], spanish: true,
      ring: ['bSvHn', 'svCoast', '-bGtSv'] },
    { id: 'hn', es: 'Honduras', names: ['Honduras'], capital: 'Tegucigalpa', caps: ['Tegucigalpa'], capAt: [[-87.21, 14.07]], center: [-86.6, 14.85], spanish: true,
      ring: ['hnCarib', 'bHnNi', 'hnFonseca', '-bSvHn', '-bGtHn'] },
    { id: 'ni', es: 'Nicaragua', names: ['Nicaragua'], capital: 'Managua', caps: ['Managua'], capAt: [[-86.25, 12.13]], center: [-85.0, 12.9], spanish: true,
      ring: ['niCarib', 'bNiCr', 'niPac', '-bHnNi'] },
    { id: 'cr', es: 'Costa Rica', names: ['Costa Rica'], capital: 'San José', caps: ['San José'], capAt: [[-84.08, 9.93]], center: [-84.2, 10.2], spanish: true,
      ring: ['crCarib', 'bNiCr', 'crPac', 'bCrPa'] },
    { id: 'pa', es: 'Panamá', names: ['Panamá'], capital: 'Ciudad de Panamá', caps: ['Ciudad de Panamá', 'la Ciudad de Panamá', 'Panamá', 'Panama City'],
      capAt: [[-79.52, 9.03]], center: [-80.6, 8.55], spanish: true, ring: ['paCarib', 'bPaCo', 'paPac', 'bCrPa'] }
  ];
  const CA_TERRITORIES = [
    { id: 'mx', es: 'México', note: 'part of North America, not on this test', ring: ['bMxGt', 'bMxBz', 'mxEdge'] },
    { id: 'co', es: 'Colombia', note: 'part of South America', ring: ['-bPaCo', 'coEdge'] }
  ];

  /* ---------- shared builder ---------- */
  function region(def) {
    const SEG = def.seg, project = def.project;
    function ringPoints(ring) {
      let pts = [];
      ring.forEach(function (name) {
        const rev = name[0] === '-';
        const seg = SEG[rev ? name.slice(1) : name];
        if (!seg) throw new Error('map: unknown segment ' + name);
        const part = rev ? seg.slice().reverse() : seg;
        // consecutive segments share their end point: skip the duplicate
        pts = pts.concat(pts.length && pts[pts.length - 1][0] === part[0][0] && pts[pts.length - 1][1] === part[0][1] ? part.slice(1) : part);
      });
      return pts;
    }
    // a map with an inset draws some countries at their own scale
    const projOf = c => (def.projectOf ? def.projectOf(c) : project);
    const toPath = (pts, pr) => 'M' + pts.map(p => pr(p).join(' ')).join('L') + 'Z';
    const pathFor = c => toPath(ringPoints(c.ring), projOf(c)) + (c.extra || []).map(r => toPath(r, projOf(c))).join('');
    return {
      id: def.id, name: def.name, en: def.en, W: def.W, H: def.H, project, wide: !!def.wide, insets: def.insets || [], hit: def.hit,
      countries: def.countries.map(c => Object.assign({ capNames: [c.capital] }, c, { d: pathFor(c), at: projOf(c)(c.center), capXY: c.capAt.map(projOf(c)) })),
      territories: def.territories.map(t => Object.assign({}, t, { d: pathFor(t) })),
      // used by tools/validate.js: every ring must close on itself through shared end points
      check() {
        const bad = [];
        def.countries.concat(def.territories).forEach(function (c) {
          for (let i = 0; i < c.ring.length; i++) {
            const a = c.ring[i], b = c.ring[(i + 1) % c.ring.length];
            const segA = SEG[a.replace('-', '')], segB = SEG[b.replace('-', '')];
            if (!segA || !segB) { bad.push(c.id + ': unknown segment near ' + a); continue; }
            const endA = a[0] === '-' ? segA[0] : segA[segA.length - 1];
            const startB = b[0] === '-' ? segB[segB.length - 1] : segB[0];
            if (endA[0] !== startB[0] || endA[1] !== startB[1]) bad.push(c.id + ': ' + a + ' does not meet ' + b);
          }
        });
        return bad;
      }
    };
  }

  // Bolivia's two capitals are separate dots, so "find the capital" names one of them
  SA_COUNTRIES.find(c => c.id === 'bo').capNames = ['La Paz', 'Sucre'];

  RP.maps = {
    sa: region({ id: 'sa', name: 'América del Sur', en: 'South America', W: 460, H: 692, hit: 20, seg: SA_SEG, countries: SA_COUNTRIES, territories: SA_TERRITORIES,
      project: p => [Math.round((p[0] + 82.5) * 9.4 * 10) / 10, Math.round((13.2 - p[1]) * 10 * 10) / 10] }),
    ca: region({ id: 'ca', name: 'Centroamérica', en: 'Central America', W: 635, H: 476, hit: 26, wide: true, seg: CA_SEG, countries: CA_COUNTRIES, territories: CA_TERRITORIES,
      project: p => [Math.round((p[0] + 92.8) * 38.96 * 10) / 10, Math.round((18.75 - p[1]) * 40 * 10) / 10] })
  };
  // every country on both maps at once. South America is drawn at 8 px a degree; Central America
  // would be too small to tap at that scale, so it sits in a box in the top-left corner at twice
  // that, the way an atlas shows it. The two border sets share no segment names.
  const ALL_SEG = Object.assign({}, SA_SEG, CA_SEG);
  const CA_IDS = CA_COUNTRIES.map(c => c.id).concat(['mx']);
  const allSA = p => [Math.round((255 + (p[0] + 82.5) * 8) * 10) / 10, Math.round((4 + (13.2 - p[1]) * 8) * 10) / 10];
  const allCA = p => [Math.round((6 + (p[0] + 92.8) * 15.6) * 10) / 10, Math.round((6 + (18.75 - p[1]) * 15.6) * 10) / 10];
  RP.maps.all = region({ id: 'all', name: 'Todos los países', en: 'South and Central America', W: 650, H: 562, hit: 16, wide: true, seg: ALL_SEG,
    countries: CA_COUNTRIES.concat(SA_COUNTRIES), territories: CA_TERRITORIES.filter(t => t.id === 'mx').concat(SA_TERRITORIES),
    project: allSA, projectOf: c => (CA_IDS.indexOf(c.id) >= 0 ? allCA : allSA),
    insets: [{ x: 6, y: 6, w: Math.round(15.8 * 15.6), h: Math.round(11.8 * 15.6), label: 'Centroamérica (enlarged)' }] });
  RP.maps.all.countries.find(c => c.id === 'bo').capNames = ['La Paz', 'Sucre'];
  RP.mapData = RP.maps.sa;
})(window.RP);
