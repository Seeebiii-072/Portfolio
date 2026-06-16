"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Brain,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  MessageCircle,
  MapPin,
  Moon,
  Send,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoadingScreen } from "@/components/loading-screen";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/motion";
import { Spotlight } from "@/components/spotlight";
import {
  certifications,
  contactCards,
  education,
  experiences,
  focusAreas,
  githubRepos,
  profile,
  projects,
  skills
} from "@/data/profile";
import { cn } from "@/lib/utils";

const NeuralScene = dynamic(
  () => import("@/components/three/neural-scene").then((mod) => mod.NeuralScene),
  {
    ssr: false,
    loading: () => <div className="pointer-events-none absolute inset-0 z-0" aria-hidden />
  }
);

type Repo = {
  name: string;
  html_url: string;
  language: string | null;
  description: string | null;
  updated_at: string;
};

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

const projectFilters = ["All", "LLM Automation", "Multimodal Search", "Speech AI", "Document AI", "Predictive Analytics"];

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.32em] text-cyan-200/70">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-white/58 md:text-lg">{description}</p>
    </Reveal>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs text-white/65">
      {children}
    </span>
  );
}

function RuntimeEffects({ theme, onThemeToggle }: { theme: "dark" | "light"; onThemeToggle: () => void }) {
  useEffect(() => {
    let frame = 0;
    const update = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
      });
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? window.scrollY / max : 0}`);
    };
    window.addEventListener("pointermove", update);
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", update);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <div className="progress-bar" aria-hidden />
      <div className="cursor-dot hidden md:block" aria-hidden />
      <div className="cursor-ring hidden md:block" aria-hidden />
      <button
        onClick={onThemeToggle}
        className="glass fixed bottom-5 left-5 z-40 grid size-12 place-items-center rounded-full text-white transition hover:-translate-y-1"
        aria-label="Toggle dark and light mode"
      >
        {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
      </button>
    </>
  );
}

function ContributionGraph() {
  const cells = useMemo(
    () =>
      Array.from({ length: 84 }, (_, index) => ({
        id: index,
        level: (index * 7 + index * index + 3) % 5
      })),
    []
  );

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/42">Contribution signal</p>
        <span className="text-xs text-white/45">AI builds</span>
      </div>
      <div className="grid grid-cols-12 gap-1">
        {cells.map((cell) => (
          <motion.span
            key={cell.id}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: cell.id * 0.004 }}
            className={cn(
              "aspect-square rounded-[5px] border border-white/5",
              cell.level === 0 && "bg-white/5",
              cell.level === 1 && "bg-cyan-300/20",
              cell.level === 2 && "bg-cyan-300/35",
              cell.level === 3 && "bg-green-300/45",
              cell.level === 4 && "bg-violet-300/55"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const suggestions = [
    "Ask about Haseeb's AI projects",
    "Need a computer vision engineer?",
    "Review multimodal and speech systems"
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="glass mb-3 w-[min(360px,calc(100vw-40px))] rounded-[28px] p-5"
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-white">AI portfolio assistant</p>
              <p className="mt-1 text-sm text-white/50">Quick guide for recruiters and collaborators.</p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white" aria-label="Close assistant">
              <X className="size-4" />
            </button>
          </div>
          <div className="space-y-2">
            {suggestions.map((item) => (
              <a key={item} href="#projects" className="block rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/68 transition hover:border-cyan-200/35 hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-white/40">
            Best path: scan featured systems, check GitHub, then use the contact form for roles or collaborations.
          </p>
        </motion.div>
      ) : null}
      <button
        onClick={() => setOpen((value) => !value)}
        className="grid size-14 place-items-center rounded-full bg-white text-black shadow-[0_0_50px_rgba(88,213,255,0.34)] transition hover:-translate-y-1"
        aria-label="Open AI assistant widget"
      >
        <MessageCircle className="size-6" />
      </button>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pb-20 pt-32 md:pt-40">
      <NeuralScene />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_72%_24%,rgba(88,213,255,0.16),transparent_25%),linear-gradient(to_bottom,transparent,rgba(5,6,8,0.9)_88%)]" />
      <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/8 px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-cyan-100"
          >
            <Sparkles className="size-4" />
            AI Engineer / Computer Vision / LLM Systems
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-balance max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl"
          >
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-7 max-w-2xl text-xl leading-8 text-white/68 md:text-2xl"
          >
            {profile.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild>
              <a href="#projects">
                View AI Projects <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={profile.resume}>
                <Download className="size-4" /> Download Resume
              </a>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4">
                <div className="text-2xl font-semibold text-white">{stat.value}</div>
                <div className="mt-1 text-xs text-white/48">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.24 }}
          className="relative mx-auto w-full max-w-[430px]"
        >
          <div className="absolute -inset-7 rounded-[48px] bg-gradient-to-tr from-cyan-400/20 via-blue-500/10 to-violet-500/20 blur-3xl" />
          <div className="glass relative overflow-hidden rounded-[34px] p-3">
            <div className="absolute left-0 top-8 h-px w-full bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent" />
            <Image
              src={profile.image}
              alt="Haseeb Ishtiaq professional portrait"
              width={900}
              height={900}
              priority
              className="aspect-[4/5] rounded-[26px] object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/12 bg-black/35 p-4 backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-100/75">Current focus</p>
              <p className="mt-1 text-sm text-white/80">Multimodal AI, document intelligence, and speech systems</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell py-24">
      <SectionHeading
        eyebrow="01 / About"
        title="Applied AI engineering with a product builder's mindset."
        description="I combine machine learning, backend APIs, document pipelines, speech models, and user-facing interfaces to turn AI experiments into useful systems."
      />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="glass rounded-[28px] p-7 md:p-9">
          <p className="text-lg leading-8 text-white/70">{profile.summary}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <MapPin className="mb-3 size-5 text-cyan-200" />
              <p className="text-sm text-white/55">Based in</p>
              <p className="font-medium text-white">{profile.location}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <Brain className="mb-3 size-5 text-green-200" />
              <p className="text-sm text-white/55">Degree</p>
              <p className="font-medium text-white">BS Artificial Intelligence</p>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {focusAreas.map((area, index) => (
            <Reveal key={area.title} delay={index * 0.05} className="glass group rounded-[28px] p-6 transition hover:-translate-y-1 hover:border-cyan-200/35">
              <area.icon className="mb-5 size-7 text-cyan-200 transition group-hover:scale-110" />
              <h3 className="text-lg font-semibold text-white">{area.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{area.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell py-24">
      <SectionHeading
        eyebrow="02 / Technical Stack"
        title="A stack built for intelligent products."
        description="The portfolio emphasizes practical AI delivery: model tooling, APIs, vector search, dashboards, and cross-platform mobile interfaces."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal key={skill.category} delay={index * 0.04} className="glass group rounded-[28px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <skill.icon className="size-7 text-cyan-200" />
              <div className="h-px flex-1 bg-gradient-to-r from-cyan-200/40 to-transparent ml-4" />
            </div>
            <h3 className="text-lg font-semibold">{skill.category}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section-shell py-24">
      <SectionHeading
        eyebrow="03 / Featured Systems"
        title="Production-minded AI projects across documents, speech, vision, and retrieval."
        description="Each project is presented as an AI system with problem framing, technical stack, and a direct path to the source repository."
      />
      <Reveal className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm transition",
              activeFilter === filter
                ? "border-cyan-200/60 bg-cyan-200/15 text-cyan-50"
                : "border-white/10 bg-white/5 text-white/55 hover:border-white/20 hover:text-white"
            )}
          >
            {filter}
          </button>
        ))}
      </Reveal>
      <motion.div layout className="grid gap-5 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.04}
            className={cn(
              "glass group relative overflow-hidden rounded-[30px] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/35",
              project.featured ? "lg:min-h-[340px]" : ""
            )}
          >
            <div className="absolute -right-16 -top-16 size-44 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-cyan-300/20" />
            <div className="relative">
              <div className="mb-5 flex items-center justify-between gap-4">
                <Badge>{project.category}</Badge>
                {project.featured ? <Badge>Featured</Badge> : null}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/58 md:text-base">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-white/42">
                  <span className="size-2 rounded-full bg-green-300 shadow-[0_0_20px_rgba(86,240,166,0.7)]" />
                  AI System
                </div>
                <Button asChild variant="secondary" size="sm">
                  <a href={project.href} target="_blank" rel="noreferrer">
                    GitHub <ExternalLink className="size-4" />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </motion.div>
    </section>
  );
}

function GitHubShowcase() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [user, setUser] = useState<GithubUser | null>(null);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      fetch("https://api.github.com/users/Seeebiii-072/repos?per_page=100&sort=updated").then((response) => response.json()),
      fetch("https://api.github.com/users/Seeebiii-072").then((response) => response.json())
    ]).then(([repoResult, userResult]) => {
      if (!active) return;
      if (repoResult.status === "fulfilled" && Array.isArray(repoResult.value)) {
        setRepos(repoResult.value.slice(0, 8));
      }
      if (userResult.status === "fulfilled" && userResult.value?.public_repos) {
        setUser(userResult.value as GithubUser);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const fallback = useMemo(
    () =>
      githubRepos.slice(0, 8).map((name) => ({
        name,
        html_url: `${profile.github}/${name}`,
        language: name.includes("Speech-To-Text") ? "Dart" : "Python",
        description: null,
        updated_at: ""
      })),
    []
  );

  const list = repos.length ? repos : fallback;

  return (
    <section id="github" className="section-shell py-24">
      <SectionHeading
        eyebrow="04 / GitHub"
        title="A public repository trail of AI experiments and systems."
        description="Live GitHub data is loaded in the browser with a curated fallback so the section remains resilient."
      />
      <Reveal className="glass mb-5 rounded-[30px] p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-14 place-items-center rounded-2xl bg-white text-black">
              <Github className="size-7" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Seeebiii-072</h3>
              <p className="text-sm text-white/55">AI Engineer and Deep Learning enthusiast with 14 public repositories.</p>
            </div>
          </div>
          <Button asChild variant="secondary">
            <a href={profile.github} target="_blank" rel="noreferrer">
              Open GitHub <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </Reveal>
      <Reveal className="mb-5 grid gap-4 md:grid-cols-[0.85fr_1.15fr]">
        <div className="glass rounded-[28px] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-100/65">GitHub stats</p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              ["Repos", user?.public_repos ?? 14],
              ["Followers", user?.followers ?? 0],
              ["Following", user?.following ?? 1]
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-semibold">{value}</div>
                <div className="mt-1 text-xs text-white/45">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <ContributionGraph />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {list.map((repo, index) => (
          <Reveal key={repo.name} delay={index * 0.03} className="glass group rounded-[24px] p-5 transition hover:-translate-y-1">
            <div className="mb-5 flex items-center justify-between">
              <Github className="size-5 text-white/60" />
              <span className="size-2 rounded-full bg-cyan-300" />
            </div>
            <h3 className="line-clamp-2 min-h-12 text-sm font-semibold text-white">{repo.name}</h3>
            <p className="mt-3 line-clamp-3 min-h-16 text-xs leading-5 text-white/45">
              {repo.description ?? "Public repository from Haseeb's AI engineering project collection."}
            </p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-white/50">{repo.language ?? "Code"}</span>
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-cyan-200 transition group-hover:translate-x-1">
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-shell py-24">
      <SectionHeading
        eyebrow="05 / Experience"
        title="AI internships focused on research, automation, speech, and document systems."
        description="The timeline connects academic AI foundations with practical engineering work in national technology park environments."
      />
      <div className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-cyan-200 via-white/20 to-transparent md:left-1/2" />
        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <Reveal key={experience.company} className={cn("relative md:w-[calc(50%-28px)]", index % 2 ? "md:ml-auto" : "")}>
              <div className="absolute -left-[3px] top-7 size-3 rounded-full bg-cyan-200 shadow-[0_0_26px_rgba(88,213,255,0.8)] md:hidden" />
              <div className="glass rounded-[28px] p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge>{experience.period}</Badge>
                  {experience.current ? <Badge>Current</Badge> : null}
                </div>
                <h3 className="text-xl font-semibold">{experience.role}</h3>
                <p className="mt-1 text-cyan-100/80">{experience.company}</p>
                <p className="mt-1 text-sm text-white/45">{experience.location}</p>
                <ul className="mt-5 space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-white/58">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-200" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.stack.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="certifications" className="section-shell py-24">
      <SectionHeading
        eyebrow="06 / Credentials"
        title="Education and certifications that support the AI engineering track."
        description="Formal AI education, practical certifications, and project-led proof of technical growth."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          {education.map((item) => (
            <Reveal key={item.title} className="glass rounded-[26px] p-6">
              <item.icon className="mb-4 size-6 text-cyan-200" />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-white/58">{item.institution}</p>
              <p className="mt-2 text-sm text-white/42">{item.period}</p>
              <p className="mt-3 text-sm text-green-100/80">{item.detail}</p>
            </Reveal>
          ))}
        </div>
        <div className="space-y-5">
          {certifications.map((item) => (
            <Reveal key={item.title} className="glass rounded-[26px] p-6">
              <Award className="mb-4 size-6 text-violet-200" />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-white/58">{item.provider}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/45">
                <Calendar className="size-4" />
                {item.date}
              </div>
              <p className="mt-2 font-mono text-xs text-cyan-100/70">{item.code}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? "")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Message could not be sent.");
      }

      form.reset();
      setStatus("success");
      setFeedback("Message sent successfully. I will get it directly in my email inbox.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Message could not be sent.");
    }
  }

  return (
    <section id="contact" className="section-shell py-24">
      <SectionHeading
        eyebrow="07 / Contact"
        title="Let's build intelligent systems."
        description="Available for AI engineering roles, internships, applied AI collaborations, and product-focused machine learning work."
      />
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="grid gap-4 sm:grid-cols-2">
          {contactCards.map((card) => (
            <a key={card.label} href={card.href} className="glass group rounded-[24px] p-5 transition hover:-translate-y-1 hover:border-cyan-200/35">
              <card.icon className="mb-4 size-5 text-cyan-200" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/35">{card.label}</p>
              <p className="mt-2 break-words text-sm text-white/78">{card.value}</p>
            </a>
          ))}
        </Reveal>
        <Reveal className="glass rounded-[30px] p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input name="name" placeholder="Your name" required />
              <Input name="email" type="email" placeholder="Email address" required />
            </div>
            <Input name="subject" placeholder="Subject" required />
            <Textarea name="message" placeholder="Tell me about the AI system, role, or collaboration." required />
            {feedback ? (
              <p
                className={cn(
                  "rounded-2xl border px-4 py-3 text-sm",
                  status === "success"
                    ? "border-green-300/25 bg-green-300/10 text-green-100"
                    : "border-red-300/25 bg-red-300/10 text-red-100"
                )}
              >
                {feedback}
              </p>
            ) : null}
            <Button type="submit" className="w-full sm:w-auto" disabled={status === "sending"}>
              <Send className="size-4" /> {status === "sending" ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="section-shell relative overflow-hidden border-t border-white/10 py-10">
      <motion.div
        className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-white/45">AI Engineer | Computer Vision | LLM Systems</p>
        </div>
        <div className="flex gap-2">
          {profile.socials.map((social) => (
            <Button key={social.label} asChild variant="ghost" size="icon">
              <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={social.label}>
                <social.icon className="size-5" />
              </a>
            </Button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-xs text-white/35">© 2026 Haseeb Ishtiaq. Built with Next.js, Three.js, Framer Motion, GSAP, and an AI-first design system.</p>
    </footer>
  );
}

export function PortfolioPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".parallax-band", {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
      }
    });
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <main>
      <LoadingScreen />
      <RuntimeEffects theme={theme} onThemeToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))} />
      <AssistantWidget />
      <Spotlight />
      <div className="noise" />
      <div className="parallax-band fixed left-1/2 top-1/4 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-400/10 via-transparent to-violet-400/10 blur-3xl" />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHubShowcase />
      <Experience />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  );
}
