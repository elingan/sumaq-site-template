# `src/ui/`

Envoltorios **opcionales** que fijan las clases de este sitio sobre un átomo del kit, para no repetir
la misma combinación en cada sección:

```astro
---
// src/ui/PillButton.astro
import { Button } from "@sumaq/site-kit";
const { class: extra, ...props } = Astro.props;
---
<Button {...props} class:list={["btn--pill", extra]} />
```

Reglas:

- **Se envuelve, no se copia.** Un átomo del kit (`Button`, `Media`, `DataList`…) no se duplica en el
  repo: se extiende por props o slot, o se envuelve aquí (R6).
- Si falta un átomo, se escribe en `src/sections/` o aquí. Si un segundo sitio lo necesita, se propone
  subirlo al kit.
- Pocos envoltorios es lo normal: la mayoría de los sitios solo tiene `Brand.astro`.

## `Brand.astro`: la marca, en la cabecera y en la 404

Pinta el logo y el nombre, sin enlace. Lo usan la cabecera (`src/layouts/Base.astro`) y la página 404
común del kit, que lo busca en esta ruta: si la marca cambia, cambia aquí y se ve igual en las dos.
No se borra ni se mueve. Un sitio con una cabecera propia también lo usa en ella.
