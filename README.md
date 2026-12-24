## Cambiar imágenes
- Polaroids de portada: reemplazá polaroids/izquierda.png y polaroids/derecha.png.
- Los premios usan las carpetas postales y wallpaper. El orden de los días está en mis-fotos.js. La carpeta premios conserva los fondos anteriores.
- Otros nombres o formatos: editá mis-fotos.js. No renombres la extensión de una imagen sin convertirla.
- Tarjetas opcionales: canva/1.png a canva/24.png. Las ilustraciones por defecto son de [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), licencia MIT en arte/LICENSE.txt.
- Guardá y recargá con Ctrl + F5. Si publicás en GitHub Pages, las fotos y premios serán accesibles públicamente.

# Nuestro diciembre ♥
Abre index.html con doble clic. Funciona sin instalar nada y sin conexión.

## Personalizar en VS Code
1. Abre regalos.js. Cambia para, de y anio. Las 24 filas siguen el orden de diciembre.
2. Para añadir fotos, crea la carpeta fotos junto a index.html y sigue el ejemplo de regalos.js. Respeta mayúsculas y minúsculas.
3. Pon vistaPrevia en true para probar las 24 cartas sin guardar nuevas aperturas. Guarda y recarga. Vuelve a false antes de compartir.
4. El calendario usa la hora de Venezuela (America/Caracas) y guarda las aperturas en ese navegador y dirección. Los días anteriores siguen disponibles. Las animaciones respetan la opción del dispositivo para reducir el movimiento.

## GitHub Pages
El proyecto es estático y usa rutas relativas. En VS Code, desde Control de código fuente, crea el primer commit y usa Publish Branch para subirlo a GitHub. En el repositorio, configura Settings → Pages → Deploy from a branch → main → / (root) y guarda.

Revisa los textos y fotos antes de publicar. Una web pública permite leer todos los archivos, incluso las sorpresas que aún tienen candado.

## Para continuar con Copilot
Mantén la web estática sin dependencias. Edita los apodos, cartas, fotos y fecha en regalos.js. La estructura está en index.html, las ilustraciones SVG en dibujos.js, los estilos y animaciones en estilos.css y la apertura 3D, fechas y progreso en calendario.js. Comprueba los cambios en móvil y escritorio.

Las dedicatorias adaptadas de adaptados en sorpresas.js tienen prioridad sobre las originales de regalos.js. Las fotos de las dedicatorias se toman de juegos.js o regalos.js. Los juegos de buscar figuras tienen tres niveles antes del premio.

## Juegos y premios
Editá las primeras 24 filas de la lista dias de juegos.js. Cada día admite un tipo de juego, título, número de ilustración, frase del fondo, foto opcional y archivo opcional. Hay ocho tipos disponibles (busca, gira, arma, pares, ritmo, atrapa, luces y orden). Si ponés un archivo, el botón lo descarga en lugar del fondo generado. El código de las partidas está en jugar. No hace falta instalar nada.

