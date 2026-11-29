import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/os-icons";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

const REPO = "https://github.com/Doritosaur/cairn";
const DOWNLOAD = `${REPO}/releases`;
const nav = [
  { label: "features", href: "#features" },
  { label: "assistant", href: "#assistant" },
  { label: "notes", href: "#notes" },
  { label: "changelog", href: `${REPO}/blob/main/CHANGELOG.md`, external: true },
  { label: "docs", href: REPO, external: true },
];
type FooterLink = { label: string; href: string; external?: boolean };
const footerLinks: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Assistant", href: "#assistant" },
      { label: "Notes", href: "#notes" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: REPO, external: true },
      { label: "Changelog", href: `${REPO}/blob/main/CHANGELOG.md`, external: true },
      { label: "Source on GitHub", href: REPO, external: true },
    ],
  },
];
const stack = ["Tauri 2", "Rust", "React 19", "SQLite", "FTS5", "TipTap", "Radix UI", "Ollama", "Anthropic"];

function Feature({ title, body, delay = 0 }: { title: string; body: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="space-y-2">
      <h3 className="text-sm font-medium tracking-[-0.01em]">{title}</h3>
      <p className="text-sm text-muted-foreground">{body}</p>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen overflow-hidden bg-[#0a0a0a] text-foreground [background-image:linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] [background-size:48px_48px] grid-drift">
      <header style={{ "--enter-delay": "0ms" } as React.CSSProperties} className="enter mx-auto flex h-14 max-w-6xl items-center justify-between px-6 text-sm">
        <div className="flex items-center gap-10">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-[-0.02em]">
            <Image src="/logo.svg" alt="" width={24} height={24} className="size-6" priority />
            Cairn
          </a>
          <nav className="hidden gap-6 text-muted-foreground md:flex">
            {nav.map((n) => (
              <a
                key={n.label}
                href={n.href}
                {...(n.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="transition-colors hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-16">
        <h1 style={{ "--enter-delay": "120ms" } as React.CSSProperties} className="enter max-w-xl text-2xl font-medium leading-[1.15] tracking-[-0.03em] md:text-3xl">
          one place for your projects
          <br />
          <span className="text-muted-foreground">tasks, notes, decisions and an assistant that knows them all</span>
        </h1>
        <p style={{ "--enter-delay": "240ms" } as React.CSSProperties} className="enter mt-4 max-w-md text-sm text-muted-foreground">
          Cairn is a local-first desktop workspace for solo project work. Everything lives in one SQLite file on your machine.
        </p>
        <div style={{ "--enter-delay": "360ms" } as React.CSSProperties} className="enter mt-6 flex items-center gap-4">
          <Button nativeButton={false} render={<a href={DOWNLOAD} target="_blank" rel="noopener noreferrer" />} className="lift bg-sky-400 font-bold text-black hover:bg-sky-300">download Cairn</Button>
          <a href={REPO} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground">read the docs →</a>
        </div>
        <div style={{ "--enter-delay": "520ms" } as React.CSSProperties} className="enter">
        <Image
          src="/hero.webp"
          alt="Cairn app showing the My tasks list with the assistant sidebar open"
          width={2552}
          height={1325}
          priority
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="mt-12 w-full rounded-lg border border-white/10"
        />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">built with</p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-6 font-mono text-xs uppercase tracking-[0.08em] text-white/40">
          {stack.map((l, i) => <Reveal as="span" key={l} delay={i * 50}>{l}</Reveal>)}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-3xl scroll-mt-16 px-6 py-16 text-center">
        <Reveal>
        <h2 className="text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
          Fast, keyboard-first
          <br />
          <span className="text-muted-foreground">plan in tasks, think in markdown notes</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
          List, board and calendar views, saved filters, labels, checklists, a command palette (Ctrl+K) and shortcuts for everything.
        </p>
        </Reveal>
        <Reveal delay={150} className="mx-auto mt-10 flex w-fit gap-2 rounded-2xl border border-white/10 bg-white/5 p-2">
          {[
            { name: "macOS", Icon: AppleIcon, color: "text-white" },
            { name: "Windows", Icon: WindowsIcon, color: "" },
            { name: "Linux", Icon: LinuxIcon, color: "" },
          ].map(({ name, Icon, color }) => (
            <div
              key={name}
              title={name}
              className="lift flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
            >
              <Icon className={`size-6 ${color}`} />
              <span className="sr-only">{name}</span>
            </div>
          ))}
        </Reveal>
        <Reveal delay={250}>
          <Button nativeButton={false} render={<a href={DOWNLOAD} target="_blank" rel="noopener noreferrer" />} className="lift mt-8 bg-sky-400 font-bold text-black hover:bg-sky-300">download Cairn</Button>
        </Reveal>
      </section>

      <section id="notes" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-24">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">notes</p>
          <h2 className="mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
            write it down,
            <br />
            <span className="text-muted-foreground">link it to the work</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Markdown notes live next to your tasks and decisions in every project. Label them, link them with [[mentions]], attach files and see every backlink.
          </p>
        </Reveal>
        <Reveal variant="scale" delay={100}>
          <Image
            src="/notes.webp"
            alt="Cairn notes tab with a markdown editor, labels, links and attachments"
            width={2558}
            height={1327}
            sizes="(min-width: 1024px) 976px, 100vw"
            className="mt-12 w-full rounded-lg border border-white/10"
          />
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-6 pb-24 md:grid-cols-2">
        <Feature title="workflow profiles" body="Define your own task statuses, effort sizes (XS to XL) and repeating cycles once, then share them across projects." />
        <Feature title="linked thinking" body="Link tasks, notes, people and decisions with [[mentions]]. Every item shows its backlinks." delay={120} />
      </section>

      <section id="assistant" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-24">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">assistant</p>
            <h2 className="mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
              an assistant that works
              <br />
              with your project data
            </h2>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Open it with Ctrl+Shift+A. Run a local model through Ollama or bring your own Anthropic key, stored in your OS keychain.
            </p>
            </Reveal>
            <div className="mt-16 grid gap-8">
              <Feature title="you approve every change" body="The assistant only suggests. Nothing is created or edited until you accept it, and you can undo afterwards." />
              <Feature title="notes to tasks, weekly digest" body="Turn meeting notes into tasks, get a weekly digest, or ask read-only questions across every project." delay={120} />
            </div>
          </div>
          <Reveal variant="scale" delay={150}>
          <Image
            src="/assistant.webp"
            alt="Cairn assistant sidebar writing a weekly digest for a project"
            width={517}
            height={1270}
            sizes="(min-width: 768px) 448px, 100vw"
            className="mx-auto max-h-[640px] w-auto rounded-lg border border-white/10"
          />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">stay on top of it</p>
        <h2 className="mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
          know what needs you today,
          <br />
          without opening every project
        </h2>
        <p className="mt-4 max-w-sm text-sm text-muted-foreground">
          The Today and Review screens surface what is due, overdue or stale across all projects, and a decision log keeps track of what you chose and why. Plus a 1:1 agenda for each person you manage.
        </p>
        </Reveal>
        <Reveal variant="scale" delay={100}>
        <Image
          src="/overview.webp"
          alt="Cairn project overview with progress, milestones, recent activity and the assistant sidebar"
          width={2551}
          height={1333}
          sizes="(min-width: 1024px) 976px, 100vw"
          className="mt-12 w-full rounded-lg border border-white/10"
        />
        </Reveal>
      </section>

      <footer className="relative mt-8 overflow-hidden border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-10 pt-14 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2 font-semibold tracking-[-0.02em]">
              <Image src="/logo.svg" alt="" width={24} height={24} className="size-6" />
              Cairn
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A local-first desktop workspace for your projects. Tasks, notes, decisions and an assistant, in one SQLite file on your machine.
            </p>
            <Button nativeButton={false} render={<a href={DOWNLOAD} target="_blank" rel="noopener noreferrer" />} size="sm" className="lift mt-6 bg-sky-400 font-bold text-black hover:bg-sky-300">download Cairn</Button>
          </div>
          {footerLinks.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-6 py-6 font-mono text-xs tracking-[0.04em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cairn</p>
          <p>Your data stays on your machine.</p>
        </div>
        <div
          aria-hidden
          className="pointer-events-none select-none bg-gradient-to-b from-white/[0.07] to-transparent bg-clip-text text-center text-[clamp(6rem,26vw,22rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent"
        >
          Cairn
        </div>
      </footer>
    </main>
  );
}
