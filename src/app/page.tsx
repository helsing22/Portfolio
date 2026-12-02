'use client'

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Braces,
  Code2,
  FolderGit2,
  Gamepad2,
  GitBranch,
  Github,
  MapPin,
  Rocket,
  Search,
  Skull,
  Star,
  Users,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  languageColors,
  profile,
  repos,
  whenGame,
  type Repo,
} from "@/data/portfolio"

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
}

function fmtDate(iso: string) {
  return new Intl.DateTimeFormat("es-ES", {
    month: "short",
    year: "numeric",
  }).format(new Date(iso))
}

function SectionHeader({
  num,
  title,
  desc,
}: {
  num: string
  title: string
  desc?: string
}) {
  return (
    <div className="mb-8">
      <p className="font-mono text-xs tracking-widest text-red-400">
        {num}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {desc}
        </p>
      ) : null}
    </div>
  )
}

function LanguageDot({ language }: { language: string | null }) {
  if (!language) return null
  const color = languageColors[language] ?? "#71717a"
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className="size-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="sr-only">Lenguaje: </span>
      <span>{language}</span>
    </span>
  )
}

function Nav() {
  const links = [
    { href: "#proyecto", label: "Proyecto" },
    { href: "#repos", label: "Repos" },
    { href: "#stack", label: "Stack" },
    { href: "#sobre-mi", label: "Sobre mí" },
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#inicio"
          className="font-mono text-sm font-semibold tracking-tight"
        >
          <span className="text-muted-foreground">~/</span>
          <span className="text-red-400">helsing22</span>
        </a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm" variant="default">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub de helsing22"
          >
            <Github className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </Button>
      </div>
    </header>
  )
}

function Terminal() {
  return (
    <Card className="border-border/70 bg-card/60 font-mono text-xs shadow-none backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-border/60 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-500/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-amber-500/70" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-emerald-500/70" aria-hidden="true" />
        <span className="ml-2 text-muted-foreground">hels@godot-studio</span>
      </div>
      <div className="space-y-2 px-4 py-4 leading-relaxed">
        <p>
          <span className="text-red-400">$</span> godot --version
        </p>
        <p className="text-muted-foreground">4.7.2.stable — When-Main</p>
        <p>
          <span className="text-red-400">$</span> godot --play
          &quot;When&quot;
        </p>
        <p className="text-muted-foreground">
          survival horror · 2D side-view
        </p>
        <p className="text-muted-foreground">
          character controller ......... <span className="text-emerald-400">listo</span>
        </p>
        <p className="text-muted-foreground">
          peso · posturas · colisiones ... <span className="text-emerald-400">listo</span>
        </p>
        <p className="text-muted-foreground">
          narrativa · enemigos .......... <span className="text-amber-400">en camino</span>
        </p>
        <p>
          <span className="text-red-400">$</span> node panel-emaiap.js
        </p>
        <p className="text-muted-foreground">
          javascript web tools ... <span className="text-emerald-400">activo</span>
        </p>
      </div>
    </Card>
  )
}

function Hero() {
  const stats = [
    { value: String(profile.publicRepos), label: "repos públicos" },
    { value: String(profile.totalStars), label: "estrellas" },
    { value: String(profile.followers), label: "seguidores" },
    { value: profile.since, label: "en GitHub desde" },
  ]
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-red-500/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
        <motion.div {...fadeIn}>
          <div className="flex items-center gap-2">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <p className="font-mono text-xs tracking-wider text-muted-foreground">
              disponible para proyectos
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Avatar className="size-24 border-2 border-red-500/40 sm:size-28">
              <AvatarImage
                src={profile.avatar}
                alt="Avatar de GitHub de Hels (helsing22)"
              />
              <AvatarFallback>H</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Hels
              </h1>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                @{profile.username} · {profile.location}
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/90">
            {profile.bio}. Desarrollo <strong>When</strong>, un survival
            horror 2D en Godot, y herramientas web en JavaScript.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Godot & GDScript", "JavaScript", "HTML & CSS", "Astro"].map(
              (t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="border-red-500/25 bg-red-500/10 text-red-300 hover:bg-red-500/15"
                >
                  {t}
                </Badge>
              ),
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#proyecto">
                <Gamepad2 className="size-4" aria-hidden="true" />
                Ver proyectos
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#repos">
                <FolderGit2 className="size-4" aria-hidden="true" />
                Explorar repos
              </a>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-border/70 bg-card/50 p-3 text-center"
              >
                <dt className="order-2 font-mono text-xs text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="order-1 text-2xl font-bold text-red-400">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.15 }}>
          <Terminal />
        </motion.div>
      </div>
    </section>
  )
}

