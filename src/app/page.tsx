"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";

/* ---------- Types + Data ---------- */

type NavItem = { id: string; label: string };

const NAV: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "research", label: "Research and Publications" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

type Skill = { label: string; src: string };

const SKILLS: Skill[] = [
  { label: "Python", src: "/skills/python.webp" },
  { label: "PyTorch", src: "/skills/pytorch.jpg" },
  { label: "NumPy", src: "/skills/numpy.png" },
  { label: "Pandas", src: "/skills/pandas.png" },
  { label: "Hugging Face", src: "/skills/huggingface.png" },
  { label: "Git", src: "/skills/git.png" },
  { label: "Docker", src: "/skills/docker.png" },
  { label: "React", src: "/skills/react.png" },
  { label: "Java", src: "/skills/java.png" },
  { label: "SQL", src: "/skills/mysql.png" },
  { label: "Streamlit", src: "/skills/streamlit.png" },
  { label: "OpenCV", src: "/skills/opencv.png" },
];

const INTERESTS = [
  "Machine Learning",
  "Deep Learning",
  "Semantic Segmentation",
  "Weak Supervision",
  "LLM Evaluation",
];

/* ---------- Utils ---------- */

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Page ---------- */

export default function Page() {
  const [active, setActive] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(() => NAV.map((n) => n.id), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          )[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-10% 0px -55% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [sectionIds]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-neutral-950" />
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(900px 520px at 18% 12%, rgba(var(--accent), 0.22), transparent 62%), radial-gradient(900px 520px at 82% 18%, rgba(var(--accent-soft), 0.14), transparent 66%), radial-gradient(1000px 700px at 55% 95%, rgba(255,255,255,0.06), transparent 60%)",
          }}
        />
        {/* Optional: add /public/noise.png */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('/noise.png')]" />
      </div>

      {/* Page-scoped CSS for animation */}
      <style jsx global>{`
        @keyframes skillIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.985);
            filter: blur(2px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .animate-skill-in {
          animation: skillIn 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
      `}</style>

      {/* Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b",
          "backdrop-blur supports-[backdrop-filter]:bg-neutral-950/40",
          isScrolled ? "border-white/10" : "border-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <button
            className="text-xs font-semibold uppercase tracking-widest text-neutral-100/90 transition hover:text-neutral-50"
            onClick={() => scrollToId("home")}
            aria-label="Go to top"
          >
            AB
          </button>

          <div className="hidden gap-7 md:flex">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={cn(
                  "text-xs uppercase tracking-wider transition",
                  active === item.id
                    ? "text-[rgb(var(--accent))]"
                    : "text-neutral-300 hover:text-neutral-50"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/file/d/1sEKMoBSvyWJLodJBJrxO45gtnxEkAhWu/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className={cn(
                "rounded-full border border-white/15 bg-white/[0.035] px-4 py-2 text-xs uppercase tracking-wider text-neutral-50",
                "transition-all duration-200 hover:translate-y-[-1px] hover:border-white/25 hover:bg-white/[0.06]"
              )}
            >
              Resume
            </a>

            <button
              onClick={() => scrollToId("contact")}
              className={cn(
                "rounded-full bg-[rgb(var(--accent))] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-950",
                "transition-all duration-200 hover:translate-y-[-1px] hover:opacity-90"
              )}
            >
              Get in Touch
            </button>
          </div>
        </nav>
      </header>

      {/* Content */}
      <main className="relative">
        {/* HOME */}
        <Section id="home" className="relative min-h-screen overflow-hidden">
          {/* Home-only animated background (NO IMAGE) */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            {/* Base color */}
            <div className="absolute inset-0 bg-[#070A12]" />

            {/* Animated gradient drift */}
            <div
              className="absolute inset-0"
              style={{
                animation: "drift 18s ease-in-out infinite",
                background:
                  "radial-gradient(900px 520px at 18% 12%, rgba(34,211,238,0.18), transparent 62%), radial-gradient(900px 520px at 82% 18%, rgba(56,189,248,0.12), transparent 66%), radial-gradient(1000px 700px at 55% 95%, rgba(255,255,255,0.05), transparent 60%)",
              }}
            />

            {/* Soft pulse glow */}
            <div
              className="absolute inset-0"
              style={{
                animation: "pulseSoft 6s ease-in-out infinite",
                background:
                  "radial-gradient(700px 420px at 50% 55%, rgba(34,211,238,0.08), transparent 70%)",
              }}
            />

            {/* Vignette for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/70" />
          </div>

          {/* CENTERED CONTENT (typed hero) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <HomeTypedHero />
          </div>
        </Section>

        {/* ABOUT */}
        <Section id="about" title="About">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            {/* LEFT: photo */}
            <div className="md:col-span-4">
              <div className="space-y-6 md:sticky md:top-24">
                <div className="relative overflow-hidden rounded-2xl bg-white/[0.02] ring-1 ring-white/10">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-90"
                    style={{
                      background:
                        "radial-gradient(520px 360px at 35% 20%, rgba(var(--accent), 0.14), transparent 60%), radial-gradient(520px 360px at 70% 70%, rgba(var(--accent-soft), 0.10), transparent 65%)",
                    }}
                  />
                  <div className="relative">
                    <Image
                      src="/me.jpg"
                      alt="Aditya Bajoria"
                      width={900}
                      height={1100}
                      priority
                      className="h-auto w-full object-cover brightness-[0.88] contrast-[1.06] saturate-[0.92]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(60% 70% at 80% 40%, rgba(0,0,0,0.35), transparent 60%)",
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.35)]" />
                  </div>
                </div>

                <div className="text-xs uppercase tracking-wider text-neutral-200/55"></div>
              </div>
            </div>

            {/* RIGHT: text + education */}
            <div className="md:col-span-8">
              <p className="text-lg leading-relaxed text-neutral-100/85">
                I enjoy exploring challenging problems and ideas at the
                intersection of Mathematics and Computer Science. Research is
                central to how I work and think, and I’m especially drawn to
                questions where intuition is built gradually through both
                reasoning and experimentation. I value environments where
                curiosity matters, precise questions are encouraged, and
                progress comes from sitting with uncertainty rather than rushing
                to answers.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-neutral-100/70">
                Much of my current work focuses on large language models and
                representation learning, where I study how models behave under
                realistic constraints and imperfect data. I am currently
                preparing a research submission for ICML 2026 that examines how
                architectural design choices in large language models shape
                learned representations and enable efficient adaptation across
                tasks.
              </p>

              <div className="mt-8">
                <div className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-200/60">
                  Education
                </div>
                <div className="mt-3 rounded-2xl bg-white/[0.02] p-5 ring-1 ring-white/10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-base font-medium text-neutral-50/90">
                      University of Delaware
                    </div>
                    <div className="text-sm text-neutral-200/55">
                      B.S. Applied Mathematics • CS Minor
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-neutral-100/70">
                    <div>
                      <span className="font-medium text-neutral-100/85">
                        Expected Graduation:
                      </span>{" "}
                      May 2026
                      <span className="mx-2 text-neutral-200/40">•</span>
                      <span className="font-medium text-neutral-100/85">
                        GPA:
                      </span>{" "}
                      3.92
                      <span className="text-neutral-200/55">
                        {" "}
                        (Applied Mathematics GPA: 3.95)
                      </span>
                    </div>

                    <div>
                      <span className="font-medium text-neutral-100/85">
                        Honors:
                      </span>{" "}
                      Summer Scholars Research Fellowship, George Mason
                      International Calculus Olympiad (1st Place)
                    </div>

                    <div className="pt-1">
                      <span className="font-medium text-neutral-100/85">
                        Selected Coursework:
                      </span>
                      <span className="ml-2 text-neutral-200/65">
                        Machine Learning · Mathematical Techniques in Data
                        Science · Linear Algebra · Mathematical Statistics ·
                        Computational Mathematics · Probability Theory ·
                        Computer Vision · Algorithms
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FULL-WIDTH SKILLS */}
            <div className="md:col-span-12">
              <div className="mx-auto max-w-5xl pt-2">
                <SectionHeaderCentered title="Skills" />

                <div className="mt-7 grid place-items-center grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                  {SKILLS.map((s, idx) => (
                    <SkillLogoItem
                      key={s.label}
                      label={s.label}
                      src={s.src}
                      i={idx}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* FULL-WIDTH INTERESTS */}
            <div className="md:col-span-12">
              <div className="mx-auto mt-10 max-w-5xl">
                <SectionHeaderCentered title="Interests" />
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {INTERESTS.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
        {/* RESEARCH & PUBLICATIONS */}
        <Section id="research" title="Research & Publications">
          <div className="space-y-14">
            <ResearchItem
              title="Algoverse — Research Fellow (Publication in Progress)"
              meta="Aug 2025 – Present"
              artifact={
                <a
                  href="https://drive.google.com/file/d/111G_ohgw8ZQqL-snIEfFehGp7Br3e2fF/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-full w-full overflow-hidden rounded-2xl"
                >
                  <Image
                    src="/pdf_img.png"
                    alt="Adapters Bridge Vision Encoders via Shared Geometry (draft)"
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* dark overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:bg-black/40" />

                  {/* label */}
                  <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
                    View Publication (PDF · Draft)
                  </div>
                </a>
              }
              bullets={[
                "Designed LoRA adapter experiments for cross-modal retrieval, comparing two-hop routing through a shared latent space against direct encoding baselines using the Perception Encoder.",
                "Evaluated adapter routing on COCO image–text retrieval, demonstrating competitive performance while enabling flexible cross-modal transfer.",
                'Contributing experimental results to an ICML 2026 submission, "Harnessing Universal Embedding Geometry," investigating representational convergence across vision–language architectures.',
              ]}
            />

            {/* PlanetScope */}
            <ResearchItem
              title="PlanetScope CASE Lab — Undergraduate Researcher"
              meta="Jun 2025 – Present"
              artifact={
                <a
                  href="https://drive.google.com/file/d/1_2AMNd2mqhq15Yw0RPoApdyIu272FB6F/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View PlanetScope CASE Lab research poster"
                  className="group relative block h-full w-full overflow-hidden rounded-2xl"
                >
                  <img
                    src="/research.jpeg"
                    alt="PlanetScope coastal wetland segmentation"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                  <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View Poster →
                  </div>
                </a>
              }
              bullets={[
                "Applied Swin-Transformer architectures for semantic segmentation of Louisiana’s coastal wetlands, optimizing batch inference for high-dimensional multispectral imagery.",
                "Engineered a custom PyTorch pipeline with class-weighted loss, extensive augmentation tuning, and optimized inference for high-resolution coastal tiles, achieving 19% improvement in minority-class accuracy.",
                "Benchmarked Swin Transformer against DeepLabV3 and SegFormer, establishing baseline performance metrics for coastal wetland segmentation.",
              ]}
            />
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" title="Experience">
          <div className="space-y-12">
            <ExperienceItem
              role="Software Engineering Intern"
              company="WPP Hogarth Worldwide"
              meta="Jun 2024 – Aug 2024"
              bullets={[
                "Developed scalable React.js applications with Redux state management, optimizing component structure and client-side logic to reduce interface load time by 25%.",
                "Improved deployment reliability by automating CI/CD workflows using modular front-end architecture for high-traffic production environments.",
                "Designed and implemented responsive UI systems using Tailwind CSS and Bootstrap, ensuring cross-platform consistency across global client campaigns.",
              ]}
            />

            <ExperienceItem
              role="Machine Learning Intern"
              company="Truminds Software Systems"
              meta="Jun 2023 – Aug 2023"
              bullets={[
                "Implemented 20+ domain-specific embedding models in Python and developed SQL pipelines for efficient retrieval across large enterprise datasets.",
                "Built and evaluated supervised learning models, improving predictive accuracy by 30% through feature engineering and preprocessing.",
                "Integrated OpenAI and LLM APIs into internal tools, applying prompt-engineering strategies to automate documentation workflows.",
              ]}
            />
          </div>
        </Section>
        {/* PROJECTS */}
        <Section id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            <ProjectTile
              title="Neural Proof Assistant"
              desc="Built a weak-supervision pipeline to classify mathematical proof techniques by learning structured representations from unlabeled proof text. Designed Snorkel-style labeling functions to generate training signals, analyzed and resolved conflicting heuristics, and trained embedding-based classifiers that produce confidence-aware predictions in an end-to-end ML system."
              href="https://github.com/adityabajoria/neural-proof-assistant"
              linkLabel="GitHub"
              viewHref="https://neural-proof-assistant.vercel.app"
              tags={[
                "Weak Supervision",
                "Representation Learning",
                "ML Systems",
              ]}
            />

            <ProjectTile
              title="Pitch Miles"
              desc="Developed a sports analytics system to quantify how travel distance and rest days affect away-team performance. Built data pipelines across multiple seasons, modeled performance while controlling for opponent strength, and communicated results through interactive visualizations for comparative analysis."
              href="https://github.com/adityabajoria/pitchmiles"
              linkLabel="GitHub"
              viewHref="https://pitchmiles.fly.dev"
              tags={[
                "Data Engineering",
                "Statistical Modeling",
                "Data Visualization",
              ]}
            />
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title="Contact">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.35em] text-[rgb(var(--accent))]">
                Contact
              </div>

              <h3 className="mt-4 font-display text-4xl font-semibold tracking-[-0.02em] md:text-5xl">
                I&apos;d Love To Connect With You.
              </h3>

              <p className="mt-4 text-base leading-relaxed text-neutral-200/70">
                Send a message and I’ll respond as soon as I can.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <ContactInfo
                icon={<PaperPlaneIcon />}
                title="Where to find me"
                lines={["Delaware, USA"]}
              />

              <ContactInfo
                icon={<MailIcon />}
                title="Email me at"
                href="mailto:aadityabajoria005@gmail.com"
                linkLabel="aadityabajoria005@gmail.com"
              />

              <ContactInfo
                icon={<LinkedInMark />}
                title="Let’s connect"
                href="https://www.linkedin.com/in/aadityabajoria"
                linkLabel="LinkedIn Profile"
              />
            </div>

            <div className="mt-10 rounded-2xl bg-white/[0.02] p-6 ring-1 ring-white/10 md:p-8">
              <ContactForm />
            </div>
          </div>
        </Section>

        <footer className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 text-xs uppercase tracking-wider text-neutral-200/50">
          © {new Date().getFullYear()} Aditya Bajoria
        </footer>
      </main>
    </div>
  );
}

