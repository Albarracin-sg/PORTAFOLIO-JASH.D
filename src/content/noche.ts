export const nocheVideos: string[] = [
  '/videos/noche/C0010.MP4',
  '/videos/noche/C0021.MP4',
  '/videos/noche/C0023.MP4',
  '/videos/noche/Fragmentado (2017) Batalla contra la Bestia [Español Latino].mp4',
  '/videos/noche/IMG_3283-1.MOV',
  '/videos/noche/preview.mp4',
];

export const nocheExperimental = [
  {
    title: 'Fragmentado',
    text: `El cuerpo se rompe en mil pedazos
Y cada pedazo baila solo
Sin coreografía
Sin sentido
Sin permiso

La bestia despierta
Y no sé si domestica o devora
Solo sé que se mueve
Y que su sombra es más real que yo.`,
  },
  {
    title: 'Batalla contra la Bestia',
    text: `No sé quién pelea
Si yo contra ella
O ella contra mí
O si somos la misma cosa
Forcejeando en el espejo

La bestia no es mala
Solo tiene hambre
Y yo no sé qué darle
Porque todo lo que tengo
Es este cuerpo
Que ya no sé si es mío.`,
  },
  {
    title: 'Carne y Pausa',
    text: `Pulso
Carne
Pausa

El latido antes del silencio
El temblor antes del grito
El vacío antes del próximo movimiento

No hay obra
Solo el intervalo
Entre lo que fui
Y lo que aún no sé que soy.`,
  },
];

export interface NocheObraSlide {
  video: string;
  title: string;
  text: string;
}

export const nocheObraSlides: NocheObraSlide[] = [
  {
    video: '/videos/noche/C0010.MP4',
    title: 'EL CUERPO',
    text: 'Cada pedazo baila solo\nSin coreografía\nSin permiso',
  },
  {
    video: '/videos/noche/C0021.MP4',
    title: 'LA BESTIA',
    text: 'No sé quién pelea\nSi yo contra ella\nO ella contra mí',
  },
  {
    video: '/videos/noche/C0023.MP4',
    title: 'CARNE Y PAUSA',
    text: 'El latido antes del silencio\nEl temblor antes del grito',
  },
  {
    video: '/videos/noche/Fragmentado (2017) Batalla contra la Bestia [Español Latino].mp4',
    title: 'FRAGMENTADO',
    text: 'El cuerpo se rompe en mil pedazos\nY cada pedazo baila solo\nSin coreografía\nSin sentido',
  },
  {
    video: '/videos/noche/IMG_3283-1.MOV',
    title: 'SOMBRA',
    text: 'La bestia despierta\nY su sombra\nEs más real que yo',
  },
  {
    video: '/videos/noche/preview.mp4',
    title: 'SILENCIO',
    text: 'No hay obra\nSolo el intervalo\nEntre lo que fui\ny lo que aún no sé que soy',
  },
];

export const nocheQuotes = {
  hesse: {
    text: '"El pájaro rompe el cascarón. El cascarón es el mundo. Quien quiera nacer, tiene que destruir un mundo."',
    author: '— Hermann Hesse (Demian)',
  },
  banksy: {
    text: '"El arte debería consolar a los perturbados y perturbar a los acomodados"',
    author: 'Banksy',
  },
  manifesto:
    'Otorgándole orden al caos y voz al silencio.',
  tagline: 'Danza • Psicología • Música',
};
