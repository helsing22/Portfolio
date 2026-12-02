# Portfolio — Hels (@helsing22)

Portfolio personal de [Hels](https://github.com/helsing22) — indie game dev desde Cuba · Godot & GDScript · JavaScript web tools.

Proyecto principal: **[When](https://github.com/helsing22/When-game)** — survival horror 2D en Godot 4.7 con [GDD propio](https://github.com/helsing22/When-game/blob/main/GDDs).

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui** (estilo New York)
- **Framer Motion** para animaciones
- **lucide-react** para iconos

## Secciones

| Sección | Contenido |
| --- | --- |
| Hero | Avatar de GitHub, bio, estadísticas y terminal decorativa estilo consola Godot |
| Proyecto principal | Ficha técnica de **When** extraída del GDD del repositorio |
| Destacados | NewWhenGame, Web-When-, Panel-EMAIAP |
| Repos | Los 25 repos públicos con búsqueda, filtros por lenguaje y ordenamiento |
| Stack | Godot, GDScript, JavaScript, HTML/CSS, Astro, Git… |
| Sobre mí | Bio con datos verificados |

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm start        # servir el build
npm run lint     # lint
```

## Estructura

```
src/
├── app/              # layout, página única y estilos
├── components/ui/    # componentes shadcn/ui usados
├── data/             # snapshot de los repos de GitHub (helsing22)
├── hooks/            # use-toast
└── lib/              # utilidades (cn)
```

> Los datos de los repositorios son un snapshot tomado el 2 dic 2026 desde la API de GitHub.
> Para desplegar: [Vercel](https://vercel.com) importa el repo y lo despliega en un clic.
