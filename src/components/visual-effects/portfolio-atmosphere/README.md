# Portfolio Atmosphere

Infraestructura visual portable para el fondo base:

- Fondo oscuro del portfolio.
- Base Wash y Top Highlight estaticos.

## Requisitos

- React.
- Next.js App Router.
- TypeScript.
- Tailwind CSS v4 no es requerido por esta carpeta; los estilos complejos viven en el CSS Module local.

## Migracion

Copiar esta carpeta completa:

```txt
src/components/visual-effects/portfolio-atmosphere/
```

Importar:

```tsx
import { PortfolioAtmosphere } from "@/components/visual-effects/portfolio-atmosphere";
```

Montar el fondo antes del contenido:

```tsx
<div className="relative isolate min-h-screen bg-[#040304]">
  <PortfolioAtmosphere />
  <main className="relative z-10">{/* contenido */}</main>
</div>
```

`PortfolioAtmosphere` usa `position: fixed`, `z-index: 0`, `pointer-events: none` y `aria-hidden`. El contenido debe quedar por encima con un z-index mayor.

No monta efectos animados ni captura eventos del puntero. El parallax de la flor pertenece a `LycorisAtmosphere`.

No requiere reglas CSS externas: `portfolio-atmosphere.module.css` se importa desde los componentes.
