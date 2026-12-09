# Cómo hacer que Google encuentre la Capilla

Estos dos pasos se hacen desde tu cuenta de Google (no se pueden hacer desde el código de la web). Llevan unos 15 minutos en total.

---

## 1. Ficha de la Capilla en Google Maps (Perfil de Empresa)

Es lo que aparece a la derecha cuando alguien busca "Capilla Santa Ana" o "misa cerca" en Google y en Google Maps.

1. Entrá a **https://business.google.com** con tu cuenta de Google.
2. Ya existe un lugar "Santa Ana Chapel" en el mapa de Parque Santa Ana: buscalo en Google Maps y tocá **Reclamar esta empresa**. Si no aparece, tocá **Agregar empresa** → **Crear perfil de empresa**.
   - Si Google dice que la Capilla ya existe en el mapa, elegí **Reclamar este perfil** en lugar de crear uno nuevo.
3. Completá con estos datos (podés copiarlos y pegarlos):

| Campo | Qué poner |
|---|---|
| Nombre | Capilla Santa Ana |
| Categoría principal | Iglesia católica |
| Ubicación | Villa Parque Santa Ana, Córdoba, Argentina (mové el pin a la capilla: −31.6826622, −64.4578168) |
| ¿Atendés clientes en tu ubicación? | Sí |
| Sitio web | https://www.capillasantaana.com.ar |
| Teléfono / WhatsApp | +54 9 351 702-3789 (Paola) |
| Horario | Domingo 18:30 a 19:30 (aclarar en la descripción que es el 2º y 4º domingo) |

4. **Descripción** (pegar tal cual, hasta 750 caracteres):

> Capilla católica de Villa Parque Santa Ana, Córdoba, dedicada a Santa Ana, abuela de Jesús. Santa Misa el 2º y 4º domingo de cada mes a las 18:30. Bautismos, Comuniones, Confirmaciones, Casamientos y Unción de los enfermos: consultá requisitos en nuestra web. Ropero comunitario, cenas solidarias, taller de tejido, grupos juveniles y Camino de Vida. Fiesta patronal el 26 de julio. En la web encontrás la agenda, oraciones, novenas, examen de conciencia y mucho más para vivir la fe.

5. **Fotos**: subí la fachada (archivo `1.webp` de la web), el interior y alguna de la comunidad. Las fichas con fotos reciben muchas más visitas.
6. **Verificación**: Google va a pedir verificar (por video, llamada o postal). Seguí los pasos que te muestre.
7. Una vez verificada, podés publicar **novedades** (ej.: "Misa de Nochebuena") que aparecen en la ficha.

---

## 2. Google Search Console

Le avisa a Google que la web existe y le pasa la lista de las más de 200 páginas. También te muestra qué busca la gente para llegar.

1. Entrá a **https://search.google.com/search-console**.
2. Tocá **Agregar propiedad** → elegí **Prefijo de la URL** y escribí:
   `https://www.capillasantaana.com.ar/`
3. En el método de verificación elegí **Etiqueta HTML**. Google te muestra un código así:
   `<meta name="google-site-verification" content="XXXXXXXX" />`
4. **Mandame ese código** y lo agrego a la web. Después volvés a Search Console y tocás **Verificar**.
5. Ya verificado, entrá a **Sitemaps** (menú izquierdo), escribí `sitemap.xml` y tocá **Enviar**.

En unos días vas a ver en **Rendimiento** cuántas personas encuentran la web y con qué palabras.

---

## Opcional: estadísticas de visitas

Si querés saber cuánta gente entra a cada página, creá una cuenta en **Google Analytics** (https://analytics.google.com), y pasame el código que empieza con **G-** para agregarlo. (Antes había un código de ejemplo que no funcionaba; lo saqué.)