/* ---------- Components ---------- */

function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto max-w-6xl px-5 py-20 md:py-28",
        className
      )}
    >
      {title ? (
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold uppercase tracking-wider text-neutral-200/80">
              {title}
            </h2>
            <div className="mt-3 h-px w-20 bg-[rgb(var(--accent))]/40" />
          </div>
          <div className="h-px flex-1 bg-white/10" />
        </div>
      ) : null}
      {children}
    </section>
  );
}

function SectionHeaderCentered({ title }: { title: string }) {
  return (
    <div className="text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-200/60">
        {title}
      </div>
      <div className="mx-auto mt-2 h-px w-14 bg-[rgb(var(--accent))]/40" />
    </div>
  );
}

function Dot() {
  return (
    <span className="inline-block h-1 w-1 rounded-full bg-[rgb(var(--accent))]" />
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs",
        "bg-white/[0.03] text-neutral-200 ring-1 ring-white/10",
        "transition hover:ring-white/20"
      )}
    >
      {children}
    </span>
  );
}

function TimelineItem({
  title,
  meta,
  bullets,
}: {
  title: string;
  meta: string;
  bullets: string[];
}) {
  return (
    <div className="group relative">
      <div className="flex items-start gap-4">
        <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[rgb(var(--accent))] shadow-[0_0_0_6px_rgba(255,255,255,0.02)]" />
        <div className="w-full">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="text-lg font-medium text-neutral-50/95">
              {title}
            </div>
            <div className="text-sm text-neutral-200/60">{meta}</div>
          </div>

          <div className="mt-4 border-l border-white/10 pl-5">
            <ul className="space-y-2 text-neutral-100/78">
              {bullets.map((b, i) => (
                <li key={i} className="leading-relaxed">
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 h-px bg-white/10" />
        </div>
      </div>
    </div>
  );
}

function Publication({
  title,
  venue,
  desc,
}: {
  title: string;
  venue: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.02] p-6 ring-1 ring-white/10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-lg font-medium text-neutral-50/95">{title}</div>
        <div className="text-sm text-neutral-200/60">{venue}</div>
      </div>
      <p className="mt-3 leading-relaxed text-neutral-100/75">{desc}</p>
    </div>
  );
}

function ProjectTitle({
  title,
  desc,
  href,
  linkLabel,
}: {
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 ring-1 ring-white/10",
        "bg-gradient-to-b from-white/[0.03] to-white/[0.015]",
        "transition hover:ring-white/20"
      )}
    >
      <div className="text-lg font-medium text-neutral-50/95">{title}</div>
      <p className="mt-2 leading-relaxed text-neutral-100/75">{desc}</p>
      <div className="mt-4">
        <ExternalLink href={href}>{linkLabel}</ExternalLink>
      </div>
    </div>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-2 text-sm text-neutral-50/90",
        "transition-colors hover:text-[rgb(var(--accent))]"
      )}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <span className="text-neutral-200/50">↗</span>
    </a>
  );
}

