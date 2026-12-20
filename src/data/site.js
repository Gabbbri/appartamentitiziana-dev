export const homes = [
  { name: 'Casa Tiziana', street: 'Via Blanchette 3', locality: 'Carciato', town: 'Dimaro Folgarida' },
  { name: 'Casa Marco', street: 'Arnago 11/A', locality: 'Arnago', town: 'Malé' },
];

export const site = {
  name: 'Appartamenti Tiziana',
  property: homes[0].name,
  phoneDisplay: '+39 342 074 6693',
  phoneHref: '+393420746693',
  whatsapp: '393420746693',
  email: 'info.appartamentitiziana@gmail.com',
  maps: 'https://maps.app.goo.gl/wory6CLtPR8x2Ac19',
  location: 'Carciato, Dimaro Folgarida · Val di Sole · Trentino',
  addressShort: `${homes[0].street}, ${homes[0].locality} · ${homes[0].town} (TN)`,
  coordinates: { lat: 46.324029, lng: 10.8827959 },
};

export const apartmentFeatures = [
  ['5', 'ospiti'],
  ['80 m²', 'di spazio'],
  ['Parcheggio', 'privato'],
  ['Pet friendly', 'animali benvenuti'],
];


export function whatsappUrl(message = 'Ciao! Vorrei informazioni su Casa Tiziana.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function vacationRentalSchema(url, description) {
  const images = [
    'Esterno1', 'Esterno2', 'Soggiorno1', 'Soggiorno2', 'Cucina1',
    'CameraMatrim1', 'CameraCastello1', 'CameraSingola1', 'Bagno1', 'Paese',
  ].map((name) => `https://www.appartamentitiziana.it/photos/Carciato/webp/${name}-1520.webp`);

  return {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    additionalType: 'Apartment',
    identifier: 'casa-tiziana-carciato',
    name: site.property,
    url,
    description,
    telephone: site.phoneHref,
    email: site.email,
    latitude: site.coordinates.lat,
    longitude: site.coordinates.lng,
    address: {
      '@type': 'PostalAddress',
      streetAddress: homes[0].street,
      addressLocality: homes[0].town,
      addressRegion: 'Trentino-Alto Adige',
      postalCode: '38025',
      addressCountry: 'IT',
    },
    image: images,
    containsPlace: {
      '@type': 'Accommodation',
      additionalType: 'EntirePlace',
      occupancy: { '@type': 'QuantitativeValue', value: 5 },
      floorSize: { '@type': 'QuantitativeValue', value: 80, unitCode: 'MTK' },
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 1,
      petsAllowed: true,
      bed: [
        { '@type': 'BedDetails', numberOfBeds: 1, typeOfBed: 'Double' },
        { '@type': 'BedDetails', numberOfBeds: 3, typeOfBed: 'Single' },
      ],
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'kitchen', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'balcony', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'petsAllowed', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'parkingType', value: 'Free' },
      ],
    },
  };
}

export function guideWhatsApp(lang) {
  return whatsappUrl({
    it: 'Ciao! Ci dai un consiglio per organizzare una giornata in Val di Sole?',
    en: 'Hi! Could you help us plan a day in Val di Sole?',
    de: 'Hallo! Habt ihr einen Tipp für einen Tagesausflug im Val di Sole?',
  }[lang]);
}
