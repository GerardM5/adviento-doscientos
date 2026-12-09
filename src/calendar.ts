export type AdventDay = {
  day: number;
  weekday: string;
  title: string;
  message: string;
  color: string;
  symbol: string;
};

export const adventDays: AdventDay[] = [
  { day: 1, weekday: 'Martes', title: 'Noche de sushi', message: 'Una cena rica para empezar diciembre juntos.', color: 'sage', symbol: '🍣' },
  { day: 2, weekday: 'Miércoles', title: 'Chocolate', message: 'Un pequeño capricho dulce para compartir.', color: 'rose', symbol: '🍫' },
  { day: 3, weekday: 'Jueves', title: 'Ramo de flores', message: 'Un ramo preparado con mucho cariño.', color: 'cream', symbol: '🌹' },
  { day: 4, weekday: 'Viernes', title: 'Ir al cine', message: 'Una sesión de cine para disfrutar juntos.', color: 'gold', symbol: '🎬' },
  { day: 5, weekday: 'Sábado', title: 'Excursión a la montaña con picnic', message: 'Un día al aire libre, con vistas bonitas y algo rico para comer.', color: 'blue', symbol: '🏔️' },
  { day: 6, weekday: 'Domingo', title: 'Noche de peli, pizza y manta', message: 'Plan casero para una noche de película perfecta.', color: 'sage', symbol: '🍿' },
  { day: 7, weekday: 'Lunes', title: 'Bolos', message: 'Una partida para ver quién consigue más plenos.', color: 'rose', symbol: '🎳' },
  { day: 8, weekday: 'Martes', title: 'Excursión sorpresa a un pueblo bonito', message: 'Preparaos para descubrir un rincón especial.', color: 'cream', symbol: '🚗' },
  { day: 9, weekday: 'Miércoles', title: 'Masaje de 30 mins al llegar de trabajar', message: 'Un masaje para relajarte al terminar tu jornada.', color: 'gold', symbol: '💆' },
  { day: 10, weekday: 'Jueves', title: 'Sorpresa al llegar a casa', message: 'Una sorpresa te espera cuando llegues a casa.', color: 'blue', symbol: '🎁' },
  { day: 11, weekday: 'Viernes', title: 'Cena romántica en un restaurante', message: 'Una cena especial para disfrutar sin prisas.', color: 'sage', symbol: '🍽️' },
  { day: 12, weekday: 'Sábado', title: 'Preparar pizzas caseras juntos', message: 'Elegid los ingredientes y cread vuestra pizza favorita.', color: 'rose', symbol: '🍕' },
  { day: 13, weekday: 'Domingo', title: 'Desayuno en la cama', message: 'Un desayuno rico para empezar el día con calma.', color: 'cream', symbol: '🥞' },
  { day: 14, weekday: 'Lunes', title: 'Masaje de 30 minutos', message: 'Treinta minutos para relajarse y desconectar.', color: 'gold', symbol: '💆' },
  { day: 15, weekday: 'Martes', title: 'Noche de juegos de mesa y picoteo', message: 'Elegid un juego y preparad algo rico para picar.', color: 'blue', symbol: '🎲' },
  { day: 16, weekday: 'Miércoles', title: 'Fotografía enmarcada con dedicatoria', message: 'Un recuerdo bonito para tener siempre cerca.', color: 'sage', symbol: '📸' },
  { day: 17, weekday: 'Jueves', title: 'Spa en casa con velas y música', message: 'Un rato de relax preparado en casa.', color: 'rose', symbol: '🛁' },
  { day: 18, weekday: 'Viernes', title: 'Cena de tres platos cocinada por mí', message: 'Una cena especial, hecha en casa y con mucho cariño.', color: 'cream', symbol: '🕯️' },
  { day: 19, weekday: 'Sábado', title: 'Circuito termal o jacuzzi privado', message: 'Un plan relajante para disfrutar y desconectar.', color: 'gold', symbol: '🧖' },
  { day: 20, weekday: 'Domingo', title: 'Pendiente', message: 'El plan se revelará más adelante.', color: 'blue', symbol: '⏳' },
  { day: 21, weekday: 'Lunes', title: 'Pendiente', message: 'El plan se revelará más adelante.', color: 'sage', symbol: '⏳' },
  { day: 22, weekday: 'Martes', title: 'Pijama calentito y celebración de las vacaciones', message: 'Estrenad el pijama y dad la bienvenida a las vacaciones.', color: 'rose', symbol: '🧸' },
  { day: 23, weekday: 'Miércoles', title: 'Patinaje sobre hielo y comida fuera', message: 'Una salida para patinar y después comer algo rico.', color: 'cream', symbol: '⛸️' },
  { day: 24, weekday: 'Jueves', title: 'Escapada romántica de fin de semana', message: 'Una escapada especial para celebrar la Navidad juntos.', color: 'gold', symbol: '🎁' },
];

export function getUnlockedDay(date: Date): number {
  if (date.getMonth() !== 11) return date.getMonth() > 11 ? 24 : 0;
  return Math.min(24, Math.max(0, date.getDate()));
}

export function getStorageKey(year: number): string {
  return `adviento-doscientos-opened-${year}`;
}
