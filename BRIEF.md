# MUSE

Marca ficticia de moda. Pieza 03: ecommerce donde la ropa se elige por cómo cae. Cada prenda cuelga en un perchero real en 3D y su tela se simula con el peso, la caída y la respuesta al aire de su tejido.

## Promesa

Ropa que se elige por cómo cae.

## Flujo

1. **El perchero.** Seis prendas, seis tejidos (seda, lino, lana, merino, organza y satén) colgadas en un perchero de latón con su sombra en la pared. El cursor es aire: al pasarlo, la ropa se mueve según su tela. Se puede agarrar una prenda y arrastrarla.
2. **Ordenar y filtrar por tela.** "Más fluida", "Más ligera" o "Precio" reordena las perchas, que se deslizan por la barra y hacen balancear la ropa. Los filtros por peso (ligero, medio, pesado o translúcido) dejan las prendas que no encajan como fantasmas al final del perchero.
3. **Ráfaga de aire.** Una ráfaga recorre el perchero de izquierda a derecha. La organza vuela, la lana apenas se mueve.
4. **Ficha.** Al tocar una prenda se abre su ficha: la prenda grande, medidores de peso, caída y aire, gramaje, composición, origen y cuidado, tallas y botón para añadir a la bolsa.
5. **Comparar la caída.** En la ficha se cuelga otra tela al lado y se lanza la misma ráfaga a las dos.
6. **Bolsa.** Líneas con talla, total y pago desactivado (demo).

## Qué demuestra

Ecommerce con una interacción propia y física real. Cada prenda es su foto de producto impresa sobre una tela simulada (Verlet, 609 partículas): quieta se ve como en cualquier tienda; al soplarla o agarrarla se mueve como su tejido. Ese comportamiento se deriva de datos de tejido (gramaje en g/m² y caída), no de animaciones a mano.

## Paleta

| Nombre | Hex | Uso |
| --- | --- | --- |
| Stone | `#E3DCD1` | Fondo, pared del perchero |
| Paper | `#F3EEE6` | Ficha, bolsa |
| Ink | `#1B1814` | Texto, botones |
| Muted | `#6E665B` | Texto secundario |
| Brass | `#8C6B3A` / `#A8844F` | Perchero, perchas, índices |

El color lo ponen las telas: terracota (seda), azul lavado (lino), camel (lana), salvia (merino), rosa empolvado (organza) y tinta (satén).

## Tipografía

- Display: Bodoni Moda
- UI: Geist
- Cifras: Geist Mono

## Caso de estudio

### Problema
El ecommerce de moda es una rejilla de fotos. Muestra el color y el corte, pero no lo que más importa al comprar ropa online y lo que más devoluciones causa: cómo es la tela. En una foto, una camisa de lino y una de satén parecen iguales.

### Decisión de diseño
La primera versión de MUSE era una boutique editorial con fotos de stock: se parecía a cualquier plantilla, tenía una imagen rota y mezclaba idiomas. Se archivó y se rehízo alrededor de una sola idea: vender por la caída. La tienda es un perchero; el cursor es aire y la mano agarra la tela. Los filtros y la ordenación hablan de tela (peso, fluidez, transparencia) y cambian el perchero físicamente. Una versión intermedia dibujaba las prendas en canvas; se cambió por fotos recortadas porque una tienda de ropa con ropa dibujada no da confianza para comprar. La identidad la ponen la luz, la sombra en la pared y la tipografía.

### Decisión técnica
- **Tela.** Cada prenda es una malla de 21 × 29 partículas integrada con Verlet, con restricciones estructurales y de flexión, 14 iteraciones por paso y paso fijo de 1/60 s. El gramaje define la respuesta al aire `(100/gsm)^0.7` y la amortiguación; la caída define la rigidez de flexión; el punto de merino tiene restricciones elásticas.
- **Fotos.** `scripts/cutout.py` recorta cada foto de su fondo blanco: el fondo es la zona casi blanca conectada al borde (los botones blancos se quedan), el contorno se suaviza y se le quita el blanco mezclado para que no haya halo, y los píxeles transparentes heredan el color vecino para que los mipmaps no blanqueen el borde. En la organza, el blanco que se ve a través de la tela se convierte en transparencia real. Salen WebP con alfa (unos 600 kB las seis) y `src/photos.json` con el borde superior de cada prenda y el ancho de hombros, detectado donde el borde cae más de ~58°.
- **Colgado.** En reposo la tela es plana y coincide con la foto. La percha sujeta todo lo que queda por encima del borde superior de la prenda entre los hombros y, fuera de ellos, por encima de la pendiente del hombro prolongada: las mangas cuelgan de tela invisible y se mueven libres. La percha va dentro de la prenda, detrás de la tela: solo asoma el gancho sobre el cuello (y la barra a través de la organza); la falda cuelga de pinzas por delante.
- **Materiales.** `MeshPhysicalMaterial` con la foto como mapa de color con alfa, *sheen* para el tacto textil y anisotropía en seda y satén. Cuando la tela se da la vuelta, el revés se oscurece un poco (`gl_FrontFacing`), como el interior de la prenda. Las sombras sobre la pared usan un `customDepthMaterial` con el alfa de la foto, así que la sombra tiene la forma de la prenda.
- **Interacción.** Raycast contra la malla con comprobación del alfa de la foto (solo se agarra la prenda, no la tela invisible). El cursor aporta viento proporcional a su velocidad. Las perchas se mueven con un muelle, de modo que reordenar hace balancear la ropa. Las etiquetas son HTML accesible proyectado desde 3D.
- **Accesibilidad y rendimiento.** Botones reales para cada prenda; en táctil se toca para abrir la ficha sin bloquear el scroll; `prefers-reduced-motion` quita la brisa y suaviza las ráfagas; lista de respaldo sin WebGL; la simulación se pausa fuera de pantalla y con la ficha abierta.

### Por qué una plantilla no puede
Ninguna plantilla de tienda simula la tela de cada producto a partir de su gramaje, ni deja agarrarla, soplarla o compararla con otra.

### Métricas objetivo
60 fps con seis prendas en un portátil de gama media; entender la interacción sin instrucciones en el primer viewport; sin scroll horizontal a 390 px. El JS de producción ocupa unos 221 kB gzip (sobre todo three.js) y las fotos unos 600 kB.

### Límites conocidos
- La simulación es ilustrativa: no hay colisión de la tela consigo misma ni con un cuerpo, y las prendas son fotos planas colgadas, no ropa cosida en 3D. Al girar, el revés muestra la misma foto, algo más oscura.
- Las fotos de producto están generadas con IA para la demo; las prendas no existen.
- Las cifras de tejido son verosímiles, pero inventadas.
- El pago está desactivado: es una demo.

## Versión anterior

La boutique editorial con fotos de stock está archivada en `projects/_archive/03-muse-v1/`.