function WhenShowcase() {
  const ficha = [
    { k: "Género", v: whenGame.genre },
    { k: "Motor", v: whenGame.engine },
    { k: "Plataforma", v: whenGame.platform },
    { k: "Equipo", v: whenGame.team },
    { k: "Estado", v: whenGame.status },
    { k: "Referencias", v: whenGame.references.join(" · ") },
  ]
  return (
    <section id="proyecto" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeader
          num="01 / PROYECTO PRINCIPAL"
          title="When — survival horror 2D"
          desc="El proyecto al que le dedico la mayor parte del tiempo: un Godot 4.7 con GDD propio, equipo de cinco personas y un character controller ya terminado."
        />
        <motion.div {...fadeIn}>
          <Card className="overflow-hidden border-border/70 bg-card/60">
            <CardContent className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
                    <Skull className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-3xl font-bold tracking-tight">
                    WHEN
                  </h3>
                  <Badge
                    variant="secondary"
                    className="ml-auto border-red-500/25 bg-red-500/10 text-red-300"
                  >
                    Godot 4.7.2 · GDScript
                  </Badge>
                </div>

                <p className="mt-5 leading-relaxed text-foreground/90">
                  {whenGame.theme}. Decisiones ramificadas que salvan o matan
                  NPCs, movimiento pesado condicionado por el peso del
                  inventario y una atmósfera opresiva y realista en pixel art
                  desaturado.
                </p>

                <p className="mt-4 rounded-lg border border-border/60 bg-muted/40 p-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  core loop: {whenGame.coreLoop}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="size-4 text-amber-400" aria-hidden="true" />
                    {whenGame.stats.stars} estrellas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="size-4" aria-hidden="true" />
                    {whenGame.stats.issues} issues abiertos
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-4" aria-hidden="true" />
                    {whenGame.team.split(" — ")[0]}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild>
                    <a href={whenGame.repo} target="_blank" rel="noopener noreferrer">
                      <Github className="size-4" aria-hidden="true" />
                      Ver repositorio
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={whenGame.gdd} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="size-4" aria-hidden="true" />
                      Leer el GDD
                    </a>
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-border/60 bg-background/40 p-5">
                <h4 className="font-mono text-xs uppercase tracking-widest text-red-400">
                  Ficha técnica
                </h4>
                <dl className="mt-4 space-y-3 text-sm">
                  {ficha.map((row) => (
                    <div
                      key={row.k}
                      className="flex flex-col gap-1 border-b border-border/50 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="shrink-0 font-mono text-xs text-muted-foreground">
                        {row.k}
                      </dt>
                      <dd className="text-right font-medium text-foreground/90">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function FeaturedProjects() {
  const featured = repos.filter((r) =>
    ["NewWhenGame", "Web-When-", "Panel-EMAIAP"].includes(r.name),
  )
  const icons: Record<string, React.ReactNode> = {
    NewWhenGame: <Gamepad2 className="size-5" aria-hidden="true" />,
    "Web-When-": <Rocket className="size-5" aria-hidden="true" />,
    "Panel-EMAIAP": <Braces className="size-5" aria-hidden="true" />,
  }
  return (
    <section className="pb-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          {...fadeIn}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((repo) => (
            <Card
              key={repo.name}
              className="group border-border/70 bg-card/50 transition-colors hover:border-red-500/35"
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-500/12 text-red-400">
                    {icons[repo.name]}
                  </span>
                  <CardTitle className="font-mono text-base transition-colors group-hover:text-red-300">
                    {repo.name}
                  </CardTitle>
                  <ArrowUpRight
                    className="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="min-h-10 leading-relaxed">
                  {repo.description ?? "Sin descripción en GitHub."}
                </CardDescription>
                <Separator className="my-4" />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                  <LanguageDot language={repo.language} />
                  {repo.language === null ? <span>Sin lenguaje</span> : null}
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5" aria-hidden="true" />
                    {repo.stars}
                  </span>
                  <span>act. {fmtDate(repo.updatedAt)}</span>
                </div>
                <Button asChild variant="link" size="sm" className="mt-4 h-auto p-0 text-red-400 hover:text-red-300">
                  <a href={repo.url} target="_blank" rel="noopener noreferrer">
                    Ver en GitHub
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

type SortKey = "recent" | "stars" | "name"

function AllRepos() {
  const [query, setQuery] = useState("")
  const [lang, setLang] = useState<string>("Todos")
  const [sort, setSort] = useState<SortKey>("recent")
  const [visible, setVisible] = useState(12)

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    repos.forEach((r) => {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1)
    })
    return ["Todos", ...Array.from(counts.keys())]
  }, [])

  const filtered = useMemo(() => {
    let list = repos.filter((r) => {
      const matchesQuery =
        query.trim() === "" ||
        r.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        (r.description ?? "").toLowerCase().includes(query.trim().toLowerCase())
      const matchesLang = lang === "Todos" || r.language === lang
      return matchesQuery && matchesLang
    })
    if (sort === "recent") {
      list = [...list].sort(
        (a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt),
      )
    } else if (sort === "stars") {
      list = [...list].sort((a, b) => b.stars - a.stars)
    } else {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    return list
  }, [query, lang, sort])

  const shown = filtered.slice(0, visible)
  const remaining = filtered.length - shown.length

  return (
    <section id="repos" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeader
          num="02 / REPOSITORIOS"
          title="Todos los repos públicos"
          desc="25 repos en GitHub: juegos en GDScript, herramientas web en JavaScript, páginas en HTML y experimentos en Astro."
        />

        <motion.div {...fadeIn} className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setVisible(12)
                }}
                placeholder="Buscar por nombre o descripción…"
                aria-label="Buscar repositorios"
                className="pl-9"
              />
            </div>
            <Select
              value={sort}
              onValueChange={(v) => setSort(v as SortKey)}
            >
              <SelectTrigger className="w-full sm:w-44" aria-label="Ordenar repositorios">
                <SelectValue placeholder="Ordenar" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Más recientes</SelectItem>
                <SelectItem value="stars">Más estrellas</SelectItem>
                <SelectItem value="name">Por nombre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div
            role="group"
            aria-label="Filtrar por lenguaje"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {languages.map((l) => {
              const count =
                l === "Todos"
                  ? repos.length
                  : repos.filter((r) => r.language === l).length
              const active = lang === l
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setLang(l)
                    setVisible(12)
                  }}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-red-500/50 bg-red-500/15 text-red-300"
                      : "border-border/70 bg-transparent text-muted-foreground hover:border-red-500/30 hover:text-foreground"
                  }`}
                >
                  {l}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              )
            })}
          </div>

          <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
            mostrando {shown.length} de {filtered.length} repos
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((repo: Repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label={`Repositorio ${repo.name} en GitHub`}
              >
                <Card className="h-full border-border/70 bg-card/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-red-500/35">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <FolderGit2
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <CardTitle className="truncate font-mono text-sm transition-colors group-hover:text-red-300">
                        {repo.name}
                      </CardTitle>
                      <ArrowUpRight
                        className="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <CardDescription className="line-clamp-3 min-h-10 text-sm leading-relaxed">
                      {repo.description ?? "Sin descripción en GitHub."}
                    </CardDescription>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                      <LanguageDot language={repo.language} />
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3.5" aria-hidden="true" />
                        {repo.stars}
                      </span>
                      <span>act. {fmtDate(repo.updatedAt)}</span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Ningún repositorio coincide con la búsqueda.
            </p>
          ) : null}

          {remaining > 0 ? (
            <div className="flex justify-center">
              <Button variant="outline" onClick={() => setVisible((v) => v + 12)}>
                Mostrar más ({remaining} restantes)
              </Button>
            </div>
          ) : visible > 12 && filtered.length > 12 ? (
            <div className="flex justify-center">
              <Button variant="ghost" onClick={() => setVisible(12)}>
                Mostrar menos
              </Button>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}

function Stack() {
  const items = [
    {
      icon: <Gamepad2 className="size-5" aria-hidden="true" />,
      title: "Godot Engine 4.7",
      desc: "Desarrollo de juegos 2D: escenas, físicas y animación.",
    },
    {
      icon: <Code2 className="size-5" aria-hidden="true" />,
      title: "GDScript",
      desc: "Gameplay: character controller, posturas e inventario con peso.",
    },
    {
      icon: <BookOpen className="size-5" aria-hidden="true" />,
      title: "Game Design",
      desc: "Redacción de GDDs y diseño de mecánicas y core loops.",
    },
    {
      icon: <Braces className="size-5" aria-hidden="true" />,
      title: "JavaScript",
      desc: "Herramientas web: paneles, bots y automatizaciones.",
    },
    {
      icon: <Code2 className="size-5" aria-hidden="true" />,
      title: "HTML & CSS",
      desc: "Interfaces, landing pages y sitios ligeros.",
    },
    {
      icon: <Rocket className="size-5" aria-hidden="true" />,
      title: "Astro + TypeScript",
      desc: "Sitios estáticos rápidos con SEO, RSS y contenido.",
    },
    {
      icon: <GitBranch className="size-5" aria-hidden="true" />,
      title: "Git & GitHub",
      desc: "Control de versiones y colaboración en equipo.",
    },
    {
      icon: <Bot className="size-5" aria-hidden="true" />,
      title: "Bots & scrapers",
      desc: "Automatización de servidores y extracción de datos.",
    },
  ]
  return (
    <section id="stack" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeader
          num="03 / STACK"
          title="Herramientas del día a día"
          desc="Del motor de juegos a la web: lo que uso para prototipar, iterar y publicar."
        />
        <motion.div
          {...fadeIn}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {items.map((s) => (
            <Card
              key={s.title}
              className="border-border/70 bg-card/50 transition-colors hover:border-red-500/35"
            >
              <CardContent className="p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-red-500/12 text-red-400">
                  {s.icon}
                </span>
                <h3 className="mt-4 text-sm font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  const facts = [
    { icon: <MapPin className="size-4" aria-hidden="true" />, k: "Ubicación", v: "Cuba" },
    { icon: <Github className="size-4" aria-hidden="true" />, k: "GitHub", v: "@helsing22 · desde 2023" },
    { icon: <Gamepad2 className="size-4" aria-hidden="true" />, k: "Rol", v: "Programador de gameplay" },
    { icon: <Users className="size-4" aria-hidden="true" />, k: "Equipo When", v: "5 personas" },
  ]
  return (
    <section id="sobre-mi" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeader num="04 / SOBRE MÍ" title="Hels, desde Cuba" />
        <motion.div {...fadeIn} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 leading-relaxed text-foreground/90">
            <p>
              Soy Hels, desarrollador de juegos indie desde Cuba. En GitHub
              desde 2023, con 26 repos públicos entre juegos, herramientas web
              y experimentos de todo tipo.
            </p>
            <p>
              Actualmente dirijo el desarrollo de{" "}
              <a
                href={whenGame.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-red-400 underline decoration-red-400/40 underline-offset-4 hover:text-red-300"
              >
                When
              </a>
              , un survival horror 2D en Godot hecho en equipo: cinco personas
              entre programación, guion y arte. El character controller ya está
              completo — movimiento, peso, posturas y colisiones dinámicas — y
              el GDD detalla cada sistema que falta.
            </p>
            <p>
              Mis referencias de diseño son The Last of Us, Long Gone y Hollow
              Knight: juegos lentos y pesados donde explorar y decidir importa
              más que combatir.
            </p>
            <p>
              Fuera de Godot construyo herramientas web en JavaScript: paneles
              como EMAIAP, bots para Aternos, scrapers y landing pages.
            </p>
          </div>
          <Card className="h-fit border-border/70 bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="font-mono text-sm uppercase tracking-widest text-red-400">
                Datos rápidos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {facts.map((f) => (
                <div key={f.k} className="flex items-center gap-3 text-sm">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-500/12 text-red-400">
                    {f.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted-foreground">
                      {f.k}
                    </p>
                    <p className="truncate font-medium">{f.v}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-card/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
        <p className="font-mono text-sm">
          <span className="text-muted-foreground">~/</span>
          <span className="text-red-400">helsing22</span>
          <span className="text-muted-foreground"> · Cuba</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span>Datos de GitHub · 2 dic 2026</span>
          <span aria-hidden="true">·</span>
          <span>Hecho con Next.js</span>
          <span aria-hidden="true">·</span>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-red-400 transition-colors hover:text-red-300"
          >
            <Github className="size-3.5" aria-hidden="true" />
            github.com/helsing22
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function PortfolioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <WhenShowcase />
        <FeaturedProjects />
        <AllRepos />
        <Stack />
        <About />
      </main>
      <Footer />
    </div>
  )
}
