// Cambia estas líneas a tu gusto. Guarda y recarga la página.
const para = "My Husband";
const de = "Tu persona favorita";
const anio = 2026;
const vistaPrevia = false; // true abre todos los días sin guardar el progreso.

// Cada fila es un día, del 1 al 24. Puedes añadir una foto al final.
// Ejemplo: ["Un recuerdo", "¿Volvemos algún día?", "fotos/viaje.jpg"],
const regalos = [
  ["Empieza diciembre", "Gatito, quería regalarte algo que durara más que el ratito de quitarle el papel. Así que aquí van 24 maneras de decirte que te quiero. La primera viene con un beso. Ven a buscarlo."],
  ["Chocolate para dos", "Chocolatito, hoy invito yo al chocolate caliente. Tú eliges si le ponemos canela o nubes, y yo me encargo de que haya algo rico para mojar."],
  ["Mi parte favorita", "Mi cielo, a veces me pasa algo pequeñito y enseguida pienso «esto se lo tengo que contar». Me encanta que seas tú quien me viene a la cabeza."],
  ["Vale por una siesta", "Gatito, este vale incluye manta, sitio en mi hombro y permiso para quedarte con el lado bueno del sofá. No caduca."],
  ["Nuestra banda sonora", "Amor, elige una canción que te recuerde a mí. Yo elegiré otra que me recuerde a ti. Esta noche estrenamos una lista de los dos."],
  ["Una foto pendiente", "Hagámonos una foto con el temporizador. Una bonita y otra haciendo el ridículo. Tengo una ligera sospecha de cuál voy a poner de fondo."],
  ["Cita entre luces", "Gatito, vamos a pasear sin prisa y a elegir la ventana más bonita de Navidad. El camino de vuelta lo hacemos de la mano."],
  ["Tu risa", "Amor, me gusta cuando intentas contarme algo gracioso y te ríes antes de llegar al final. A veces ya me estoy riendo contigo sin saber de qué va la historia."],
  ["Noche de estreno", "Gatito, hoy el salón se convierte en cine. Tú eliges la película y yo preparo las palomitas. Se permite comentar todas las escenas."],
  ["Vale por un masaje", "Chocolatito, te regalo veinte minutos de masaje de hombros, con música a tu gusto. Para esos días en los que te llevas el mundo entero a cuestas."],
  ["Una pregunta para ti", "Amor, si pudiéramos volver a vivir diez minutos de nuestra historia, ¿cuáles elegirías? Piensa tu respuesta. Te cuento la mía cuando nos veamos."],
  ["A medio camino", "Gatito, ya van doce días. Te debo doce besos, que puedes cobrar juntos o por separado. Se aceptan pedidos por adelantado."],
  ["Algo dulce", "Chocolatito, hoy toca hacer galletas juntos. Cada uno decora una pensando en el otro. Prometo querer la mía aunque parezca una patata."],
  ["Aquí estoy", "Mi cielo, si hoy ha sido un día difícil, no tienes que encontrar las palabras. Puedes venir, apoyar la cabeza en mí y quedarte todo el tiempo que quieras."],
  ["Un baile en la cocina", "Gatito, pon una canción lenta y dame la mano. Tenemos tres minutos para aprender a bailar sin pisarnos. Y si hace falta, repetimos."],
  ["La cita de los cinco euros", "Tenemos cinco euros cada uno para buscar algo que haga sonreír al otro. Vale una flor, una chocolatina o la cosa más absurda de la tienda."],
  ["Lo que admiro de ti", "Amor, me gusta verte hablar de algo que te apasiona. Se te ilumina la cara y, aunque a veces me pierda un poco, me dan ganas de seguir escuchándote."],
  ["Desayuno en pijama", "Gatito, este vale es por un desayuno preparado por mí. Para canjearlo solo tienes que decirme qué te apetece y quedarte cinco minutitos más en la cama."],
  ["Un deseo compartido", "Amor, escribamos cada uno un plan que queramos hacer juntos el próximo año. Luego doblamos los papeles y sacamos uno al azar para ponerle fecha."],
  ["Modo avión", "Chocolatito, te regalo una hora sin pantallas. Solo tú, yo y esa conversación que empieza con cualquier tontería y acaba a las tantas."],
  ["Un rincón nuestro", "Mi cielo, quiero volver contigo a un sitio que signifique algo para los dos. Esta vez vamos a sacar una foto para recordar también el regreso."],
  ["Vale por un abrazo", "Chocolatito, te debo uno de esos largos, con los dos brazos y un besito en la frente al final. Puedes usar este vale tantas veces como quieras."],
  ["Antes de Navidad", "Gatito, mañana abrirás la última ventanita. Hoy quiero darte las gracias por todos los momentos tan normales que, por compartirlos contigo, se me quedan guardados."],
  ["Feliz Navidad, Amor", "Si pudiera envolver un pedacito de nuestro futuro, elegiría una mañana cualquiera. Tú medio dormido, dos tazas en la mesa y todo el día por delante para inventarnos un plan. Eso es lo que más ilusión me hace de quererte. Que todavía nos quedan tantas mañanas. Te amo. ♥"]
];