type SkillLogoItemProps = {
  label: string;
  src: string;
  i?: number;
};

function SkillLogoItem({ label, src, i = 0 }: SkillLogoItemProps) {
  return (
    <div
      className={cn(
        "group flex w-full max-w-[260px] items-center justify-center gap-4",
        "animate-skill-in"
      )}
      style={{ animationDelay: `${i * 70}ms` }}
      title={label}
      aria-label={label}
    >
      {/* icon */}
      <div
        className={cn(
          "grid h-14 w-14 place-items-center rounded-2xl",
          "bg-white/[0.03] ring-1 ring-white/10",
          "transition-transform duration-200 ease-out",
          "group-hover:-translate-y-0.5 group-hover:ring-white/20"
        )}
      >
        <Image
          src={src}
          alt={label}
          width={56}
          height={56}
          className="h-9 w-9 object-contain opacity-90 transition group-hover:opacity-100"
        />
      </div>

      {/* label */}
      <div className="min-w-0">
        <div className="text-base font-medium text-neutral-50/85">{label}</div>
        <div className="mt-1 h-px w-12 bg-white/10 transition-colors group-hover:bg-[rgb(var(--accent))]/35" />
      </div>
    </div>
  );
}

type ResearchItemProps = {
  title: string;
  meta: string;
  artifact: React.ReactNode;
  bullets: string[];
};

