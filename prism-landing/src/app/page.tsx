import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Cpu,
  Fingerprint,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Home() {
  const heroHighlights = [
    {
      label: "Adaptive Privacy Mesh",
      description:
        "Distribute access tokens with millisecond revocation across collaborative teams.",
      accent: "from-prism-yellow/60 to-cyber-cyan/20",
    },
    {
      label: "AI Narrative Engine",
      description:
        "Surface storylines, moodboards, and usage rights alongside every gallery.",
      accent: "from-cyber-cyan/50 to-neon-pink/30",
    },
    {
      label: "Face ID Traceback",
      description:
        "Neural embeddings track likeness permissions without exposing originals.",
      accent: "from-neon-pink/50 to-prism-yellow/20",
    },
  ];

  const capabilities = [
    {
      title: "Ingest & Normalize",
      description:
        "Drop RAW, HEIC, or ProRes stills. Prism calibrates levels, cleans metadata, and writes usage policies in seconds.",
      icon: <Camera className="h-6 w-6 text-prism-yellow" />,
    },
    {
      title: "Predictive Delivery",
      description:
        "AI ranks every shot by narrative value, sentiment, and compliance readiness before it ever lands in front of a client.",
      icon: <Cpu className="h-6 w-6 text-cyber-cyan" />,
    },
    {
      title: "Dynamic Watermarks",
      description:
        "Encrypted overlays key off viewer ID—screenshots are tagged, leaks become impossible to anonymize.",
      icon: <ShieldCheck className="h-6 w-6 text-neon-pink" />,
    },
  ];

  const pipeline = [
    {
      title: "Sentry Capture",
      description:
        "Ingest via API, mobile drop, or tethered studio rig. Vision agents classify sensitive faces on arrival.",
      aura: "from-prism-yellow/50 to-transparent",
    },
    {
      title: "Signal Refinement",
      description:
        "Noise is balanced, grain reconstructed, and promptable descriptors are generated for every scene.",
      aura: "from-cyber-cyan/50 to-transparent",
    },
    {
      title: "Neural Trust Layer",
      description:
        "Edge compute applies contextual rights management, generating one-time keys per viewer session.",
      aura: "from-neon-pink/45 to-transparent",
    },
    {
      title: "Real-time Feedback",
      description:
        "Stakeholders annotate with voice or text; Prism translates notes into trackable directives instantly.",
      aura: "from-white/20 to-transparent",
    },
  ];

  const metrics = [
    { label: "Median Approval Lag", value: "6m → 54s" },
    { label: "Privacy Breach Risk", value: "-92%" },
    { label: "Narrative Coverage", value: "+38%" },
    { label: "Creator Satisfaction", value: "4.9★" },
  ];
  const sessionStats = ["97.4%", "Stellar-03", "Ready"];

  return (
    <main className="relative min-h-screen overflow-hidden bg-void-black text-white">
      <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_top,_rgba(243,230,143,0.12),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(74,242,234,0.12),_transparent_55%)]" />
      <div className="absolute inset-0 bg-grid-noise bg-[size:80px_80px] opacity-20" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-24 pt-10 md:px-10 lg:px-16">
        <header className="mb-20 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-deep-surface">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-prism-yellow/40 via-transparent to-cyber-cyan/40 blur-[12px]" />
              <span className="relative text-lg font-semibold tracking-[0.08em] text-prism-yellow">
                PR
              </span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-zinc-400">
                Prism
              </p>
              <p className="text-xs text-zinc-500">
                Intelligent AI Photo Sharing
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <Link href="#capabilities" className="hover:text-white">
              Platform
            </Link>
            <Link href="#pipeline" className="hover:text-white">
              Workflow
            </Link>
            <Link href="#trust" className="hover:text-white">
              Trust
            </Link>
            <Link href="#cta" className="hover:text-white">
              Access
            </Link>
          </nav>
          <Link
            href="#cta"
            className="flex items-center gap-2 rounded-full border border-prism-yellow/40 bg-prism-yellow/20 px-5 py-2 text-sm font-semibold text-prism-yellow transition hover:border-prism-yellow hover:bg-prism-yellow hover:text-black"
          >
            Join Beta
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </header>

        <section className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm uppercase tracking-[0.4em] text-zinc-400">
              <Sparkles className="h-4 w-4 text-prism-yellow" />
              Quantum-grade sharing
            </div>
            <div>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Streamline every story. Protect every face.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-zinc-400">
                Prism orchestrates AI-enhanced photo delivery with uncompromised
                control. Automate curation, approvals, and privacy workflows in
                a singular tech-noir canvas engineered for creators and teams.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#cta"
                className="flex items-center gap-3 rounded-full bg-prism-yellow px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black shadow-glow-yellow transition hover:bg-[#f7eca6]"
              >
                Request Access
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                Live Demo
                <Zap className="h-4 w-4 text-cyber-cyan" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {heroHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-deep-surface/60 p-5"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${highlight.accent} opacity-80 blur-3xl`}
                  />
                  <div className="absolute -right-8 top-6 h-16 w-16 rounded-full border border-white/10 bg-white/5" />
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                      {highlight.label}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-1">
            <div className="absolute -left-10 top-14 hidden h-32 w-32 rounded-full bg-neon-pink/30 blur-3xl lg:block" />
            <div className="absolute -right-10 bottom-12 hidden h-32 w-32 rounded-full bg-cyber-cyan/30 blur-3xl lg:block" />
            <div className="relative rounded-[28px] border border-white/10 bg-gradient-to-br from-deep-surface/90 via-deep-surface/50 to-transparent p-10 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                    Live Session
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    ADA Studio: Night Runway
                  </h2>
                </div>
                <span className="rounded-full border border-neon-pink/50 bg-neon-pink/10 px-3 py-1 text-xs font-medium text-neon-pink">
                  Face ID Shielded
                </span>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {["Subject Match", "Mood Vector", "Usage Rating"].map(
                  (label, index) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-widest text-zinc-500">
                        {label}
                      </p>
                      <p className="mt-3 text-2xl font-semibold text-white">
                        {sessionStats[index]}
                      </p>
                    </div>
                  )
                )}
              </div>
              <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 via-white/0 to-white/5 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10">
                      <Fingerprint className="h-6 w-6 text-neon-pink" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                        Viewer Auth
                      </p>
                      <p className="text-sm text-zinc-200">
                        Retina handshake verified · 2.3s
                      </p>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
                  >
                    Audit Trail
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="capabilities"
          className="mt-28 rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                Platform Core
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                AI-first pipelines engineered for creative velocity
              </h2>
            </div>
            <Link
              href="#"
              className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
            >
              Explore documentation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-deep-surface/60 p-8 transition hover:border-white/30"
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 blur-3xl transition group-hover:opacity-60 group-hover:blur-2xl">
                  <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_70%)]" />
                </div>
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                  {capability.icon}
                </div>
                <h3 className="relative mt-6 text-xl font-semibold text-white">
                  {capability.title}
                </h3>
                <p className="relative mt-4 text-sm leading-6 text-zinc-400">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="pipeline" className="mt-28 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                Adaptive Workflow
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Signal-guided delivery from capture to applause
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-400">
              Every node in the Prism pipeline speaks to the next. Intelligence
              compounds across edge inference, ensuring the right people see the
              right image at the right second.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-white/0 p-10">
            <div className="absolute inset-y-0 left-0 w-1 opacity-60">
              <div className="h-full w-full bg-gradient-to-b from-prism-yellow via-cyber-cyan to-neon-pink blur-[6px]" />
            </div>
            <div className="space-y-10">
              {pipeline.map((stage, index) => (
                <div
                  key={stage.title}
                  className="relative flex flex-col gap-6 border-b border-white/10 pb-8 last:border-none last:pb-0 md:flex-row md:items-center md:gap-10"
                >
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <span className="text-lg font-semibold text-prism-yellow">
                      0{index + 1}
                    </span>
                    <span
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stage.aura} opacity-60 blur-xl`}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-glow-cyan"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-4 text-2xl font-semibold text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="trust"
          className="mt-28 rounded-[36px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                Trust Layer
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Built for regulated teams. Loved by renegade creators.
              </h2>
              <p className="text-sm leading-6 text-zinc-400">
                Prism threads through enterprise policies without sacrificing
                velocity. Biometric fences, granular audit trails, and adaptive
                DRM ensure stories stay powerful—and protected.
              </p>
            </div>
            <Link
              href="#"
              className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/40 hover:text-white"
            >
              View compliance brief
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-deep-surface/70 p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-neon-pink/40 bg-neon-pink/10">
                  <Fingerprint className="h-6 w-6 text-neon-pink" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Spectral Biometrics
                  </h3>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                    Zero-trust Access
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Face, iris, and gait templates sync with SSO to gate every gallery
                request. Anonymous browsing is impossible by design.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-deep-surface/70 p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyber-cyan/40 bg-cyber-cyan/10">
                  <Cpu className="h-6 w-6 text-cyber-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Explainable AI stack
                  </h3>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                    Transparent Ops
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Every inference logs the model, dataset lineage, and confidence
                spread. Compliance teams get instant replay down to each pixel.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-deep-surface/70 p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-prism-yellow/40 bg-prism-yellow/10">
                  <ShieldCheck className="h-6 w-6 text-prism-yellow" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Rights Intelligence
                  </h3>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                    Auto-updating Licenses
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Licensing states follow the asset. When contracts change, Prism
                invalidates legacy downloads within seconds across your ecosystem.
              </p>
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="mt-28 rounded-[36px] border border-prism-yellow/40 bg-prism-yellow/10 p-10 text-center shadow-glow-yellow"
        >
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-prism-yellow">
              Beta Access · Limited
            </p>
            <h2 className="text-4xl font-semibold text-white">
              Prism is onboarding select studios, agencies, and product teams.
            </h2>
            <p className="text-sm text-white/80">
              Tell us about your narrative workflow. We tailor the AI lattice to
              your creative fingerprint and mobilize within days.
            </p>
            <form className="mx-auto flex flex-col gap-4 text-left sm:flex-row sm:items-center sm:justify-center">
              <input
                type="email"
                required
                placeholder="you@studio.com"
                className="w-full rounded-full border border-white/20 bg-black/40 px-6 py-3 text-sm text-white placeholder:text-white/40 focus:border-prism-yellow focus:outline-none focus:ring-2 focus:ring-prism-yellow/40 sm:max-w-md"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-prism-yellow px-6 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-[#f7eca6] sm:w-auto"
              >
                Join the waitlist
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
            <p className="text-xs text-white/60">
              SOC 2 Type II · GDPR Ready · HIPAA Eligible
            </p>
          </div>
        </section>

        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} Prism Technologies.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms
            </Link>
            <Link href="#" className="hover:text-white">
              Systems Status
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
