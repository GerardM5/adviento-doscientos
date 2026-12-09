export type AdventDay = {
  day: number;
  title: string;
  message: string;
  prompt: string;
  color: string;
  symbol: string;
};

export const adventDays: AdventDay[] = [
  { day: 1, title: 'Un comienzo bonito', message: 'Diciembre ya está aquí. No hace falta tenerlo todo preparado para empezar a disfrutarlo.', prompt: 'Elige una canción que te ponga en modo Navidad.', color: 'sage', symbol: '✳' },
  { day: 2, title: 'Pausa para ti', message: 'Hoy también cuenta bajar un poco el ritmo y respirar hondo.', prompt: 'Regálate cinco minutos sin mirar el móvil.', color: 'rose', symbol: '✿' },
  { day: 3, title: 'Un mensaje inesperado', message: 'A veces, un “me he acordado de ti” puede iluminar todo el día.', prompt: 'Escribe a alguien a quien hace tiempo que no saludas.', color: 'cream', symbol: '♡' },
  { day: 4, title: 'Pequeños placeres', message: 'Las cosas sencillas también merecen su propio momento especial.', prompt: 'Prepara tu bebida caliente favorita y disfrútala despacio.', color: 'gold', symbol: '☼' },
  { day: 5, title: 'La banda sonora', message: 'Que una buena canción te encuentre justo cuando la necesitas.', prompt: 'Añade una canción alegre a tu lista de diciembre.', color: 'blue', symbol: '♫' },
  { day: 6, title: 'Compartir es bonito', message: 'Lo que se comparte con cariño siempre sabe un poquito mejor.', prompt: 'Comparte algo rico con alguien hoy.', color: 'sage', symbol: '❋' },
  { day: 7, title: 'Un poco de aire', message: 'A veces, cambiar de paisaje es todo lo que hace falta.', prompt: 'Da un paseo corto y fíjate en algo que normalmente pasa desapercibido.', color: 'rose', symbol: '↗' },
  { day: 8, title: 'Hecho con cariño', message: 'No tiene que ser perfecto. Con que esté hecho con cariño, basta.', prompt: 'Haz algo con tus manos: cocina, dibuja o escribe una nota.', color: 'cream', symbol: '✳' },
  { day: 9, title: 'Una luz encendida', message: 'Hasta los días más normales tienen algún detalle que merece la pena.', prompt: 'Enciende una vela o pon una luz cálida al llegar a casa.', color: 'gold', symbol: '✦' },
  { day: 10, title: 'Gracias por estar', message: 'Hay personas que hacen que todo se sienta un poquito más fácil.', prompt: 'Dile gracias a alguien por algo concreto.', color: 'blue', symbol: '♡' },
  { day: 11, title: 'Un clásico de invierno', message: 'Hay rituales que vuelven cada año y se sienten como volver a casa.', prompt: 'Vuelve a ver una película que te haga sentir bien.', color: 'sage', symbol: '✿' },
  { day: 12, title: 'Tu rincón favorito', message: 'Un espacio pequeño también puede convertirse en refugio.', prompt: 'Deja un rincón un poco más acogedor que ayer.', color: 'rose', symbol: '⌂' },
  { day: 13, title: 'Algo que te hace reír', message: 'La risa también merece un hueco en la agenda.', prompt: 'Busca un vídeo, recuerdo o chiste que te haga reír.', color: 'cream', symbol: '☺' },
  { day: 14, title: 'Menos prisa', message: 'No todos los días tienen que ser productivos para ser buenos.', prompt: 'Haz una cosa de hoy sin correr.', color: 'gold', symbol: '◷' },
  { day: 15, title: 'Un pequeño detalle', message: 'Los regalos más bonitos no siempre vienen envueltos.', prompt: 'Ten un detalle amable con alguien, sin motivo especial.', color: 'blue', symbol: '✳' },
  { day: 16, title: 'Una receta compartida', message: 'Las recetas también guardan historias y recuerdos.', prompt: 'Pide a alguien su receta favorita o comparte la tuya.', color: 'sage', symbol: '♡' },
  { day: 17, title: 'A tu manera', message: 'Tus tradiciones pueden ser las que tú decidas.', prompt: 'Inventa un pequeño ritual para repetir cada diciembre.', color: 'rose', symbol: '✿' },
  { day: 18, title: 'Mirar alrededor', message: 'Lo extraordinario a veces está en lo que vemos todos los días.', prompt: 'Haz una foto de algo cotidiano que hoy te parezca bonito.', color: 'cream', symbol: '⌖' },
  { day: 19, title: 'Un rato sin planes', message: 'Dejar un hueco libre también es una buena forma de cuidarse.', prompt: 'Reserva un rato para no hacer nada en concreto.', color: 'gold', symbol: '☼' },
  { day: 20, title: 'Vuelve a jugar', message: 'La curiosidad no tiene edad ni necesita una razón.', prompt: 'Haz algo solo porque te divierte.', color: 'blue', symbol: '✦' },
  { day: 21, title: 'El día más corto', message: 'Desde hoy, la luz empieza poco a poco a volver.', prompt: 'Busca un ratito de luz natural para recargar energía.', color: 'sage', symbol: '☼' },
  { day: 22, title: 'Agradecer lo pequeño', message: 'Un buen día no siempre hace ruido. A veces se compone de detalles.', prompt: 'Piensa en tres cosas pequeñas que hoy hayan ido bien.', color: 'rose', symbol: '❋' },
  { day: 23, title: 'Ya casi está', message: 'No hace falta que todo salga según el plan para que sea especial.', prompt: 'Suelta una expectativa y quédate con lo que sí tienes.', color: 'cream', symbol: '♡' },
  { day: 24, title: 'Feliz noche', message: 'Ojalá hoy encuentres un momento para disfrutar de quienes y de lo que tienes cerca.', prompt: 'Celebra a tu manera. Eso es más que suficiente.', color: 'gold', symbol: '✦' },
];

export function getUnlockedDay(date: Date): number {
  if (date.getMonth() !== 11) return date.getMonth() > 11 ? 24 : 0;
  return Math.min(24, Math.max(0, date.getDate()));
}

export function getStorageKey(year: number): string {
  return `adviento-doscientos-opened-${year}`;
}