function ResearchItem({ title, meta, artifact, bullets }: ResearchItemProps) {
  return (
    <div className="grid gap-10 md:grid-cols-[340px_1fr]">
      {/* LEFT: artifact */}
      <div className="min-h-[220px] overflow-hidden rounded-xl bg-white/[0.03] ring-1 ring-white/10">
        {artifact}
      </div>

      {/* RIGHT: content */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-medium leading-snug">{title}</h3>
          <span className="text-sm md:text-base text-white/50">{meta}</span>
        </div>

        <ul className="mt-4 space-y-3 text-base md:text-lg text-white/85 leading-relaxed">
          {bullets.map((bullet, i) => (
            <li key={i}>• {bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type ExperienceItemProps = {
  role: string; // left
  company: string; // right
  meta: string; // date range
  bullets: string[];
};

function ExperienceItem({ role, company, meta, bullets }: ExperienceItemProps) {
  return (
    <div className="grid gap-8 md:grid-cols-[260px_24px_1fr]">
      {/* LEFT: Role + Dates */}
      <div className="pt-1">
        <div className="text-xl font-semibold leading-snug text-white/90">
          {role}
        </div>
        <div className="mt-1 text-sm md:text-base text-white/50">{meta}</div>
      </div>

      {/* CENTER: Timeline marker */}
      <div className="relative flex justify-center">
        <div className="absolute top-0 h-full w-px bg-white/10" />
        <div className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-white/[0.04] ring-1 ring-white/10">
          <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
        </div>
      </div>

      {/* RIGHT: Company + Bullets */}
      <div className="pb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="text-xl font-semibold text-white/90">{company}</div>
          {/* Optional: right-aligned meta on large screens (remove if redundant) */}
          <div className="hidden md:block text-sm md:text-base text-white/50 whitespace-nowrap">
            {meta}
          </div>
        </div>

        <div className="mt-2 h-px w-14 bg-white/10" />

        <ul className="mt-4 space-y-3 text-base md:text-lg text-white/85 leading-relaxed">
          {bullets.map((b, i) => (
            <li key={i}>• {b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type ProjectTileProps = {
  title: string;
  desc: string;
  href: string; // primary link (e.g., GitHub)
  linkLabel?: string; // e.g., "GitHub"
  viewHref?: string; // secondary link: "View Project"
  tags?: string[]; // 3 core skills
};

function ProjectTile({
  title,
  desc,
  href,
  linkLabel = "GitHub",
  viewHref,
  tags = [],
}: ProjectTileProps) {
  return (
    <div className="rounded-2xl bg-white/[0.03] ring-1 ring-white/10 p-6">
      <h3 className="text-xl font-semibold text-white/90">{title}</h3>
      <p className="mt-2 text-base md:text-lg text-white/75 leading-relaxed">
        {desc}
      </p>

      {/* Core skills (chips) */}
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/[0.03] ring-1 ring-white/10 px-3 py-1 text-sm text-white/80"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="mt-5 flex items-center gap-4 text-sm">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-white/80 hover:text-white hover:underline"
        >
          {linkLabel} ↗
        </a>

        {viewHref && (
          <a
            href={viewHref}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline"
          >
            View Project ↗
          </a>
        )}
      </div>
    </div>
  );
}

function useTypewriter(text: string, speedMs = 35, start = true) {
  const [out, setOut] = React.useState("");

  React.useEffect(() => {
    if (!start) return;
    setOut("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, speedMs);
    return () => window.clearInterval(id);
  }, [text, speedMs, start]);

  const done = out.length >= text.length;
  return { out, done };
}

function HomeTypedHero() {
  const [phase, setPhase] = React.useState(0);

  // Phase progression
  // 0: name
  // 1: skill 1
  // 2: skill 2
  // 3: skill 3
  // 4: socials
  // 5: buttons

  const name = useTypewriter("Aditya", 75, phase === 0);
  const s1 = useTypewriter("Machine Learning", 36, phase === 1);
  const s2 = useTypewriter("LLM Research", 36, phase === 2);
  const s3 = useTypewriter("Representation Learning", 36, phase === 3);

  React.useEffect(() => {
    // advance phase when each stage completes
    if (phase === 0 && name.done) {
      const t = window.setTimeout(() => setPhase(1), 500);
      return () => window.clearTimeout(t);
    }

    if (phase === 1 && s1.done) {
      const t = window.setTimeout(() => setPhase(2), 300);
      return () => window.clearTimeout(t);
    }

    if (phase === 2 && s2.done) {
      const t = window.setTimeout(() => setPhase(3), 300);
      return () => window.clearTimeout(t);
    }

    if (phase === 3 && s3.done) {
      const t = window.setTimeout(() => setPhase(4), 450);
      return () => window.clearTimeout(t);
    }

    if (phase === 4) {
      const t = window.setTimeout(() => setPhase(5), 500);
      return () => window.clearTimeout(t);
    }
  }, [phase, name.done, s1.done, s2.done, s3.done]);

  // We type first name only; last name appears as part of the same line once phase 0 is running.
  // If you want last name typed too, I can adjust; this reads cleaner and faster.

  return (
    <div className="text-center">
      {/* Name */}
      <h1 className="font-display text-5xl font-semibold tracking-[-0.02em] md:text-6xl">
        {name.out}
        <span className="text-[rgb(var(--accent))]">
          {name.done ? " Bajoria" : ""}
        </span>
        <span className="ml-0.5 inline-block w-[10px] animate-pulse text-neutral-200/80">
          {phase <= 3 ? "|" : ""}
        </span>
      </h1>

      {/* Skills row (typed progressively) */}
      <div className="mt-6 flex justify-center gap-4 text-sm text-neutral-300">
        <span>{phase >= 1 ? s1.out : ""}</span>
        <span>{phase >= 2 ? s2.out : ""}</span>
        <span>{phase >= 3 ? s3.out : ""}</span>
      </div>

      {/* Socials */}
      <div
        className={[
          "mt-6 flex justify-center gap-5 text-sm text-neutral-200/90 transition-all duration-300",
          phase >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
        ].join(" ")}
      >
        <IconLink
          href="https://www.linkedin.com/in/aadityabajoria"
          label="LinkedIn"
        >
          <LinkedInIcon />
        </IconLink>
        <span className="text-neutral-500">•</span>
        <IconLink href="https://github.com/adityabajoria" label="GitHub">
          <GitHubIcon />
        </IconLink>
      </div>

      {/* Buttons */}
      <div
        className={[
          "mt-10 flex justify-center gap-4 transition-all duration-300",
          phase >= 5 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
        ].join(" ")}
      >
        <a
          href="https://drive.google.com/file/d/1sEKMoBSvyWJLodJBJrxO45gtnxEkAhWu/view"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[rgb(var(--accent))] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-950 transition-transform duration-200 hover:-translate-y-0.5"
        >
          View Resume
        </a>

        <button
          onClick={() => scrollToId("contact")}
          className="rounded-full border border-white/15 bg-white/[0.035] px-7 py-3 text-xs uppercase tracking-wider text-neutral-50 transition-transform duration-200 hover:-translate-y-0.5"
        >
          Contact
        </button>
      </div>
    </div>
  );
}

/* ---------- Icon links ---------- */

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5",
        "text-neutral-200 transition hover:border-white/20 hover:text-[rgb(var(--accent))]"
      )}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      <span className="inline-flex h-4 w-4 items-center justify-center">
        {children}
      </span>
      <span className="text-sm">{label}</span>
      <span className="text-neutral-400">↗</span>
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zM8.5 8h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.5c0-1.8-.03-4.1-2.5-4.1-2.5 0-2.9 1.95-2.9 4v7.6h-4V8z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.5-.8 1.8-1.3-.7-.1-1.4-.4-2-.8-1.6-.9-2.6-2.7-2.6-5.2 0-1.1.4-2.1 1-2.9-.1-.2-.4-1.1.1-2.3 0 0 .8-.3 2.7 1 .8-.2 1.7-.3 2.6-.3.9 0 1.8.1 2.6.3 1.9-1.3 2.7-1 2.7-1 .5 1.2.2 2.1.1 2.3.6.8 1 1.8 1 2.9 0 2.5-1 4.3-2.6 5.2-.6.4-1.3.7-2 .8.3.3.6.8.6 1.6v2.4c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}

/* ---------- Contact ---------- */

function ContactInfo({
  icon,
  title,
  lines,
  href,
  linkLabel,
}: {
  icon: React.ReactNode;
  title: string;
  lines?: string[];
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="text-center">
      <div
        className={cn(
          "mx-auto grid h-14 w-14 place-items-center rounded-2xl",
          "bg-white/[0.03] ring-1 ring-white/10",
          "text-neutral-50/95"
        )}
      >
        {icon}
      </div>

      <div className="mt-5 text-sm font-semibold uppercase tracking-wider text-[rgb(var(--accent))]">
        {title}
      </div>

      {lines ? (
        <div className="mt-3 space-y-2 text-sm text-neutral-200/70">
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      ) : null}

      {href ? (
        <div className="mt-3">
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="text-sm text-neutral-50/85 underline decoration-white/15 underline-offset-4 transition hover:text-[rgb(var(--accent))] hover:decoration-[rgb(var(--accent))]/40"
          >
            {linkLabel ?? "Open"}
          </a>
        </div>
      ) : null}
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const to = "aadityabajoria005@gmail.com";
    const subject = encodeURIComponent(
      `Website message from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    );

    // mailto => opens visitor email client (no backend)
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 2500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </Field>

        <Field label="Email">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            type="email"
          />
        </Field>
      </div>

      <Field label="Message">
        <TextArea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here…"
          rows={6}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-neutral-200/60">
          Prefer email directly?{" "}
          <a
            href="mailto:aadityabajoria005@gmail.com"
            className="text-neutral-50/85 underline decoration-white/15 underline-offset-4 transition hover:text-[rgb(var(--accent))]"
          >
            aadityabajoria005@gmail.com
          </a>
        </div>

        <button
          type="submit"
          className={cn(
            "rounded-full bg-[rgb(var(--accent))] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-950",
            "transition-all duration-200 hover:translate-y-[-1px] hover:opacity-90",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--accent))]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          )}
        >
          Send Message
        </button>
      </div>

      {sent ? (
        <div className="text-sm text-[rgb(var(--accent))]">
          Message ready in your email client.
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-200/70">
        {label}
      </div>
      {children}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl bg-neutral-950/40 px-4 py-3 text-sm text-neutral-50",
        "ring-1 ring-white/10 placeholder:text-neutral-400/60",
        "transition focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))]/45"
      )}
    />
  );
}

function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-xl bg-neutral-950/40 px-4 py-3 text-sm text-neutral-50",
        "ring-1 ring-white/10 placeholder:text-neutral-400/60",
        "transition focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))]/45"
      )}
    />
  );
}

/* --- Icons for contact --- */

function PaperPlaneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M21.9 2.6a1 1 0 0 0-1.05-.2L2.7 9.8a1 1 0 0 0 .07 1.9l7.3 2.4 2.4 7.3a1 1 0 0 0 1.9.07l7.4-18.15a1 1 0 0 0-.2-1.05ZM12.9 12.9l-1.3 3.9-1.3-3.9-3.9-1.3 3.9-1.3 7.8-3.2-3.2 7.8-1.3-3.9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zM8.5 8h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.5c0-1.8-.03-4.1-2.5-4.1-2.5 0-2.9 1.95-2.9 4v7.6h-4V8z" />
    </svg>
  );
}
