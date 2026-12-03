// Spanish instructions from hasaneyldrm/exercises-dataset (MIT), matched by movement.
// Only exercises with a confident match have an entry; the rest show nothing.
export interface ExerciseInstructions {
  instructions: string;
  steps: string[];
}

export const EXERCISE_INSTRUCTIONS: Record<string, ExerciseInstructions> = {
  "archer-push-up": {
    "instructions": "Comienza en posición de flexión de brazos con las manos un poco más separadas que el ancho de los hombros. Extiende un brazo hacia el lado, paralelo al suelo. Baja el cuerpo flexionando los codos, manteniendo la espalda recta y el core activado. Empuja hacia arriba para volver a la posición inicial. Repite del otro lado, extendiendo el brazo opuesto hacia el lado. Continúa alternando lados durante el número de repeticiones deseado.",
    "steps": [
      "Comienza en posición de flexión de brazos con las manos un poco más separadas que el ancho de los hombros.",
      "Extiende un brazo hacia el lado, paralelo al suelo.",
      "Baja el cuerpo flexionando los codos, manteniendo la espalda recta y el core activado.",
      "Empuja hacia arriba para volver a la posición inicial.",
      "Repite del otro lado, extendiendo el brazo opuesto hacia el lado.",
      "Continúa alternando lados durante el número de repeticiones deseado."
    ]
  },
  "arnold-press": {
    "instructions": "Siéntate en un banco con respaldo y sujeta una mancuerna en cada mano a la altura del hombro, con las palmas hacia tu cuerpo y los codos flexionados. Empuja las mancuernas hacia arriba hasta que los brazos estén completamente extendidos y las palmas miren hacia adelante. Rota las muñecas mientras levantas, de modo que las palmas miren hacia adelante en la parte alta del movimiento. Haz una pausa breve en la parte alta, luego baja lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Siéntate en un banco con respaldo y sujeta una mancuerna en cada mano a la altura del hombro, con las palmas hacia tu cuerpo y los codos flexionados.",
      "Empuja las mancuernas hacia arriba hasta que los brazos estén completamente extendidos y las palmas miren hacia adelante.",
      "Rota las muñecas mientras levantas, de modo que las palmas miren hacia adelante en la parte alta del movimiento.",
      "Haz una pausa breve en la parte alta, luego baja lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "assisted-chin-up": {
    "instructions": "Ajusta la máquina de palanca al nivel de resistencia deseado. Sube a la plataforma para los pies y agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros. Cuélgate con los brazos completamente extendidos, manteniendo el cuerpo recto. Activa los músculos de la espalda y tira del cuerpo hacia arriba en dirección a las asas, liderando con el pecho. Continúa subiendo hasta que la barbilla quede por encima de las agarraderas. Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina de palanca al nivel de resistencia deseado.",
      "Sube a la plataforma para los pies y agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros.",
      "Cuélgate con los brazos completamente extendidos, manteniendo el cuerpo recto.",
      "Activa los músculos de la espalda y tira del cuerpo hacia arriba en dirección a las asas, liderando con el pecho.",
      "Continúa subiendo hasta que la barbilla quede por encima de las agarraderas.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "assisted-pull-up": {
    "instructions": "Ajusta la máquina a los valores de peso y altura deseados. Agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros. Cuélgate con los brazos completamente extendidos y los pies sin tocar el suelo. Activa los músculos de la espalda y lleva el cuerpo hacia arriba hacia las agarraderas, manteniendo los codos cerca del cuerpo. Continúa subiendo hasta que la barbilla quede por encima de las agarraderas. Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina a los valores de peso y altura deseados.",
      "Agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros.",
      "Cuélgate con los brazos completamente extendidos y los pies sin tocar el suelo.",
      "Activa los músculos de la espalda y lleva el cuerpo hacia arriba hacia las agarraderas, manteniendo los codos cerca del cuerpo.",
      "Continúa subiendo hasta que la barbilla quede por encima de las agarraderas.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "banded-seated-hip-abduction": {
    "instructions": "Siéntate en una silla o banco con la espalda recta y los pies apoyados en el suelo. Envuelve la banda elástica alrededor de los muslos, justo por encima de las rodillas. Coloca las manos en los lados de la silla o el banco para mayor apoyo. Activa los abductores (los músculos externos del muslo) y empuja lentamente las rodillas hacia afuera, contra la resistencia de la banda. Haz una pausa al final del movimiento y luego junta lentamente las rodillas de nuevo. Repite el número de repeticiones deseado.",
    "steps": [
      "Siéntate en una silla o banco con la espalda recta y los pies apoyados en el suelo.",
      "Envuelve la banda elástica alrededor de los muslos, justo por encima de las rodillas.",
      "Coloca las manos en los lados de la silla o el banco para mayor apoyo.",
      "Activa los abductores (los músculos externos del muslo) y empuja lentamente las rodillas hacia afuera, contra la resistencia de la banda.",
      "Haz una pausa al final del movimiento y luego junta lentamente las rodillas de nuevo.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "barbell-glute-bridge": {
    "instructions": "Empieza tumbado boca arriba en el suelo con las rodillas flexionadas y los pies planos sobre el suelo. Coloca una barra sobre las caderas, sujetándola con firmeza con ambas manos. Activa los glúteos y el core, luego levanta las caderas del suelo hasta que el cuerpo forme una línea recta desde las rodillas hasta los hombros. Haz una pausa breve en la parte alta, apretando los glúteos. Baja lentamente las caderas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Empieza tumbado boca arriba en el suelo con las rodillas flexionadas y los pies planos sobre el suelo.",
      "Coloca una barra sobre las caderas, sujetándola con firmeza con ambas manos.",
      "Activa los glúteos y el core, luego levanta las caderas del suelo hasta que el cuerpo forme una línea recta desde las rodillas hasta los hombros.",
      "Haz una pausa breve en la parte alta, apretando los glúteos.",
      "Baja lentamente las caderas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "bear-crawl": {
    "instructions": "Comienza apoyado sobre manos y rodillas, con las manos justo debajo de los hombros y las rodillas justo debajo de las caderas. Levanta las rodillas ligeramente del suelo, manteniendo la espalda plana y el core activado. Mueve la mano derecha y el pie izquierdo hacia adelante simultáneamente, seguido de la mano izquierda y el pie derecho. Continúa avanzando a gatas, alternando los movimientos de manos y pies. Mantén un ritmo constante y el core firme durante todo el ejercicio. Continúa durante la distancia o el tiempo deseado.",
    "steps": [
      "Comienza apoyado sobre manos y rodillas, con las manos justo debajo de los hombros y las rodillas justo debajo de las caderas.",
      "Levanta las rodillas ligeramente del suelo, manteniendo la espalda plana y el core activado.",
      "Mueve la mano derecha y el pie izquierdo hacia adelante simultáneamente, seguido de la mano izquierda y el pie derecho.",
      "Continúa avanzando a gatas, alternando los movimientos de manos y pies.",
      "Mantén un ritmo constante y el core firme durante todo el ejercicio.",
      "Continúa durante la distancia o el tiempo deseado."
    ]
  },
  "bench-press": {
    "instructions": "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco. Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros. Levanta la barra del soporte y sostenla directamente sobre el pecho con los brazos completamente extendidos. Baja la barra lentamente hacia el pecho, manteniendo los codos pegados al cuerpo. Haz una pausa breve cuando la barra toque el pecho. Empuja la barra de vuelta a la posición inicial extendiendo los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco.",
      "Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros.",
      "Levanta la barra del soporte y sostenla directamente sobre el pecho con los brazos completamente extendidos.",
      "Baja la barra lentamente hacia el pecho, manteniendo los codos pegados al cuerpo.",
      "Haz una pausa breve cuando la barra toque el pecho.",
      "Empuja la barra de vuelta a la posición inicial extendiendo los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "bent-over-rear-delt-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano, con las palmas hacia el cuerpo. Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta. Levanta los brazos hacia los lados, manteniendo una ligera flexión en los codos, hasta que queden paralelos al suelo. Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano, con las palmas hacia el cuerpo.",
      "Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta.",
      "Levanta los brazos hacia los lados, manteniendo una ligera flexión en los codos, hasta que queden paralelos al suelo.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "bicep-curl": {
    "instructions": "Ponte de pie con una mancuerna en cada mano, con las palmas hacia adelante y los brazos completamente extendidos. Manteniendo los brazos superiores fijos, exhala y levanta el peso mientras contraes los bíceps. Continúa levantando las pesas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros. Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps. Inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con una mancuerna en cada mano, con las palmas hacia adelante y los brazos completamente extendidos.",
      "Manteniendo los brazos superiores fijos, exhala y levanta el peso mientras contraes los bíceps.",
      "Continúa levantando las pesas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros.",
      "Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps.",
      "Inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "burpee": {
    "instructions": "Comienza de pie con los pies separados a la altura de los hombros. Baja el cuerpo hacia una posición de sentadilla flexionando las rodillas y colocando las manos en el suelo frente a ti. Lleva los pies hacia atrás de una patada hasta una posición de flexión de brazos. Realiza una flexión de brazos, manteniendo el cuerpo en línea recta. Salta con los pies de vuelta a la posición de sentadilla. Salta hacia arriba explosivamente, llevando los brazos por encima de la cabeza. Aterriza suavemente y baja de inmediato a una posición de sentadilla para comenzar la siguiente repetición.",
    "steps": [
      "Comienza de pie con los pies separados a la altura de los hombros.",
      "Baja el cuerpo hacia una posición de sentadilla flexionando las rodillas y colocando las manos en el suelo frente a ti.",
      "Lleva los pies hacia atrás de una patada hasta una posición de flexión de brazos.",
      "Realiza una flexión de brazos, manteniendo el cuerpo en línea recta.",
      "Salta con los pies de vuelta a la posición de sentadilla.",
      "Salta hacia arriba explosivamente, llevando los brazos por encima de la cabeza.",
      "Aterriza suavemente y baja de inmediato a una posición de sentadilla para comenzar la siguiente repetición."
    ]
  },
  "cable-curl": {
    "instructions": "Ponte de pie frente a la máquina de cable con los pies separados a la altura de los hombros. Sujeta el accesorio del cable con agarre supino, palmas hacia arriba. Mantén los codos cerca de los costados y los brazos superiores quietos. Exhala y flexiona el accesorio del cable hacia los hombros, contrayendo los bíceps. Haz una pausa breve en la parte más alta del movimiento, contrayendo los bíceps. Inhala y baja lentamente el accesorio del cable de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie frente a la máquina de cable con los pies separados a la altura de los hombros.",
      "Sujeta el accesorio del cable con agarre supino, palmas hacia arriba.",
      "Mantén los codos cerca de los costados y los brazos superiores quietos.",
      "Exhala y flexiona el accesorio del cable hacia los hombros, contrayendo los bíceps.",
      "Haz una pausa breve en la parte más alta del movimiento, contrayendo los bíceps.",
      "Inhala y baja lentamente el accesorio del cable de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "cable-front-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta la agarradera del cable con agarre prono. Mantén la espalda recta y el core activado. Levanta la agarradera del cable frente a ti, manteniendo los brazos rectos y las palmas hacia abajo. Continúa levantando hasta que los brazos queden paralelos al suelo. Haz una pausa breve en la parte más alta, luego baja lentamente la agarradera del cable de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta la agarradera del cable con agarre prono.",
      "Mantén la espalda recta y el core activado.",
      "Levanta la agarradera del cable frente a ti, manteniendo los brazos rectos y las palmas hacia abajo.",
      "Continúa levantando hasta que los brazos queden paralelos al suelo.",
      "Haz una pausa breve en la parte más alta, luego baja lentamente la agarradera del cable de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "cable-kickback": {
    "instructions": "Ponte de pie frente a una máquina de cable con los pies separados a la altura de los hombros. Sujeta la agarradera del cable con la mano derecha y retrocede un paso para crear tensión en el cable. Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta. Mantén la parte superior del brazo cerca del cuerpo y el codo flexionado en un ángulo de 90 grados. Extiende el antebrazo hacia atrás, enderezando el brazo por completo. Haz una pausa por un momento, luego regresa lentamente a la posición inicial. Repite el número de repeticiones deseado, luego cambia de lado.",
    "steps": [
      "Ponte de pie frente a una máquina de cable con los pies separados a la altura de los hombros.",
      "Sujeta la agarradera del cable con la mano derecha y retrocede un paso para crear tensión en el cable.",
      "Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta.",
      "Mantén la parte superior del brazo cerca del cuerpo y el codo flexionado en un ángulo de 90 grados.",
      "Extiende el antebrazo hacia atrás, enderezando el brazo por completo.",
      "Haz una pausa por un momento, luego regresa lentamente a la posición inicial.",
      "Repite el número de repeticiones deseado, luego cambia de lado."
    ]
  },
  "cable-lateral-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta las agarraderas del cable con un agarre prono. Mantén los brazos rectos y el core activado. Levanta los brazos hacia los lados hasta que queden paralelos al suelo. Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta las agarraderas del cable con un agarre prono.",
      "Mantén los brazos rectos y el core activado.",
      "Levanta los brazos hacia los lados hasta que queden paralelos al suelo.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "cable-standing-hip-adduction": {
    "instructions": "Sujeta el manguito de tobillo a tu tobillo y ponte de pie frente a la máquina de cable. Colócate lo suficientemente alejado de la máquina para que haya tensión en el cable. Coloca las manos sobre la máquina para apoyarte. Manteniendo la pierna recta, mueve lentamente la pierna por delante del cuerpo hacia la línea media. Haz una pausa por un momento al final del movimiento, luego regresa lentamente a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Sujeta el manguito de tobillo a tu tobillo y ponte de pie frente a la máquina de cable.",
      "Colócate lo suficientemente alejado de la máquina para que haya tensión en el cable.",
      "Coloca las manos sobre la máquina para apoyarte.",
      "Manteniendo la pierna recta, mueve lentamente la pierna por delante del cuerpo hacia la línea media.",
      "Haz una pausa por un momento al final del movimiento, luego regresa lentamente a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "chest-dip": {
    "instructions": "Colócate en las barras paralelas con los brazos completamente extendidos y el cuerpo recto. Baja el cuerpo flexionando los codos hasta que los hombros queden por debajo de los codos. Empújate de vuelta hacia arriba a la posición inicial extendiendo los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Colócate en las barras paralelas con los brazos completamente extendidos y el cuerpo recto.",
      "Baja el cuerpo flexionando los codos hasta que los hombros queden por debajo de los codos.",
      "Empújate de vuelta hacia arriba a la posición inicial extendiendo los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "chin-up": {
    "instructions": "Cuélgate de una barra de dominadas con las palmas mirando hacia ti y las manos separadas a la altura de los hombros. Activa el core y tira de tu cuerpo hacia arriba, hacia la barra, guiando con el pecho. Continúa subiendo hasta que la barbilla quede por encima de la barra. Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Cuélgate de una barra de dominadas con las palmas mirando hacia ti y las manos separadas a la altura de los hombros.",
      "Activa el core y tira de tu cuerpo hacia arriba, hacia la barra, guiando con el pecho.",
      "Continúa subiendo hasta que la barbilla quede por encima de la barra.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "close-grip-bench-press": {
    "instructions": "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco. Agarra la barra con un agarre cerrado, un poco más estrecho que el ancho de los hombros. Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos cerca del cuerpo. Haz una pausa breve cuando la barra toque el pecho. Empuja la barra de vuelta a la posición inicial, extendiendo completamente los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco.",
      "Agarra la barra con un agarre cerrado, un poco más estrecho que el ancho de los hombros.",
      "Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos cerca del cuerpo.",
      "Haz una pausa breve cuando la barra toque el pecho.",
      "Empuja la barra de vuelta a la posición inicial, extendiendo completamente los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "concentration-curl": {
    "instructions": "Siéntate en un banco con las piernas separadas y una mancuerna en una mano, apoyando el codo en la parte interna del muslo. Extiende completamente el brazo y sujeta la mancuerna con un agarre supino. Manteniendo el brazo superior quieto, exhala y flexiona el peso hacia el hombro mientras contraes el bíceps. Continúa levantando la mancuerna hasta que el bíceps esté completamente contraído y la mancuerna esté a la altura del hombro. Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps. Inhala y baja lentamente la mancuerna de vuelta a la posición inicial. Repite el número de repeticiones deseado, luego cambia de brazo.",
    "steps": [
      "Siéntate en un banco con las piernas separadas y una mancuerna en una mano, apoyando el codo en la parte interna del muslo.",
      "Extiende completamente el brazo y sujeta la mancuerna con un agarre supino.",
      "Manteniendo el brazo superior quieto, exhala y flexiona el peso hacia el hombro mientras contraes el bíceps.",
      "Continúa levantando la mancuerna hasta que el bíceps esté completamente contraído y la mancuerna esté a la altura del hombro.",
      "Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps.",
      "Inhala y baja lentamente la mancuerna de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado, luego cambia de brazo."
    ]
  },
  "dead-bug": {
    "instructions": "Túmbate boca arriba con los brazos extendidos hacia el techo. Flexiona las rodillas y levanta las piernas del suelo, formando un ángulo de 90 grados en las caderas y las rodillas. Activa el core y la zona lumbar para presionar la zona lumbar contra el suelo. Baja lentamente el brazo derecho y la pierna izquierda hacia el suelo, manteniéndolos rectos y justo por encima del suelo. Haz una pausa breve y luego vuelve a la posición inicial. Repite el movimiento con el brazo izquierdo y la pierna derecha. Continúa alternando lados durante el número de repeticiones deseado.",
    "steps": [
      "Túmbate boca arriba con los brazos extendidos hacia el techo.",
      "Flexiona las rodillas y levanta las piernas del suelo, formando un ángulo de 90 grados en las caderas y las rodillas.",
      "Activa el core y la zona lumbar para presionar la zona lumbar contra el suelo.",
      "Baja lentamente el brazo derecho y la pierna izquierda hacia el suelo, manteniéndolos rectos y justo por encima del suelo.",
      "Haz una pausa breve y luego vuelve a la posición inicial.",
      "Repite el movimiento con el brazo izquierdo y la pierna derecha.",
      "Continúa alternando lados durante el número de repeticiones deseado."
    ]
  },
  "deadlift": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y la barra en el suelo frente a ti. Flexiona las rodillas y las caderas para bajar el torso y agarra la barra con un agarre pronado, con las manos un poco más separadas que el ancho de los hombros. Mantén la espalda recta y el pecho elevado mientras empujas con los talones para levantar la barra del suelo, extendiendo las caderas y las rodillas. Al ponerte de pie, aprieta los glúteos y mantén el core activado. Baja la barra de vuelta al suelo flexionando las caderas y las rodillas, manteniendo la espalda recta. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y la barra en el suelo frente a ti.",
      "Flexiona las rodillas y las caderas para bajar el torso y agarra la barra con un agarre pronado, con las manos un poco más separadas que el ancho de los hombros.",
      "Mantén la espalda recta y el pecho elevado mientras empujas con los talones para levantar la barra del suelo, extendiendo las caderas y las rodillas.",
      "Al ponerte de pie, aprieta los glúteos y mantén el core activado.",
      "Baja la barra de vuelta al suelo flexionando las caderas y las rodillas, manteniendo la espalda recta.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "decline-bench-press": {
    "instructions": "Túmbate en un banco declinado con los pies sujetos y la cabeza más baja que las caderas. Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros. Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos pegados al cuerpo. Haz una pausa breve en la parte baja y luego empuja la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate en un banco declinado con los pies sujetos y la cabeza más baja que las caderas.",
      "Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros.",
      "Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos pegados al cuerpo.",
      "Haz una pausa breve en la parte baja y luego empuja la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "decline-push-up": {
    "instructions": "Coloca las manos en el suelo un poco más separadas que el ancho de los hombros, con los pies elevados sobre una superficie estable. Mantén el cuerpo en línea recta de la cabeza a los pies, activando los músculos del core. Baja el pecho hacia el suelo flexionando los codos, manteniéndolos cerca del cuerpo. Empuja con las palmas para extender los brazos y regresar a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca las manos en el suelo un poco más separadas que el ancho de los hombros, con los pies elevados sobre una superficie estable.",
      "Mantén el cuerpo en línea recta de la cabeza a los pies, activando los músculos del core.",
      "Baja el pecho hacia el suelo flexionando los codos, manteniéndolos cerca del cuerpo.",
      "Empuja con las palmas para extender los brazos y regresar a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "diamond-push-up": {
    "instructions": "Comienza en posición de plancha alta con las manos juntas, formando una figura de diamante con los pulgares y los índices. Mantén el cuerpo en línea recta de la cabeza a los pies, activando el core y los glúteos. Baja el pecho hacia la figura de diamante formada por tus manos, manteniendo los codos cerca del cuerpo. Haz una pausa por un momento en la parte inferior, luego empuja tu cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en posición de plancha alta con las manos juntas, formando una figura de diamante con los pulgares y los índices.",
      "Mantén el cuerpo en línea recta de la cabeza a los pies, activando el core y los glúteos.",
      "Baja el pecho hacia la figura de diamante formada por tus manos, manteniendo los codos cerca del cuerpo.",
      "Haz una pausa por un momento en la parte inferior, luego empuja tu cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "donkey-calf-raise": {
    "instructions": "Ajusta la máquina de palanca a la altura adecuada para tu cuerpo. Colócate de frente a la máquina, con los dedos de los pies en la plataforma y los talones colgando fuera del borde. Coloca las manos en las asas o en las barras de soporte para mayor estabilidad. Activa las pantorrillas y levanta los talones tan alto como sea posible, usando la parte delantera de los pies. Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina de palanca a la altura adecuada para tu cuerpo.",
      "Colócate de frente a la máquina, con los dedos de los pies en la plataforma y los talones colgando fuera del borde.",
      "Coloca las manos en las asas o en las barras de soporte para mayor estabilidad.",
      "Activa las pantorrillas y levanta los talones tan alto como sea posible, usando la parte delantera de los pies.",
      "Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "drag-curl": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con un agarre supino, con las palmas hacia arriba. Deja que la barra cuelgue a la longitud del brazo frente a los muslos. Manteniendo los brazos superiores fijos, levanta la barra hacia el pecho contrayendo los bíceps. Haz una pausa breve en la parte alta y luego baja lentamente la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con un agarre supino, con las palmas hacia arriba.",
      "Deja que la barra cuelgue a la longitud del brazo frente a los muslos.",
      "Manteniendo los brazos superiores fijos, levanta la barra hacia el pecho contrayendo los bíceps.",
      "Haz una pausa breve en la parte alta y luego baja lentamente la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-bench-press": {
    "instructions": "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco. Sujeta una mancuerna en cada mano, con las palmas hacia adelante y los brazos extendidos por encima del pecho. Baja lentamente las mancuernas hacia los lados del pecho, manteniendo los codos en un ángulo de 90 grados. Haz una pausa breve, luego empuja las mancuernas de vuelta hacia arriba hasta la posición inicial, extendiendo completamente los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre un banco con los pies apoyados en el suelo y la espalda presionada contra el banco.",
      "Sujeta una mancuerna en cada mano, con las palmas hacia adelante y los brazos extendidos por encima del pecho.",
      "Baja lentamente las mancuernas hacia los lados del pecho, manteniendo los codos en un ángulo de 90 grados.",
      "Haz una pausa breve, luego empuja las mancuernas de vuelta hacia arriba hasta la posición inicial, extendiendo completamente los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-bent-over-row": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, las rodillas ligeramente flexionadas, y sujeta una mancuerna en cada mano con las palmas hacia tu cuerpo. Inclínate hacia adelante desde las caderas, manteniendo la espalda recta y el core activado. Deja que los brazos cuelguen rectos hacia el suelo, con los codos ligeramente flexionados. Tira de las mancuernas hacia arriba, hacia el pecho, apretando los omóplatos entre sí. Haz una pausa breve en la parte alta, luego baja lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, las rodillas ligeramente flexionadas, y sujeta una mancuerna en cada mano con las palmas hacia tu cuerpo.",
      "Inclínate hacia adelante desde las caderas, manteniendo la espalda recta y el core activado.",
      "Deja que los brazos cuelguen rectos hacia el suelo, con los codos ligeramente flexionados.",
      "Tira de las mancuernas hacia arriba, hacia el pecho, apretando los omóplatos entre sí.",
      "Haz una pausa breve en la parte alta, luego baja lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-fly": {
    "instructions": "Túmbate boca arriba en un banco con una mancuerna en cada mano, con las palmas enfrentadas entre sí. Extiende los brazos rectos hacia arriba sobre el pecho, con una ligera flexión en los codos. Manteniendo una ligera flexión en los codos, baja los brazos hacia los lados en un amplio arco hasta sentir un estiramiento en el pecho. Haz una pausa por un momento, luego invierte el movimiento y lleva las mancuernas de nuevo hacia arriba hasta la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate boca arriba en un banco con una mancuerna en cada mano, con las palmas enfrentadas entre sí.",
      "Extiende los brazos rectos hacia arriba sobre el pecho, con una ligera flexión en los codos.",
      "Manteniendo una ligera flexión en los codos, baja los brazos hacia los lados en un amplio arco hasta sentir un estiramiento en el pecho.",
      "Haz una pausa por un momento, luego invierte el movimiento y lleva las mancuernas de nuevo hacia arriba hasta la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-romanian-deadlift": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, sujetando una mancuerna en cada mano con un agarre prono. Manteniendo la espalda recta y el core activado, inclínate desde las caderas y baja las mancuernas hacia el suelo, permitiendo que las rodillas se flexionen ligeramente. Baja las mancuernas hasta sentir un estiramiento en los isquiotibiales, luego empuja con los talones y activa los glúteos para volver a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, sujetando una mancuerna en cada mano con un agarre prono.",
      "Manteniendo la espalda recta y el core activado, inclínate desde las caderas y baja las mancuernas hacia el suelo, permitiendo que las rodillas se flexionen ligeramente.",
      "Baja las mancuernas hasta sentir un estiramiento en los isquiotibiales, luego empuja con los talones y activa los glúteos para volver a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-shrug": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta una mancuerna en cada mano con las palmas hacia tu cuerpo. Mantén los brazos rectos y deja que las mancuernas cuelguen a tus costados. Eleva los hombros lo más alto posible, como si intentaras tocarte las orejas con ellos. Mantén la contracción durante un segundo, luego baja lentamente los hombros de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta una mancuerna en cada mano con las palmas hacia tu cuerpo.",
      "Mantén los brazos rectos y deja que las mancuernas cuelguen a tus costados.",
      "Eleva los hombros lo más alto posible, como si intentaras tocarte las orejas con ellos.",
      "Mantén la contracción durante un segundo, luego baja lentamente los hombros de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "dumbbell-side-bend": {
    "instructions": "Ponte de pie con la espalda recta y los pies separados a la altura de los hombros, sujetando una mancuerna con una mano y dejando que cuelgue a tu costado. Manteniendo la espalda recta y el core activado, inclínate lentamente hacia el lado opuesto de la mancuerna, bajando el peso tanto como te sea posible con comodidad. Haz una pausa por un momento, luego regresa lentamente a la posición inicial. Repite el número de repeticiones deseado, luego cambia de lado y repite.",
    "steps": [
      "Ponte de pie con la espalda recta y los pies separados a la altura de los hombros, sujetando una mancuerna con una mano y dejando que cuelgue a tu costado.",
      "Manteniendo la espalda recta y el core activado, inclínate lentamente hacia el lado opuesto de la mancuerna, bajando el peso tanto como te sea posible con comodidad.",
      "Haz una pausa por un momento, luego regresa lentamente a la posición inicial.",
      "Repite el número de repeticiones deseado, luego cambia de lado y repite."
    ]
  },
  "flutter-kick": {
    "instructions": "Túmbate boca arriba con las piernas extendidas y las manos a los costados. Activa el core y levanta las piernas del suelo unos 15 centímetros. Manteniendo las piernas rectas, alterna levantando una pierna ligeramente más alto que la otra. Continúa este movimiento de aleteo durante el número de repeticiones deseado.",
    "steps": [
      "Túmbate boca arriba con las piernas extendidas y las manos a los costados.",
      "Activa el core y levanta las piernas del suelo unos 15 centímetros.",
      "Manteniendo las piernas rectas, alterna levantando una pierna ligeramente más alto que la otra.",
      "Continúa este movimiento de aleteo durante el número de repeticiones deseado."
    ]
  },
  "forward-lunge": {
    "instructions": "Ponte de pie con los pies separados a la altura de las caderas y las manos en las caderas. Da un paso grande hacia adelante con el pie derecho, bajando el cuerpo hasta una posición de zancada. Dobla la rodilla derecha hasta unos 90 grados, manteniendo la rodilla alineada con el tobillo. Empuja con el pie derecho y vuelve a la posición inicial. Repite con la pierna izquierda, alternando los lados durante el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de las caderas y las manos en las caderas.",
      "Da un paso grande hacia adelante con el pie derecho, bajando el cuerpo hasta una posición de zancada.",
      "Dobla la rodilla derecha hasta unos 90 grados, manteniendo la rodilla alineada con el tobillo.",
      "Empuja con el pie derecho y vuelve a la posición inicial.",
      "Repite con la pierna izquierda, alternando los lados durante el número de repeticiones deseado."
    ]
  },
  "front-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna en cada mano con las palmas hacia los muslos. Manteniendo los brazos rectos, exhala y levanta las mancuernas frente a ti hasta que queden a la altura de los hombros. Haz una pausa por un momento en la parte superior, luego inhala y baja lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna en cada mano con las palmas hacia los muslos.",
      "Manteniendo los brazos rectos, exhala y levanta las mancuernas frente a ti hasta que queden a la altura de los hombros.",
      "Haz una pausa por un momento en la parte superior, luego inhala y baja lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "front-squat": {
    "instructions": "Empieza de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera. Sujeta la barra frente a los hombros, apoyándola sobre la clavícula y los hombros. Activa el core y mantén el pecho elevado mientras bajas el cuerpo hacia una posición de sentadilla, empujando las caderas hacia atrás y flexionando las rodillas. Baja hasta que los muslos queden paralelos al suelo, o tan abajo como puedas hacerlo cómodamente. Haz una pausa por un momento en la parte inferior, luego empuja con los talones para regresar a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Empieza de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera.",
      "Sujeta la barra frente a los hombros, apoyándola sobre la clavícula y los hombros.",
      "Activa el core y mantén el pecho elevado mientras bajas el cuerpo hacia una posición de sentadilla, empujando las caderas hacia atrás y flexionando las rodillas.",
      "Baja hasta que los muslos queden paralelos al suelo, o tan abajo como puedas hacerlo cómodamente.",
      "Haz una pausa por un momento en la parte inferior, luego empuja con los talones para regresar a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "glute-bridge-march": {
    "instructions": "Túmbate sobre tu espalda con las rodillas flexionadas y los pies apoyados en el suelo. Activa los glúteos y levanta las caderas del suelo, formando una línea recta desde las rodillas hasta los hombros. Manteniendo las caderas elevadas, levanta un pie del suelo y lleva la rodilla hacia el pecho. Baja el pie de nuevo al suelo y repite el movimiento con la otra pierna. Continúa alternando las piernas con un movimiento de marcha mientras mantienes la posición de puente. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre tu espalda con las rodillas flexionadas y los pies apoyados en el suelo.",
      "Activa los glúteos y levanta las caderas del suelo, formando una línea recta desde las rodillas hasta los hombros.",
      "Manteniendo las caderas elevadas, levanta un pie del suelo y lleva la rodilla hacia el pecho.",
      "Baja el pie de nuevo al suelo y repite el movimiento con la otra pierna.",
      "Continúa alternando las piernas con un movimiento de marcha mientras mantienes la posición de puente.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "goblet-squat": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna verticalmente contra el pecho con ambas manos. Manteniendo el pecho erguido y el core activado, baja el cuerpo a una posición de sentadilla empujando las caderas hacia atrás y flexionando las rodillas. Continúa bajando hasta que los muslos queden paralelos al suelo, o tan abajo como puedas hacerlo cómodamente. Haz una pausa por un momento en la parte inferior, luego empuja con los talones para regresar a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna verticalmente contra el pecho con ambas manos.",
      "Manteniendo el pecho erguido y el core activado, baja el cuerpo a una posición de sentadilla empujando las caderas hacia atrás y flexionando las rodillas.",
      "Continúa bajando hasta que los muslos queden paralelos al suelo, o tan abajo como puedas hacerlo cómodamente.",
      "Haz una pausa por un momento en la parte inferior, luego empuja con los talones para regresar a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "good-morning": {
    "instructions": "Empieza de pie con los pies separados a la altura de los hombros y la barra apoyada sobre la parte superior de la espalda. Manteniendo la espalda recta y el core activado, flexiona las caderas hacia delante, empujando los glúteos hacia atrás como si intentaras tocar la pared detrás de ti con ellos. Baja el torso hasta que quede paralelo al suelo, sintiendo un estiramiento en los isquiotibiales. Haz una pausa breve y luego vuelve a la posición inicial apretando los glúteos y empujando las caderas hacia delante. Repite el número de repeticiones deseado.",
    "steps": [
      "Empieza de pie con los pies separados a la altura de los hombros y la barra apoyada sobre la parte superior de la espalda.",
      "Manteniendo la espalda recta y el core activado, flexiona las caderas hacia delante, empujando los glúteos hacia atrás como si intentaras tocar la pared detrás de ti con ellos.",
      "Baja el torso hasta que quede paralelo al suelo, sintiendo un estiramiento en los isquiotibiales.",
      "Haz una pausa breve y luego vuelve a la posición inicial apretando los glúteos y empujando las caderas hacia delante.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "hammer-curl": {
    "instructions": "Ponte de pie con una mancuerna en cada mano, con las palmas mirando hacia el torso. Mantén los codos cerca del torso y gira las palmas de las manos hasta que queden mirando hacia adelante. Esta será tu posición inicial. Ahora, manteniendo los brazos superiores quietos, exhala y flexiona los brazos contrayendo los bíceps. Continúa levantando las pesas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros. Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps. Luego, inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones recomendado.",
    "steps": [
      "Ponte de pie con una mancuerna en cada mano, con las palmas mirando hacia el torso.",
      "Mantén los codos cerca del torso y gira las palmas de las manos hasta que queden mirando hacia adelante.",
      "Esta será tu posición inicial.",
      "Ahora, manteniendo los brazos superiores quietos, exhala y flexiona los brazos contrayendo los bíceps.",
      "Continúa levantando las pesas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros.",
      "Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps.",
      "Luego, inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones recomendado."
    ]
  },
  "hamstring-stretch": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros. Da un paso adelante con el pie derecho y traslada el peso hacia la pierna derecha. Manteniendo la espalda recta, inclínate lentamente hacia adelante desde las caderas, alcanzando el pie derecho con ambas manos. Mantén el estiramiento durante 20-30 segundos, luego vuelve a la posición inicial. Repite del otro lado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros.",
      "Da un paso adelante con el pie derecho y traslada el peso hacia la pierna derecha.",
      "Manteniendo la espalda recta, inclínate lentamente hacia adelante desde las caderas, alcanzando el pie derecho con ambas manos.",
      "Mantén el estiramiento durante 20-30 segundos, luego vuelve a la posición inicial.",
      "Repite del otro lado."
    ]
  },
  "handstand-push-up": {
    "instructions": "Busca una pared y colócate de espaldas a ella, de pie a unos pasos de distancia. Coloca las manos en el suelo separadas a la altura de los hombros y lanza los pies hacia la pared, llegando a una posición de pino. Dobla los codos y baja la cabeza hacia el suelo, manteniendo el cuerpo en línea recta. Empuja con las manos y extiende los brazos para volver a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Busca una pared y colócate de espaldas a ella, de pie a unos pasos de distancia.",
      "Coloca las manos en el suelo separadas a la altura de los hombros y lanza los pies hacia la pared, llegando a una posición de pino.",
      "Dobla los codos y baja la cabeza hacia el suelo, manteniendo el cuerpo en línea recta.",
      "Empuja con las manos y extiende los brazos para volver a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "hanging-leg-raise": {
    "instructions": "Cuélgate de una barra de dominadas con los brazos completamente extendidos y las palmas mirando hacia afuera. Activa el core y levanta las piernas frente a ti, manteniéndolas rectas. Continúa levantando hasta que las piernas estén paralelas al suelo o tan alto como puedas llegar cómodamente. Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Cuélgate de una barra de dominadas con los brazos completamente extendidos y las palmas mirando hacia afuera.",
      "Activa el core y levanta las piernas frente a ti, manteniéndolas rectas.",
      "Continúa levantando hasta que las piernas estén paralelas al suelo o tan alto como puedas llegar cómodamente.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "hip-abduction-machine": {
    "instructions": "Ajusta la altura del asiento de modo que tus rodillas formen un ángulo de 90 grados. Siéntate en la máquina con la espalda apoyada en el respaldo y los pies sobre los apoyapiés. Coloca las manos en las asas laterales para mayor estabilidad. Activa los abductores y empuja lentamente las piernas hacia afuera, alejándolas de la línea media del cuerpo. Haz una pausa al final del movimiento y luego junta lentamente las piernas de nuevo hasta la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento de modo que tus rodillas formen un ángulo de 90 grados.",
      "Siéntate en la máquina con la espalda apoyada en el respaldo y los pies sobre los apoyapiés.",
      "Coloca las manos en las asas laterales para mayor estabilidad.",
      "Activa los abductores y empuja lentamente las piernas hacia afuera, alejándolas de la línea media del cuerpo.",
      "Haz una pausa al final del movimiento y luego junta lentamente las piernas de nuevo hasta la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "hip-adduction-machine": {
    "instructions": "Ajusta la altura del asiento y colócate en la máquina con la espalda apoyada en el respaldo. Coloca los pies sobre los apoyapiés y agarra las asas para mayor estabilidad. Activa los aductores y junta lentamente las piernas, apretando la parte interna de los muslos. Haz una pausa breve en el punto máximo de contracción, luego vuelve lentamente a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y colócate en la máquina con la espalda apoyada en el respaldo.",
      "Coloca los pies sobre los apoyapiés y agarra las asas para mayor estabilidad.",
      "Activa los aductores y junta lentamente las piernas, apretando la parte interna de los muslos.",
      "Haz una pausa breve en el punto máximo de contracción, luego vuelve lentamente a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "inchworm": {
    "instructions": "Comienza de pie con los pies separados a la altura de las caderas. Inclínate hacia adelante desde la cintura y coloca las manos en el suelo frente a ti. Camina con las manos hacia adelante hasta quedar en posición de plancha alta, con el cuerpo en línea recta de la cabeza a los pies. Haz una pausa breve, luego camina con las manos de vuelta hacia los pies, manteniendo las piernas lo más rectas posible. Cuando las manos lleguen a los pies, ponte de pie de nuevo en la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza de pie con los pies separados a la altura de las caderas.",
      "Inclínate hacia adelante desde la cintura y coloca las manos en el suelo frente a ti.",
      "Camina con las manos hacia adelante hasta quedar en posición de plancha alta, con el cuerpo en línea recta de la cabeza a los pies.",
      "Haz una pausa breve, luego camina con las manos de vuelta hacia los pies, manteniendo las piernas lo más rectas posible.",
      "Cuando las manos lleguen a los pies, ponte de pie de nuevo en la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "incline-bench-press": {
    "instructions": "Coloca un banco inclinado a un ángulo de 45 grados. Túmbate en el banco con los pies planos sobre el suelo. Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros. Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos a un ángulo de 45 grados. Haz una pausa breve en la parte baja y luego empuja la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca un banco inclinado a un ángulo de 45 grados.",
      "Túmbate en el banco con los pies planos sobre el suelo.",
      "Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros.",
      "Saca la barra del soporte y bájala lentamente hacia el pecho, manteniendo los codos a un ángulo de 45 grados.",
      "Haz una pausa breve en la parte baja y luego empuja la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "incline-cable-fly": {
    "instructions": "Ajusta la máquina de cable a una posición baja y sujeta las agarraderas. Siéntate en un banco inclinado con la espalda apoyada en el respaldo y los pies planos en el suelo. Sujeta las agarraderas con un agarre prono y extiende los brazos rectos frente a ti. Manteniendo una ligera flexión en los codos, abre los brazos hacia los lados con un movimiento controlado. Haz una pausa breve en la posición completamente extendida, luego vuelve lentamente a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina de cable a una posición baja y sujeta las agarraderas.",
      "Siéntate en un banco inclinado con la espalda apoyada en el respaldo y los pies planos en el suelo.",
      "Sujeta las agarraderas con un agarre prono y extiende los brazos rectos frente a ti.",
      "Manteniendo una ligera flexión en los codos, abre los brazos hacia los lados con un movimiento controlado.",
      "Haz una pausa breve en la posición completamente extendida, luego vuelve lentamente a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "incline-dumbbell-curl": {
    "instructions": "Ajusta un banco inclinado a un ángulo de 45 grados y siéntate en él con una mancuerna en cada mano, con las palmas hacia adelante. Apoya los brazos superiores en el banco inclinado y deja que los codos cuelguen hacia abajo, extendiendo completamente los brazos. Manteniendo los brazos superiores fijos, exhala y levanta el peso mientras contraes los bíceps. Continúa levantando las mancuernas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros. Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps. Inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta un banco inclinado a un ángulo de 45 grados y siéntate en él con una mancuerna en cada mano, con las palmas hacia adelante.",
      "Apoya los brazos superiores en el banco inclinado y deja que los codos cuelguen hacia abajo, extendiendo completamente los brazos.",
      "Manteniendo los brazos superiores fijos, exhala y levanta el peso mientras contraes los bíceps.",
      "Continúa levantando las mancuernas hasta que los bíceps estén completamente contraídos y las mancuernas estén a la altura de los hombros.",
      "Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps.",
      "Inhala y comienza a bajar lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "incline-push-up": {
    "instructions": "Coloca las manos sobre una superficie elevada, como un banco o un escalón, ligeramente más separadas que la altura de los hombros. Extiende las piernas detrás de ti, apoyándote en la punta de los pies, formando una línea recta desde la cabeza hasta los talones. Baja el pecho hacia la superficie elevada doblando los codos, manteniendo el cuerpo en línea recta. Haz una pausa breve en la parte baja, luego empújate de nuevo hacia arriba a la posición inicial estirando los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca las manos sobre una superficie elevada, como un banco o un escalón, ligeramente más separadas que la altura de los hombros.",
      "Extiende las piernas detrás de ti, apoyándote en la punta de los pies, formando una línea recta desde la cabeza hasta los talones.",
      "Baja el pecho hacia la superficie elevada doblando los codos, manteniendo el cuerpo en línea recta.",
      "Haz una pausa breve en la parte baja, luego empújate de nuevo hacia arriba a la posición inicial estirando los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "inverted-row": {
    "instructions": "Coloca una barra a la altura de la cintura o usa un entrenador de suspensión. Ponte de pie frente a la barra o al entrenador de suspensión, con los pies separados a la altura de los hombros. Agarra la barra o las asas con agarre prono, ligeramente más ancho que la altura de los hombros. Inclínate hacia atrás, manteniendo el cuerpo recto y los talones en el suelo. Tira del pecho hacia la barra o las asas, apretando los omóplatos entre sí. Haz una pausa breve en la parte más alta, luego baja lentamente de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca una barra a la altura de la cintura o usa un entrenador de suspensión.",
      "Ponte de pie frente a la barra o al entrenador de suspensión, con los pies separados a la altura de los hombros.",
      "Agarra la barra o las asas con agarre prono, ligeramente más ancho que la altura de los hombros.",
      "Inclínate hacia atrás, manteniendo el cuerpo recto y los talones en el suelo.",
      "Tira del pecho hacia la barra o las asas, apretando los omóplatos entre sí.",
      "Haz una pausa breve en la parte más alta, luego baja lentamente de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "jump-rope": {
    "instructions": "Sujeta las asas de la cuerda de saltar con las manos, palmas hacia adentro. Ponte de pie con los pies separados a la altura de los hombros y las rodillas ligeramente flexionadas. Balancea la cuerda por encima de la cabeza y salta sobre ella cuando se acerque a los pies. Aterriza suavemente sobre la punta de los pies y repite el salto cuando la cuerda vuelva a pasar. Continúa saltando durante el tiempo o el número de repeticiones deseado.",
    "steps": [
      "Sujeta las asas de la cuerda de saltar con las manos, palmas hacia adentro.",
      "Ponte de pie con los pies separados a la altura de los hombros y las rodillas ligeramente flexionadas.",
      "Balancea la cuerda por encima de la cabeza y salta sobre ella cuando se acerque a los pies.",
      "Aterriza suavemente sobre la punta de los pies y repite el salto cuando la cuerda vuelva a pasar.",
      "Continúa saltando durante el tiempo o el número de repeticiones deseado."
    ]
  },
  "jump-squat": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros. Baja el cuerpo hacia una posición de sentadilla flexionando las rodillas y empujando las caderas hacia atrás. Salta de forma explosiva desde el suelo, extendiendo las caderas, las rodillas y los tobillos. Mientras estás en el aire, lleva rápidamente los brazos hacia adelante para mantener el equilibrio. Aterriza suavemente sobre la punta de los pies y pasa de inmediato a la siguiente repetición. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros.",
      "Baja el cuerpo hacia una posición de sentadilla flexionando las rodillas y empujando las caderas hacia atrás.",
      "Salta de forma explosiva desde el suelo, extendiendo las caderas, las rodillas y los tobillos.",
      "Mientras estás en el aire, lleva rápidamente los brazos hacia adelante para mantener el equilibrio.",
      "Aterriza suavemente sobre la punta de los pies y pasa de inmediato a la siguiente repetición.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "kettlebell-swing": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera. Sujeta la pesa rusa con ambas manos frente al cuerpo, con los brazos extendidos. Flexiona ligeramente las rodillas e inclínate desde las caderas, empujando los glúteos hacia atrás. Lleva la pesa rusa hacia atrás entre las piernas, manteniendo los brazos rectos y la espalda plana. Lleva las caderas hacia adelante y haz que la pesa rusa suba hasta la altura del hombro, usando el impulso generado por las caderas. Deja que la pesa rusa se balancee de vuelta hacia abajo entre las piernas y repite el movimiento el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera.",
      "Sujeta la pesa rusa con ambas manos frente al cuerpo, con los brazos extendidos.",
      "Flexiona ligeramente las rodillas e inclínate desde las caderas, empujando los glúteos hacia atrás.",
      "Lleva la pesa rusa hacia atrás entre las piernas, manteniendo los brazos rectos y la espalda plana.",
      "Lleva las caderas hacia adelante y haz que la pesa rusa suba hasta la altura del hombro, usando el impulso generado por las caderas.",
      "Deja que la pesa rusa se balancee de vuelta hacia abajo entre las piernas y repite el movimiento el número de repeticiones deseado."
    ]
  },
  "lateral-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano, con las palmas hacia el cuerpo. Mantén la espalda recta y activa el core. Levanta los brazos hacia los lados hasta que queden paralelos al suelo, manteniendo una ligera flexión en los codos. Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano, con las palmas hacia el cuerpo.",
      "Mantén la espalda recta y activa el core.",
      "Levanta los brazos hacia los lados hasta que queden paralelos al suelo, manteniendo una ligera flexión en los codos.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "leg-extension": {
    "instructions": "Ajusta la altura del asiento y el respaldo de la máquina a tu cuerpo. Siéntate en la máquina con la espalda apoyada en el respaldo y los pies sobre la almohadilla para los pies. Sujeta las asas o las barras laterales para mayor estabilidad. Extiende las piernas hacia adelante enderezando las rodillas, levantando el peso. Haz una pausa breve en lo alto, luego baja lentamente el peso de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y el respaldo de la máquina a tu cuerpo.",
      "Siéntate en la máquina con la espalda apoyada en el respaldo y los pies sobre la almohadilla para los pies.",
      "Sujeta las asas o las barras laterales para mayor estabilidad.",
      "Extiende las piernas hacia adelante enderezando las rodillas, levantando el peso.",
      "Haz una pausa breve en lo alto, luego baja lentamente el peso de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "lying-leg-curl": {
    "instructions": "Ajusta la máquina a tu cuerpo y selecciona el peso deseado. Túmbate boca abajo en la máquina con las piernas rectas y los talones contra la palanca acolchada. Sujeta las asas o los lados de la máquina para mayor estabilidad. Manteniendo la parte superior del cuerpo inmóvil, exhala y flexiona las piernas hacia arriba tanto como sea posible sin levantar las caderas de la almohadilla. Mantén la posición contraída durante una pausa breve mientras aprietas los isquiotibiales. Inhala y baja lentamente la palanca de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina a tu cuerpo y selecciona el peso deseado.",
      "Túmbate boca abajo en la máquina con las piernas rectas y los talones contra la palanca acolchada.",
      "Sujeta las asas o los lados de la máquina para mayor estabilidad.",
      "Manteniendo la parte superior del cuerpo inmóvil, exhala y flexiona las piernas hacia arriba tanto como sea posible sin levantar las caderas de la almohadilla.",
      "Mantén la posición contraída durante una pausa breve mientras aprietas los isquiotibiales.",
      "Inhala y baja lentamente la palanca de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "lying-leg-raise": {
    "instructions": "Túmbate sobre tu espalda con las piernas extendidas y los brazos a los lados. Coloca las manos debajo de los glúteos como apoyo. Activa el core y levanta las piernas del suelo, elevándolas hacia el techo. Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre tu espalda con las piernas extendidas y los brazos a los lados.",
      "Coloca las manos debajo de los glúteos como apoyo.",
      "Activa el core y levanta las piernas del suelo, elevándolas hacia el techo.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "machine-chest-press": {
    "instructions": "Ajusta la altura del asiento y colócate en la máquina con la espalda totalmente apoyada en la almohadilla. Sujeta las asas con un agarre prono y coloca los codos en un ángulo de 90 grados. Empuja las asas hacia adelante hasta que los brazos queden completamente extendidos, exhalando durante el movimiento. Haz una pausa breve al final del movimiento, luego vuelve lentamente a la posición inicial, inhalando mientras lo haces. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y colócate en la máquina con la espalda totalmente apoyada en la almohadilla.",
      "Sujeta las asas con un agarre prono y coloca los codos en un ángulo de 90 grados.",
      "Empuja las asas hacia adelante hasta que los brazos queden completamente extendidos, exhalando durante el movimiento.",
      "Haz una pausa breve al final del movimiento, luego vuelve lentamente a la posición inicial, inhalando mientras lo haces.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "machine-lateral-raise": {
    "instructions": "Ajusta la altura del asiento y colócate en la máquina con la espalda apoyada en la almohadilla. Sujeta las asas con un agarre prono y mantén los brazos rectos. Exhala y levanta los brazos hacia los lados hasta que queden paralelos al suelo. Haz una pausa breve en lo alto, luego inhala y baja lentamente los brazos de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y colócate en la máquina con la espalda apoyada en la almohadilla.",
      "Sujeta las asas con un agarre prono y mantén los brazos rectos.",
      "Exhala y levanta los brazos hacia los lados hasta que queden paralelos al suelo.",
      "Haz una pausa breve en lo alto, luego inhala y baja lentamente los brazos de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "mountain-climber": {
    "instructions": "Comienza en una posición de plancha alta con las manos justo debajo de los hombros y el cuerpo en línea recta. Activa el core y lleva la rodilla derecha hacia el pecho, luego cambia rápidamente y lleva la rodilla izquierda hacia el pecho. Continúa alternando las piernas con un movimiento de carrera, manteniendo las caderas bajas y el core activado. Mantén un ritmo constante y respira de forma regular durante todo el ejercicio. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en una posición de plancha alta con las manos justo debajo de los hombros y el cuerpo en línea recta.",
      "Activa el core y lleva la rodilla derecha hacia el pecho, luego cambia rápidamente y lleva la rodilla izquierda hacia el pecho.",
      "Continúa alternando las piernas con un movimiento de carrera, manteniendo las caderas bajas y el core activado.",
      "Mantén un ritmo constante y respira de forma regular durante todo el ejercicio.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "neutral-grip-pull-up": {
    "instructions": "Cuélgate de una barra de dominadas con un agarre neutro (las palmas enfrentadas) y los brazos completamente extendidos. Activa el core y junta los omóplatos. Tira de tu cuerpo hacia la barra flexionando los codos y llevándolos hacia las caderas. Continúa subiendo hasta que la barbilla quede por encima de la barra. Haz una pausa por un momento en la parte alta y luego baja lentamente tu cuerpo, con control, hasta la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Cuélgate de una barra de dominadas con un agarre neutro (las palmas enfrentadas) y los brazos completamente extendidos.",
      "Activa el core y junta los omóplatos.",
      "Tira de tu cuerpo hacia la barra flexionando los codos y llevándolos hacia las caderas.",
      "Continúa subiendo hasta que la barbilla quede por encima de la barra.",
      "Haz una pausa por un momento en la parte alta y luego baja lentamente tu cuerpo, con control, hasta la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "pendlay-row": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y las rodillas ligeramente flexionadas. Inclínate hacia delante desde las caderas manteniendo la espalda recta y el pecho elevado. Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros. Tira de la barra hacia la parte superior del abdomen, juntando los omóplatos. Baja la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y las rodillas ligeramente flexionadas.",
      "Inclínate hacia delante desde las caderas manteniendo la espalda recta y el pecho elevado.",
      "Agarra la barra con un agarre pronado un poco más ancho que la separación de los hombros.",
      "Tira de la barra hacia la parte superior del abdomen, juntando los omóplatos.",
      "Baja la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "plank-shoulder-tap": {
    "instructions": "Comienza en una posición de plancha alta con las manos justo debajo de los hombros y el cuerpo en línea recta. Activa el core y levanta la mano derecha del suelo, extendiéndola para tocar el hombro izquierdo. Coloca la mano derecha de nuevo en el suelo y repite tocando el hombro derecho con la mano izquierda. Continúa alternando los toques de hombro mientras mantienes las caderas y el torso estables. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en una posición de plancha alta con las manos justo debajo de los hombros y el cuerpo en línea recta.",
      "Activa el core y levanta la mano derecha del suelo, extendiéndola para tocar el hombro izquierdo.",
      "Coloca la mano derecha de nuevo en el suelo y repite tocando el hombro derecho con la mano izquierda.",
      "Continúa alternando los toques de hombro mientras mantienes las caderas y el torso estables.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "plate-front-raise": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna en cada mano con las palmas hacia los muslos. Manteniendo los brazos rectos, exhala y levanta las mancuernas frente a ti hasta que queden a la altura de los hombros. Haz una pausa por un momento en la parte superior, luego inhala y baja lentamente las mancuernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, sosteniendo una mancuerna en cada mano con las palmas hacia los muslos.",
      "Manteniendo los brazos rectos, exhala y levanta las mancuernas frente a ti hasta que queden a la altura de los hombros.",
      "Haz una pausa por un momento en la parte superior, luego inhala y baja lentamente las mancuernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "preacher-curl": {
    "instructions": "Ajusta la altura del asiento y colócate en la máquina de palanca. Coloca los brazos superiores en la almohadilla y sujeta las asas con un agarre supino. Mantén la espalda recta y los codos colocados sobre la almohadilla. Exhala y flexiona los antebrazos hacia los brazos superiores, contrayendo los bíceps. Haz una pausa breve en la parte más alta del movimiento, contrayendo los bíceps. Inhala y baja lentamente las asas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y colócate en la máquina de palanca.",
      "Coloca los brazos superiores en la almohadilla y sujeta las asas con un agarre supino.",
      "Mantén la espalda recta y los codos colocados sobre la almohadilla.",
      "Exhala y flexiona los antebrazos hacia los brazos superiores, contrayendo los bíceps.",
      "Haz una pausa breve en la parte más alta del movimiento, contrayendo los bíceps.",
      "Inhala y baja lentamente las asas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "pull-up": {
    "instructions": "Cuélgate de una barra de dominadas con las palmas hacia afuera y los brazos completamente extendidos. Activa el core y junta los omóplatos. Tira de tu cuerpo hacia la barra flexionando los codos y llevando el pecho hacia la barra. Haz una pausa en la parte alta del movimiento y luego baja lentamente el cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Cuélgate de una barra de dominadas con las palmas hacia afuera y los brazos completamente extendidos.",
      "Activa el core y junta los omóplatos.",
      "Tira de tu cuerpo hacia la barra flexionando los codos y llevando el pecho hacia la barra.",
      "Haz una pausa en la parte alta del movimiento y luego baja lentamente el cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "push-up": {
    "instructions": "Comienza en una posición de plancha alta con las manos un poco más separadas que la anchura de los hombros y los pies juntos. Activa el core y baja el cuerpo hacia el suelo flexionando los codos, manteniendo el cuerpo en línea recta. Haz una pausa cuando el pecho esté justo por encima del suelo y luego empújate de vuelta a la posición inicial estirando los brazos. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en una posición de plancha alta con las manos un poco más separadas que la anchura de los hombros y los pies juntos.",
      "Activa el core y baja el cuerpo hacia el suelo flexionando los codos, manteniendo el cuerpo en línea recta.",
      "Haz una pausa cuando el pecho esté justo por encima del suelo y luego empújate de vuelta a la posición inicial estirando los brazos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "push-up-shoulder-tap": {
    "instructions": "Comienza en una posición de plancha alta con las manos un poco más separadas que la anchura de los hombros y el cuerpo en línea recta desde la cabeza hasta los talones. Baja el cuerpo hacia el suelo flexionando los codos, manteniéndolos cerca de los costados. Mientras empujas hacia arriba, levanta la mano derecha del suelo y toca el hombro izquierdo. Vuelve a colocar la mano derecha en el suelo y repite la flexión, esta vez levantando la mano izquierda y tocando el hombro derecho. Continúa alternando los toques de hombro en cada repetición de la flexión. Mantén el core estable y evita una rotación excesiva de la cadera durante todo el ejercicio. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en una posición de plancha alta con las manos un poco más separadas que la anchura de los hombros y el cuerpo en línea recta desde la cabeza hasta los talones.",
      "Baja el cuerpo hacia el suelo flexionando los codos, manteniéndolos cerca de los costados.",
      "Mientras empujas hacia arriba, levanta la mano derecha del suelo y toca el hombro izquierdo.",
      "Vuelve a colocar la mano derecha en el suelo y repite la flexión, esta vez levantando la mano izquierda y tocando el hombro derecho.",
      "Continúa alternando los toques de hombro en cada repetición de la flexión.",
      "Mantén el core estable y evita una rotación excesiva de la cadera durante todo el ejercicio.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "rack-pull": {
    "instructions": "Coloca una barra en un soporte a la altura de la rodilla. Ponte de pie con los pies separados a la altura de los hombros, los dedos de los pies ligeramente hacia afuera. Flexiona las caderas y las rodillas para bajar y agarrar la barra con un agarre pronado, manos separadas a la altura de los hombros. Activa el core y levanta la barra extendiendo las caderas y las rodillas, llevando los hombros hacia atrás y apretando los glúteos en la parte alta. Baja la barra de vuelta a la posición inicial flexionando las caderas y las rodillas. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca una barra en un soporte a la altura de la rodilla.",
      "Ponte de pie con los pies separados a la altura de los hombros, los dedos de los pies ligeramente hacia afuera.",
      "Flexiona las caderas y las rodillas para bajar y agarrar la barra con un agarre pronado, manos separadas a la altura de los hombros.",
      "Activa el core y levanta la barra extendiendo las caderas y las rodillas, llevando los hombros hacia atrás y apretando los glúteos en la parte alta.",
      "Baja la barra de vuelta a la posición inicial flexionando las caderas y las rodillas.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "rear-delt-fly": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano. Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta. Extiende los brazos rectos hacia el suelo, con las palmas mirándose entre sí. Manteniendo una ligera flexión en los codos, levanta los brazos hacia los lados y aprieta los omóplatos entre sí. Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sostén una mancuerna en cada mano.",
      "Flexiona ligeramente las rodillas e inclínate hacia adelante desde las caderas, manteniendo la espalda recta.",
      "Extiende los brazos rectos hacia el suelo, con las palmas mirándose entre sí.",
      "Manteniendo una ligera flexión en los codos, levanta los brazos hacia los lados y aprieta los omóplatos entre sí.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente los brazos de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "reverse-crunch": {
    "instructions": "Túmbate boca arriba con los brazos extendidos a los lados del cuerpo. Flexiona las rodillas y levanta los pies del suelo, llevando los muslos perpendiculares al suelo. Contrae el abdomen y eleva las caderas del suelo, llevando las rodillas hacia el pecho. Haz una pausa por un momento en la parte superior, luego baja lentamente las caderas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate boca arriba con los brazos extendidos a los lados del cuerpo.",
      "Flexiona las rodillas y levanta los pies del suelo, llevando los muslos perpendiculares al suelo.",
      "Contrae el abdomen y eleva las caderas del suelo, llevando las rodillas hacia el pecho.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las caderas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "reverse-curl": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con un agarre pronado, con las palmas hacia abajo. Mantén los brazos superiores fijos y exhala mientras levantas la barra hacia arriba, contrayendo los bíceps. Continúa levantando la barra hasta que los bíceps estén completamente contraídos y la barra esté a la altura de los hombros. Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps. Inhala mientras bajas lentamente la barra de vuelta a la posición inicial, manteniendo los brazos superiores fijos. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con un agarre pronado, con las palmas hacia abajo.",
      "Mantén los brazos superiores fijos y exhala mientras levantas la barra hacia arriba, contrayendo los bíceps.",
      "Continúa levantando la barra hasta que los bíceps estén completamente contraídos y la barra esté a la altura de los hombros.",
      "Mantén la posición contraída durante una breve pausa mientras aprietas los bíceps.",
      "Inhala mientras bajas lentamente la barra de vuelta a la posición inicial, manteniendo los brazos superiores fijos.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "reverse-hyperextension": {
    "instructions": "Ajusta la máquina de palanca a tu cuerpo y asegura los pies en las almohadillas para los pies. Túmbate boca abajo en la máquina con la parte superior del cuerpo colgando fuera del borde y las caderas apoyadas en la almohadilla. Cruza los brazos sobre el pecho o colócalos detrás de la cabeza. Activa los glúteos y los isquiotibiales para levantar las piernas hacia arriba hasta que queden paralelas al suelo. Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina de palanca a tu cuerpo y asegura los pies en las almohadillas para los pies.",
      "Túmbate boca abajo en la máquina con la parte superior del cuerpo colgando fuera del borde y las caderas apoyadas en la almohadilla.",
      "Cruza los brazos sobre el pecho o colócalos detrás de la cabeza.",
      "Activa los glúteos y los isquiotibiales para levantar las piernas hacia arriba hasta que queden paralelas al suelo.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las piernas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "romanian-deadlift": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y los dedos de los pies apuntando hacia delante. Sujeta la barra con un agarre pronado, manos un poco más separadas que el ancho de los hombros. Flexiona las caderas, manteniendo la espalda recta y las rodillas ligeramente flexionadas. Baja la barra hacia el suelo, manteniéndola cerca del cuerpo. Siente el estiramiento en los isquiotibiales mientras bajas la barra. Cuando sientas el estiramiento en los isquiotibiales, empuja las caderas hacia delante y ponte de pie. Aprieta los glúteos en la parte alta del movimiento. Baja la barra de vuelta a la posición inicial y repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y los dedos de los pies apuntando hacia delante.",
      "Sujeta la barra con un agarre pronado, manos un poco más separadas que el ancho de los hombros.",
      "Flexiona las caderas, manteniendo la espalda recta y las rodillas ligeramente flexionadas.",
      "Baja la barra hacia el suelo, manteniéndola cerca del cuerpo.",
      "Siente el estiramiento en los isquiotibiales mientras bajas la barra.",
      "Cuando sientas el estiramiento en los isquiotibiales, empuja las caderas hacia delante y ponte de pie.",
      "Aprieta los glúteos en la parte alta del movimiento.",
      "Baja la barra de vuelta a la posición inicial y repite el número de repeticiones deseado."
    ]
  },
  "russian-twist": {
    "instructions": "Siéntate en el suelo con las rodillas flexionadas y los pies apoyados en el suelo. Inclínate ligeramente hacia atrás manteniendo la espalda recta y el core activado. Junta las manos frente al pecho o sujeta una pesa si lo deseas. Levanta los pies del suelo, equilibrándote sobre los isquiones. Gira el torso hacia la derecha, llevando las manos o la pesa hacia el lado derecho del cuerpo. Haz una pausa por un momento, luego gira el torso hacia la izquierda, llevando las manos o la pesa hacia el lado izquierdo del cuerpo. Continúa alternando lados durante el número de repeticiones deseado.",
    "steps": [
      "Siéntate en el suelo con las rodillas flexionadas y los pies apoyados en el suelo.",
      "Inclínate ligeramente hacia atrás manteniendo la espalda recta y el core activado.",
      "Junta las manos frente al pecho o sujeta una pesa si lo deseas.",
      "Levanta los pies del suelo, equilibrándote sobre los isquiones.",
      "Gira el torso hacia la derecha, llevando las manos o la pesa hacia el lado derecho del cuerpo.",
      "Haz una pausa por un momento, luego gira el torso hacia la izquierda, llevando las manos o la pesa hacia el lado izquierdo del cuerpo.",
      "Continúa alternando lados durante el número de repeticiones deseado."
    ]
  },
  "seated-calf-raise": {
    "instructions": "Ajusta la altura del asiento de modo que las rodillas queden ligeramente flexionadas y los pies queden planos sobre la placa para los pies. Coloca los dedos de los pies sobre la placa para los pies, con los talones colgando fuera del borde. Sujeta las asas o los lados del asiento para mayor estabilidad. Empuja con la parte delantera de los pies para elevar los talones tan alto como sea posible. Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento de modo que las rodillas queden ligeramente flexionadas y los pies queden planos sobre la placa para los pies.",
      "Coloca los dedos de los pies sobre la placa para los pies, con los talones colgando fuera del borde.",
      "Sujeta las asas o los lados del asiento para mayor estabilidad.",
      "Empuja con la parte delantera de los pies para elevar los talones tan alto como sea posible.",
      "Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "seated-dumbbell-press": {
    "instructions": "Siéntate en un banco con una mancuerna en cada mano, apoyadas en los muslos. Sube las mancuernas hasta la altura de los hombros, con las palmas hacia adelante. Presiona las mancuernas hacia arriba hasta que los brazos queden completamente extendidos por encima de la cabeza. Haz una pausa por un momento en la parte superior, luego baja lentamente las mancuernas de vuelta a la altura de los hombros. Repite el número de repeticiones deseado.",
    "steps": [
      "Siéntate en un banco con una mancuerna en cada mano, apoyadas en los muslos.",
      "Sube las mancuernas hasta la altura de los hombros, con las palmas hacia adelante.",
      "Presiona las mancuernas hacia arriba hasta que los brazos queden completamente extendidos por encima de la cabeza.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las mancuernas de vuelta a la altura de los hombros.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "seated-leg-curl": {
    "instructions": "Ajusta la máquina a tu cuerpo y siéntate en ella con la espalda apoyada en el respaldo. Coloca la parte baja de las piernas debajo de la palanca acolchada, justo por encima de los tobillos. Sujeta las asas a los lados de la máquina para mayor apoyo. Manteniendo la parte superior de las piernas inmóvil, exhala y flexiona las piernas hacia arriba todo lo que puedas. Mantén la posición contraída durante una pausa breve mientras aprietas los isquiotibiales. Inhala y baja lentamente la palanca de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina a tu cuerpo y siéntate en ella con la espalda apoyada en el respaldo.",
      "Coloca la parte baja de las piernas debajo de la palanca acolchada, justo por encima de los tobillos.",
      "Sujeta las asas a los lados de la máquina para mayor apoyo.",
      "Manteniendo la parte superior de las piernas inmóvil, exhala y flexiona las piernas hacia arriba todo lo que puedas.",
      "Mantén la posición contraída durante una pausa breve mientras aprietas los isquiotibiales.",
      "Inhala y baja lentamente la palanca de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "seated-row": {
    "instructions": "Siéntate en la máquina de remo con cable con los pies planos sobre los apoyapiés y las rodillas ligeramente flexionadas. Sujeta las agarraderas con un agarre prono, manteniendo la espalda recta y los hombros relajados. Jala las agarraderas hacia el cuerpo, apretando los omóplatos entre sí. Haz una pausa por un momento en el punto máximo del movimiento, luego suelta lentamente las agarraderas de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Siéntate en la máquina de remo con cable con los pies planos sobre los apoyapiés y las rodillas ligeramente flexionadas.",
      "Sujeta las agarraderas con un agarre prono, manteniendo la espalda recta y los hombros relajados.",
      "Jala las agarraderas hacia el cuerpo, apretando los omóplatos entre sí.",
      "Haz una pausa por un momento en el punto máximo del movimiento, luego suelta lentamente las agarraderas de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "shrug": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra frente a ti con un agarre pronado. Mantén los brazos rectos y la espalda recta durante todo el ejercicio. Levanta los hombros hacia las orejas lo más alto posible, apretando los trapecios en la parte alta. Mantén la posición por un momento y luego baja lentamente los hombros de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra frente a ti con un agarre pronado.",
      "Mantén los brazos rectos y la espalda recta durante todo el ejercicio.",
      "Levanta los hombros hacia las orejas lo más alto posible, apretando los trapecios en la parte alta.",
      "Mantén la posición por un momento y luego baja lentamente los hombros de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "side-lying-hip-abduction": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y las manos en las caderas. Traslada el peso a una pierna y levanta la pierna opuesta hacia el lado, manteniéndola recta. Haz una pausa por un momento en la posición alta, luego baja lentamente la pierna de nuevo a la posición inicial. Repite del otro lado. Continúa alternando lados durante el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y las manos en las caderas.",
      "Traslada el peso a una pierna y levanta la pierna opuesta hacia el lado, manteniéndola recta.",
      "Haz una pausa por un momento en la posición alta, luego baja lentamente la pierna de nuevo a la posición inicial.",
      "Repite del otro lado.",
      "Continúa alternando lados durante el número de repeticiones deseado."
    ]
  },
  "single-leg-romanian-deadlift": {
    "instructions": "Ponte de pie con los pies separados a la altura de las caderas, sujetando una mancuerna con la mano derecha. Traslada tu peso a la pierna izquierda y levanta el pie derecho ligeramente del suelo. Manteniendo la espalda recta, inclínate hacia adelante desde las caderas y baja la mancuerna hacia el suelo. Al mismo tiempo, extiende la pierna derecha recta hacia atrás, manteniendo una ligera flexión en la rodilla izquierda. Baja la mancuerna hasta que tu torso y tu pierna derecha queden paralelos al suelo. Haz una pausa por un momento, luego activa los glúteos y los isquiotibiales para volver a la posición inicial. Repite el número de repeticiones deseado, luego cambia de lado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de las caderas, sujetando una mancuerna con la mano derecha.",
      "Traslada tu peso a la pierna izquierda y levanta el pie derecho ligeramente del suelo.",
      "Manteniendo la espalda recta, inclínate hacia adelante desde las caderas y baja la mancuerna hacia el suelo.",
      "Al mismo tiempo, extiende la pierna derecha recta hacia atrás, manteniendo una ligera flexión en la rodilla izquierda.",
      "Baja la mancuerna hasta que tu torso y tu pierna derecha queden paralelos al suelo.",
      "Haz una pausa por un momento, luego activa los glúteos y los isquiotibiales para volver a la posición inicial.",
      "Repite el número de repeticiones deseado, luego cambia de lado."
    ]
  },
  "sissy-squat": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y los dedos de los pies ligeramente hacia afuera. Sujétate de un objeto estable para mantener el equilibrio si es necesario. Baja lentamente el cuerpo doblando las rodillas e inclinándote hacia atrás, manteniendo el torso erguido. Continúa bajando hasta que los muslos queden paralelos al suelo o tan lejos como puedas llegar cómodamente. Haz una pausa breve y luego empuja con los talones para volver a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y los dedos de los pies ligeramente hacia afuera.",
      "Sujétate de un objeto estable para mantener el equilibrio si es necesario.",
      "Baja lentamente el cuerpo doblando las rodillas e inclinándote hacia atrás, manteniendo el torso erguido.",
      "Continúa bajando hasta que los muslos queden paralelos al suelo o tan lejos como puedas llegar cómodamente.",
      "Haz una pausa breve y luego empuja con los talones para volver a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "skater-hop": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros. Dobla ligeramente las rodillas y salta hacia la derecha, aterrizando sobre el pie derecho. Al aterrizar, balancea la pierna izquierda detrás de la pierna derecha y toca el suelo con los dedos del pie izquierdo. Salta inmediatamente hacia la izquierda, aterrizando sobre el pie izquierdo. Al aterrizar, balancea la pierna derecha detrás de la pierna izquierda y toca el suelo con los dedos del pie derecho. Continúa alternando los lados, saltando y tocando el suelo con cada pierna. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros.",
      "Dobla ligeramente las rodillas y salta hacia la derecha, aterrizando sobre el pie derecho.",
      "Al aterrizar, balancea la pierna izquierda detrás de la pierna derecha y toca el suelo con los dedos del pie izquierdo.",
      "Salta inmediatamente hacia la izquierda, aterrizando sobre el pie izquierdo.",
      "Al aterrizar, balancea la pierna derecha detrás de la pierna izquierda y toca el suelo con los dedos del pie derecho.",
      "Continúa alternando los lados, saltando y tocando el suelo con cada pierna.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "smith-machine-bench-press": {
    "instructions": "Ajusta la altura de la barra de la máquina Smith a la altura del pecho. Túmbate en el banco con los pies firmemente apoyados en el suelo. Sujeta la barra con agarre prono, un poco más separado que el ancho de los hombros. Suelta la barra del soporte y bájala hacia el pecho, manteniendo los codos pegados al cuerpo. Haz una pausa por un momento cuando la barra toque el pecho. Empuja la barra de vuelta a la posición inicial, extendiendo los brazos por completo. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura de la barra de la máquina Smith a la altura del pecho.",
      "Túmbate en el banco con los pies firmemente apoyados en el suelo.",
      "Sujeta la barra con agarre prono, un poco más separado que el ancho de los hombros.",
      "Suelta la barra del soporte y bájala hacia el pecho, manteniendo los codos pegados al cuerpo.",
      "Haz una pausa por un momento cuando la barra toque el pecho.",
      "Empuja la barra de vuelta a la posición inicial, extendiendo los brazos por completo.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "smith-machine-squat": {
    "instructions": "Configura la máquina Smith con la barra a una altura adecuada para tu sentadilla. Ponte de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera. Colócate debajo de la barra, apoyándola en la parte alta de los trapecios y los hombros. Agarra la barra con un agarre amplio, un poco más ancho que la separación de los hombros. Activa el core y suelta la barra del soporte, dando un paso atrás para alejarte del soporte. Manteniendo el pecho elevado y la espalda recta, inicia la sentadilla doblando las caderas y las rodillas. Baja el cuerpo hasta que los muslos queden paralelos al suelo o un poco por debajo. Haz una pausa por un momento en la posición baja, luego empuja con los talones para volver a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Configura la máquina Smith con la barra a una altura adecuada para tu sentadilla.",
      "Ponte de pie con los pies separados a la altura de los hombros, con los dedos de los pies ligeramente hacia afuera.",
      "Colócate debajo de la barra, apoyándola en la parte alta de los trapecios y los hombros.",
      "Agarra la barra con un agarre amplio, un poco más ancho que la separación de los hombros.",
      "Activa el core y suelta la barra del soporte, dando un paso atrás para alejarte del soporte.",
      "Manteniendo el pecho elevado y la espalda recta, inicia la sentadilla doblando las caderas y las rodillas.",
      "Baja el cuerpo hasta que los muslos queden paralelos al suelo o un poco por debajo.",
      "Haz una pausa por un momento en la posición baja, luego empuja con los talones para volver a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "standing-calf-raise": {
    "instructions": "Ajusta la máquina a tu altura y ponte de pie con los pies separados a la altura de los hombros. Coloca los hombros debajo de las almohadillas y sujétate de las asas para mayor estabilidad. Eleva los talones tan alto como puedas extendiendo los tobillos. Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la máquina a tu altura y ponte de pie con los pies separados a la altura de los hombros.",
      "Coloca los hombros debajo de las almohadillas y sujétate de las asas para mayor estabilidad.",
      "Eleva los talones tan alto como puedas extendiendo los tobillos.",
      "Haz una pausa breve en la parte alta y luego baja lentamente los talones de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "standing-dumbbell-press": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros, sujetando una mancuerna en cada mano a la altura de los hombros, con las palmas hacia adelante. Presiona las mancuernas hacia arriba hasta que los brazos queden completamente extendidos por encima de la cabeza. Haz una pausa por un momento en la parte superior, luego baja lentamente las mancuernas de vuelta a la altura de los hombros. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros, sujetando una mancuerna en cada mano a la altura de los hombros, con las palmas hacia adelante.",
      "Presiona las mancuernas hacia arriba hasta que los brazos queden completamente extendidos por encima de la cabeza.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente las mancuernas de vuelta a la altura de los hombros.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "step-up": {
    "instructions": "Ponte de pie frente a un banco o escalón con una mancuerna en cada mano, con las palmas hacia tu cuerpo. Coloca el pie derecho sobre el banco o escalón, asegurándote de que todo el pie esté en contacto con la superficie. Empuja con el talón derecho y sube el cuerpo sobre el banco o escalón, enderezando la pierna derecha. Sube el pie izquierdo hasta el banco o escalón, quedando completamente erguido. Baja con el pie izquierdo, seguido del pie derecho, volviendo a la posición inicial. Repite el número de repeticiones deseado, luego cambia de pierna.",
    "steps": [
      "Ponte de pie frente a un banco o escalón con una mancuerna en cada mano, con las palmas hacia tu cuerpo.",
      "Coloca el pie derecho sobre el banco o escalón, asegurándote de que todo el pie esté en contacto con la superficie.",
      "Empuja con el talón derecho y sube el cuerpo sobre el banco o escalón, enderezando la pierna derecha.",
      "Sube el pie izquierdo hasta el banco o escalón, quedando completamente erguido.",
      "Baja con el pie izquierdo, seguido del pie derecho, volviendo a la posición inicial.",
      "Repite el número de repeticiones deseado, luego cambia de pierna."
    ]
  },
  "straight-arm-pulldown": {
    "instructions": "Coloca una barra recta en la polea alta de una máquina de cable. Ponte de pie frente a la máquina con los pies separados a la altura de los hombros. Sujeta la barra con un agarre prono, manteniendo los brazos rectos y las palmas hacia abajo. Activa los dorsales y tira de la barra hacia abajo, hacia los muslos, manteniendo los brazos rectos durante todo el movimiento. Haz una pausa por un momento en la parte baja y luego regresa lentamente la barra a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Coloca una barra recta en la polea alta de una máquina de cable.",
      "Ponte de pie frente a la máquina con los pies separados a la altura de los hombros.",
      "Sujeta la barra con un agarre prono, manteniendo los brazos rectos y las palmas hacia abajo.",
      "Activa los dorsales y tira de la barra hacia abajo, hacia los muslos, manteniendo los brazos rectos durante todo el movimiento.",
      "Haz una pausa por un momento en la parte baja y luego regresa lentamente la barra a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "sumo-deadlift": {
    "instructions": "Ponte de pie con los pies más separados que el ancho de los hombros, con las puntas de los pies hacia afuera. Coloca una barra en el suelo frente a ti, centrada entre los pies. Flexiona las rodillas y baja las caderas, manteniendo la espalda recta y el pecho elevado, para sujetar la barra con agarre prono. Activa el core y empuja con los talones para levantar la barra del suelo, extendiendo las caderas y las rodillas simultáneamente. Al levantar, mantén el pecho elevado y la espalda recta, y empuja las caderas hacia adelante para activar completamente los glúteos. Haz una pausa breve en la parte más alta, luego baja lentamente la barra de vuelta a la posición inicial, manteniendo el control durante todo el movimiento. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies más separados que el ancho de los hombros, con las puntas de los pies hacia afuera.",
      "Coloca una barra en el suelo frente a ti, centrada entre los pies.",
      "Flexiona las rodillas y baja las caderas, manteniendo la espalda recta y el pecho elevado, para sujetar la barra con agarre prono.",
      "Activa el core y empuja con los talones para levantar la barra del suelo, extendiendo las caderas y las rodillas simultáneamente.",
      "Al levantar, mantén el pecho elevado y la espalda recta, y empuja las caderas hacia adelante para activar completamente los glúteos.",
      "Haz una pausa breve en la parte más alta, luego baja lentamente la barra de vuelta a la posición inicial, manteniendo el control durante todo el movimiento.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "t-bar-row": {
    "instructions": "Ajusta la altura del asiento y la posición de la placa para los pies para asegurar una alineación correcta. Siéntate en la máquina con el pecho contra la almohadilla y los pies planos sobre la placa para los pies. Agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros. Mantén la espalda recta y activa el core. Tira de las asas hacia el torso, juntando los omóplatos. Haz una pausa en el punto de máxima contracción y luego suelta lentamente las asas hasta la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ajusta la altura del asiento y la posición de la placa para los pies para asegurar una alineación correcta.",
      "Siéntate en la máquina con el pecho contra la almohadilla y los pies planos sobre la placa para los pies.",
      "Agarra las agarraderas con un agarre prono, un poco más separadas que el ancho de los hombros.",
      "Mantén la espalda recta y activa el core.",
      "Tira de las asas hacia el torso, juntando los omóplatos.",
      "Haz una pausa en el punto de máxima contracción y luego suelta lentamente las asas hasta la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "trap-bar-deadlift": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y la barra hexagonal en el suelo frente a ti. Flexiona las caderas y las rodillas para bajar y agarra las asas de la barra hexagonal con un agarre prono. Mantén la espalda recta y el pecho elevado mientras comienzas a levantar la barra hexagonal del suelo extendiendo las caderas y las rodillas. Al levantar, concéntrate en empujar con los talones y contraer los glúteos en la parte superior del movimiento. Baja la barra hexagonal de nuevo al suelo flexionando las caderas y las rodillas, manteniendo la espalda recta durante todo el movimiento. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y la barra hexagonal en el suelo frente a ti.",
      "Flexiona las caderas y las rodillas para bajar y agarra las asas de la barra hexagonal con un agarre prono.",
      "Mantén la espalda recta y el pecho elevado mientras comienzas a levantar la barra hexagonal del suelo extendiendo las caderas y las rodillas.",
      "Al levantar, concéntrate en empujar con los talones y contraer los glúteos en la parte superior del movimiento.",
      "Baja la barra hexagonal de nuevo al suelo flexionando las caderas y las rodillas, manteniendo la espalda recta durante todo el movimiento.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "upright-row": {
    "instructions": "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con agarre prono, manos un poco más separadas que el ancho de los hombros. Deja que la barra cuelgue frente a los muslos, con los brazos completamente extendidos. Manteniendo la espalda recta y el core activado, exhala y levanta la barra en línea recta hacia la barbilla, guiando el movimiento con los codos. Haz una pausa breve en la parte más alta, luego inhala y baja lentamente la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Ponte de pie con los pies separados a la altura de los hombros y sujeta una barra con agarre prono, manos un poco más separadas que el ancho de los hombros.",
      "Deja que la barra cuelgue frente a los muslos, con los brazos completamente extendidos.",
      "Manteniendo la espalda recta y el core activado, exhala y levanta la barra en línea recta hacia la barbilla, guiando el movimiento con los codos.",
      "Haz una pausa breve en la parte más alta, luego inhala y baja lentamente la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "weighted-crunch": {
    "instructions": "Túmbate sobre tu espalda con las rodillas flexionadas y los pies apoyados en el suelo. Sostén un disco de peso o una mancuerna sobre el pecho. Activa el abdomen y levanta la parte superior del cuerpo del suelo, curvándote hacia adelante hasta que los omóplatos se separen del suelo. Haz una pausa por un momento en la parte superior, luego baja lentamente la parte superior del cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Túmbate sobre tu espalda con las rodillas flexionadas y los pies apoyados en el suelo.",
      "Sostén un disco de peso o una mancuerna sobre el pecho.",
      "Activa el abdomen y levanta la parte superior del cuerpo del suelo, curvándote hacia adelante hasta que los omóplatos se separen del suelo.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente la parte superior del cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "weighted-pull-up": {
    "instructions": "Sujeta la barra de dominadas con un agarre prono, un poco más ancho que la altura de los hombros. Cuélgate de la barra con los brazos completamente extendidos y el cuerpo recto. Activa los músculos de la espalda y tira de tu cuerpo hacia arriba, hacia la barra, manteniendo los codos cerca del cuerpo. Continúa subiendo hasta que la barbilla quede por encima de la barra. Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Sujeta la barra de dominadas con un agarre prono, un poco más ancho que la altura de los hombros.",
      "Cuélgate de la barra con los brazos completamente extendidos y el cuerpo recto.",
      "Activa los músculos de la espalda y tira de tu cuerpo hacia arriba, hacia la barra, manteniendo los codos cerca del cuerpo.",
      "Continúa subiendo hasta que la barbilla quede por encima de la barra.",
      "Haz una pausa por un momento en la parte superior, luego baja lentamente el cuerpo de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "wide-push-up": {
    "instructions": "Comienza en una posición de plancha alta con las manos más separadas que la anchura de los hombros. Mantén el cuerpo en línea recta de la cabeza a los pies. Baja el pecho hacia el suelo flexionando los codos, manteniéndolos cerca de los costados. Empuja con las palmas para extender los brazos y regresar a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Comienza en una posición de plancha alta con las manos más separadas que la anchura de los hombros.",
      "Mantén el cuerpo en línea recta de la cabeza a los pies.",
      "Baja el pecho hacia el suelo flexionando los codos, manteniéndolos cerca de los costados.",
      "Empuja con las palmas para extender los brazos y regresar a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
  "worlds-greatest-stretch": {
    "instructions": "Comienza en posición de zancada con el pie derecho adelante y el pie izquierdo atrás. Coloca las manos en el suelo a ambos lados de tu pie derecho. Baja la rodilla izquierda hacia el suelo y extiende la pierna derecha, manteniendo el pie derecho plano sobre el suelo. Gira el torso hacia la derecha, extendiendo el brazo derecho hacia el techo. Mantén esta posición durante unos segundos, luego vuelve a la posición inicial. Cambia de lado y repite el estiramiento con el pie izquierdo adelante.",
    "steps": [
      "Comienza en posición de zancada con el pie derecho adelante y el pie izquierdo atrás.",
      "Coloca las manos en el suelo a ambos lados de tu pie derecho.",
      "Baja la rodilla izquierda hacia el suelo y extiende la pierna derecha, manteniendo el pie derecho plano sobre el suelo.",
      "Gira el torso hacia la derecha, extendiendo el brazo derecho hacia el techo.",
      "Mantén esta posición durante unos segundos, luego vuelve a la posición inicial.",
      "Cambia de lado y repite el estiramiento con el pie izquierdo adelante."
    ]
  },
  "wrist-curl": {
    "instructions": "Siéntate en un banco con los pies planos en el suelo y los antebrazos apoyados sobre los muslos, sujetando una barra con agarre supino. Deja que la barra ruede hacia las puntas de los dedos, manteniendo las muñecas rectas. Enrolla lentamente la barra hacia los antebrazos flexionando las muñecas. Haz una pausa breve en la parte alta y luego baja lentamente la barra de vuelta a la posición inicial. Repite el número de repeticiones deseado.",
    "steps": [
      "Siéntate en un banco con los pies planos en el suelo y los antebrazos apoyados sobre los muslos, sujetando una barra con agarre supino.",
      "Deja que la barra ruede hacia las puntas de los dedos, manteniendo las muñecas rectas.",
      "Enrolla lentamente la barra hacia los antebrazos flexionando las muñecas.",
      "Haz una pausa breve en la parte alta y luego baja lentamente la barra de vuelta a la posición inicial.",
      "Repite el número de repeticiones deseado."
    ]
  },
};
