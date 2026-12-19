// Catálogo de respaldo:
const DESTINOS = {
  madrid: {
    id: 'madrid',
    ciudad: 'Madrid',
    pais: 'España',
    paisApi: 'Spain',
    cca2: 'es',
    wiki: 'Madrid',
    imagen: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Madrid.jpg',
    intro: 'Historia, arquitectura y cultura en uno de los destinos más visitados de Europa.',
    sobre: 'Descubre la historia y los espacios monumentales de Madrid.'
  },
  
  cartagena: {
    id: 'cartagena',
    ciudad: 'Cartagena',
    pais: 'Colombia',
    paisApi: 'Colombia',
    cca2: 'co',
    wiki: 'Cartagena de Indias',
    imagen: 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Cartagena.jpg',
    intro: 'Calles coloridas, arquitectura colonial y paisajes junto al mar Caribe.',
    sobre: 'Una ciudad amurallada con mucha historia frente al mar.'
  },
  
  paris: {
    id: 'paris',
    ciudad: 'París',
    pais: 'Francia',
    paisApi: 'France',
    cca2: 'fr',
    wiki: 'París',
    imagen: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Paris.jpg',
    intro: 'Una ciudad icónica con museos, monumentos y cafés encantadores.',
    sobre: 'Arte, gastronomía y monumentos reconocidos en todo el mundo.'
  },
  
  roma: {
    id: 'roma',
    ciudad: 'Roma',
    pais: 'Italia',
    paisApi: 'Italy',
    cca2: 'it',
    wiki: 'Roma',
    imagen: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Roma.jpg',
    intro: 'Ruinas antiguas, plazas y una tradición gastronómica reconocida.',
    sobre: 'Una ciudad donde la historia antigua convive con la vida moderna.'
  },
  
  'ciudad-de-mexico': {
    id: 'ciudad-de-mexico',
    ciudad: 'Ciudad de México',
    pais: 'México',
    paisApi: 'Mexico',
    cca2: 'mx',
    wiki: 'Ciudad de México',
    imagen: 'https://images.unsplash.com/photo-1518659526054-190340b32735?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Mexico.jpg',
    intro: 'Museos, barrios llenos de vida y una gastronomía diversa.',
    sobre: 'Una capital enorme con cultura, museos y sabores únicos.'
  },
  
  tokio: {
    id: 'tokio',
    ciudad: 'Tokio',
    pais: 'Japón',
    paisApi: 'Japan',
    cca2: 'jp',
    wiki: 'Tokio',
    imagen: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Tokio.jpg',
    intro: 'Una combinación fascinante de cultura, diseño y vida urbana.',
    sobre: 'Tradición y tecnología conviven en una de las ciudades más grandes del mundo.'
  },
  
   moscu: {
    id: 'moscu',
    ciudad: 'Moscú',
    pais: 'Rusia',
    paisApi: 'Russia',
    cca2: 'ru',
    wiki: 'Moscú',
    imagen: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Moscu.jpg',
    intro: 'Catedrales históricas, plazas monumentales y una rica herencia cultural.',
    sobre: 'Explora la Plaza Roja, el Kremlin y la arquitectura única de la capital rusa.'
  },
  
  'rio-de-janeiro' : {
    id: 'rio-de-janeiro',
    ciudad: 'Río de Janeiro',
    pais: 'Brasil',
    paisApi: 'Brazil',
    cca2: 'br',
    wiki: 'Río de Janeiro',
    imagen: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Brasil.jpg',
    intro: 'Playas famosas, montañas verdes y el ritmo vibrante de Sudamérica.',
    sobre: 'Conoce el Cristo Redentor, Copacabana y los paisajes naturales de Río. Información esencial organizada para tu próximo viaje.'
  },
  
  toronto: {
    id: 'toronto',
    ciudad: 'Toronto',
    pais: 'Canadá',
    paisApi: 'Canada',
    cca2: 'ca',
    wiki: 'Toronto',
    imagen: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/Toronto.jpg',
    intro: 'Modernidad, diversidad cultural y vistas impresionantes junto al lago Ontario.',
    sobre: 'Descubre la Torre CN, sus barrios multiculturales y su cercanía a las Cataratas del Niágara.'
  },
  
  londres: {
    id: 'londres',
    ciudad: 'Londres',
    pais: 'Reino Unido',
    paisApi: 'United Kingdom',
    cca2: 'gb',
    wiki: 'Londres',
    imagen: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85',
    imagenRespaldo: '../img/cards/londres.jpg',
    intro: 'Historia real, museos gratuitos y arquitectura moderna a orillas del Támesis.',
    sobre: 'Recorre el Big Ben, el Puente de la Torre y los parques reales en una de las capitales más influyentes del mundo.'
  }

};
