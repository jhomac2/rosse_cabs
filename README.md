# ROSSE CAB'S · Rosas que cuentan tu historia

Página web de ROSSE CAB'S, productores de rosas en Loma Gorda, Tupigachi (Pedro Moncayo, Ecuador).

---

## 1. Subir la página a GitHub (solo la primera vez)

1. Entra a GitHub y crea un repositorio nuevo **público** (por ejemplo `rosse-cabs`).
2. En el repositorio vacío, da clic en **"uploading an existing file"**.
3. Abre la carpeta que descomprimiste, selecciona **todo lo que está adentro** (no la carpeta, lo de adentro) y arrástralo a GitHub.
4. Espera a que suba todo y da clic en **Commit changes**.
5. Ve a **Settings → Pages**. En *Branch* elige **main** y **/(root)**, y da clic en **Save**.
6. En 1 o 2 minutos tu página estará en:
   `https://TU-USUARIO.github.io/rosse-cabs/`

> GitHub deja subir hasta 100 archivos a la vez desde la página. Si se queja, sube primero las carpetas `assets` e `img`, y luego lo demás.

---

## 2. Agregar fotos o videos a la galería (lo más rápido)

1. En tu repositorio entra a la carpeta **`galeria`**.
2. Da clic en **Add file → Upload files**.
3. Arrastra tus fotos o videos y da clic en **Commit changes**.
4. Listo. En 1 o 2 minutos aparecen solos en la página. No tienes que tocar código.

**Consejos:**
- Ponle a cada archivo un nombre simple, **sin espacios ni tildes**, por ejemplo `09-bonche-explorer.jpg`.
  El nombre se usa como título: `09-bonche-explorer.jpg` se ve como "Bonche explorer".
- El número del inicio sirve para ordenar: `09-`, `10-`, `11-`…
- Fotos en **JPG**. Videos en **MP4**.
- GitHub solo deja subir archivos de hasta **25 MB** desde la página. Si un video pesa más, comprímelo antes (o pídeselo a Claude).
- ¿Quieres un título con tildes? Abre `config.js` y agrégalo en la lista `galeria`.

**Borrar una foto:** ábrela dentro de la carpeta `galeria`, da clic en los tres puntitos (…) y luego en **Delete file**.

---

## 3. Fotos de las variedades

Sube las fotos a la carpeta **`img/variedades`** con estos nombres exactos (mejor si son verticales):

| Variedad | Nombre del archivo |
|---|---|
| Explorer | `explorer.jpg` |
| Mondial | `mondial.jpg` |
| Be Sweet | `be-sweet.jpg` |
| Mandarin Xpression | `mandarin-xpression.jpg` |
| Pink Xpression | `pink-xpression.jpg` |
| Mandala | `mandala.jpg` |

Si una variedad no tiene foto, se ve un dibujo de rosa con su color. Si subes una foto con el mismo nombre de otra que ya existe, la reemplaza.

---

## 4. Las escenas de la portada (la parte que cambia al bajar)

Cada escena usa un archivo. Para cambiarla, sube otro **con el mismo nombre** y reemplaza al anterior:

| Escena | Archivo |
|---|---|
| Tupigachi (el Cayambe) | se cambia en `config.js`, en `fotoInicio` |
| Altura | `videos/altura.mp4` |
| Invernadero | `videos/invernadero.mp4` |
| Rosa | `videos/rosa.mp4` |
| Cosecha | `img/cine/cosecha.jpg` |
| 25 tallos | `img/cine/bonche.jpg` |
| Tierra de Dios | `videos/campo.mp4` |

- Los videos deben ser **verticales**, en **MP4**, cortos (5 a 10 segundos) y de menos de 25 MB.
- Si cambias un video, la imagen que se ve mientras carga sigue siendo la vieja (está en `img/cine/` con el mismo nombre en `.jpg`). Puedes reemplazarla también, o pídeselo a Claude.
- La foto del Cayambe es de Unsplash (uso libre). Si en `config.js` dejas `fotoInicio: ""`, se ve el paisaje dibujado y animado.

---

## 5. Cambiar WhatsApp, redes o Instagram

1. Abre el archivo **`config.js`** en GitHub.
2. Da clic en el lápiz ✏️ (Edit).
3. Cambia lo que está entre comillas. Por ejemplo, para Instagram:
   `instagram: "https://www.instagram.com/tu_usuario"`
4. Da clic en **Commit changes**.

Si dejas una red vacía (`""`), su ícono no aparece en la página.

---

## 6. Para que el link se vea con el logo en WhatsApp y Facebook

Cuando ya tengas tu link, abre `index.html`, busca `og:image` y cambia `img/og-imagen.jpg` por la dirección completa, por ejemplo:
`https://TU-USUARIO.github.io/rosse-cabs/img/og-imagen.jpg`

---

## Qué hay en cada carpeta

| Carpeta o archivo | Para qué sirve |
|---|---|
| `index.html` | La página |
| `config.js` | Tus datos: WhatsApp, redes, ubicación, títulos de fotos |
| `galeria/` | Fotos y videos de la galería |
| `img/` | Logo, fotos de la portada (`img/cine`), de las secciones y de las variedades |
| `videos/` | Los videos de la portada |
| `assets/` | Estilos, funciones y letras de la página (no hace falta tocarlo) |

---

Diseñado por [TikTok](https://www.tiktok.com/@jhordycabascango21)
