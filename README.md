# Para Iztel 💗

Una página romántica de regalo: primero la pregunta, después un ramo de rosas
y una tarjeta con un código para canjear un videojuego.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html` | Pantalla de la pregunta con los botones **Siii!!!** y **No**. |
| `styles.css` | Diseño de la pantalla de la pregunta. |
| `script.js` | Corazones flotantes y el botón **No** que huye. |
| `roses.html` | Página del ramo de rosas y la tarjeta del regalo. |
| `roses.css` | Diseño del ramo, los pétalos y la tarjeta. |
| `roses.js` | Genera las rosas, el rascado del código y el botón de copiar. |

## Cómo cambiar el código del juego

Abre **`roses.js`** y cambia la primera línea marcada:

```js
const GAME_CODE = "A1B2-C3D4-E5F6";
```

Pon ahí el código real del videojuego. Se mostrará al rascar el rectángulo
y se podrá copiar tocándolo.

## Cómo abrirla

Haz doble clic en **`index.html`**. No necesita servidor ni instalar nada.

> Las letras bonitas se cargan desde Google Fonts, así que la primera vez
> necesita conexión a internet. Sin conexión se ven letras parecidas.

## Extra

- Si abres `roses.html#regalo`, la tarjeta se abre directamente (útil para
  enseñarla sin tener que tocar el ramo).
- El botón **No** cambia de sitio y de mensaje cada vez que lo presionas:
  *¿Segura??*, *Porfaaa nooo 😭*, etc. Después de varios intentos desaparece.
- El botón **Siii!!!** lleva a `roses.html` con una transición de corazones.

Hecho con mushOOOO amor · Ichie
