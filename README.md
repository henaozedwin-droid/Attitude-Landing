# Landing page Attitude Training House — versión inspirada en Q Boutique Fitness

Esta versión está pensada como una landing de una sola página, editable y lista para publicar gratis en GitHub Pages.

## Archivos principales

- `index.html`: estructura del sitio.
- `styles.css`: diseño visual, colores, responsive y animaciones.
- `script.js`: carga dinámica del contenido, botones, menú y animaciones.
- `content.js`: textos, servicios, tienda, agenda, galería, preguntas frecuentes y links.
- `editor.html`: editor básico para modificar `content.js` desde el navegador.
- `assets/logos/`: logos oficiales que enviaste.
- `assets/media/`: carpeta para fotos y videos propios.
- `assets/placeholders/`: imágenes provisionales editables.

## Cómo editar textos

Abre `content.js` con un editor de texto o abre `editor.html` en el navegador.

El contenido está separado por bloques:

- `hero`: texto principal.
- `experience`: bloques de experiencia.
- `routes`: rutas según necesidad del visitante.
- `services`: servicios.
- `shop`: tienda.
- `agenda`: actividades.
- `journal`: bitácora.
- `gallery`: galería.
- `faq`: preguntas frecuentes.

## Cómo cambiar fotos

1. Copia tus fotos a `assets/media/`.
2. Abre `content.js`.
3. Cambia rutas como esta:

```js
image: "assets/placeholders/functional.svg"
```

por una ruta propia:

```js
image: "assets/media/funcional-clase.jpg"
```

## Cómo agregar links de pago

En cada producto de `shop`, busca `paymentLink`. Cuando tengan un link de pago de Wompi, Mercado Pago, PayU u otra pasarela, pégalo ahí:

```js
paymentLink: "https://link-de-pago.com/..."
```

Si `paymentLink` está vacío, el botón lleva a WhatsApp.

## Publicar gratis en GitHub Pages

1. Crea cuenta en GitHub.
2. Crea un repositorio público.
3. Sube todos estos archivos descomprimidos.
4. En `Settings > Pages`, elige `Deploy from a branch`, rama `main`, carpeta `/root`.
5. Espera el enlace público.

## Nota de diseño

Esta landing toma como referencia la lógica visual de una página boutique: hero fuerte, bloques editoriales, servicios claros, experiencia cuidada y contacto directo. Está adaptada al lenguaje de Attitude: humano, técnico, cercano, sin promesas vacías ni tono pretencioso.
