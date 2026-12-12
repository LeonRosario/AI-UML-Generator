import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Boxes,
  Check,
  ChevronDown,
  ChevronLeft,
  Circle,
  Download,
  FileText,
  Layers,
  Minus,
  MousePointer2,
  Plus,
  Redo2,
  Sparkles,
  Undo2,
  UserRound,
} from 'lucide-react';
import { ActorFigure } from '@/components/diagram/nodes/ActorNode';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/cn';
import './laptop-showcase.css';

const EASE = [0.19, 1, 0.22, 1] as const;
const COPY_DELAY = 2200;
const LID_DELAY = 1.4;

const STAGE_WIDTH = 760;
const STAGE_HEIGHT = 650;

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export function CinematicHero() {
  const prefersReducedQuery =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reducedMotion = useReducedMotion() ?? prefersReducedQuery;
  const reduce = Boolean(reducedMotion) || prefersReducedQuery;
  const [opened, setOpened] = useState(prefersReducedQuery);
  const [copyVisible, setCopyVisible] = useState(prefersReducedQuery);

  useEffect(() => {
    if (reduce) {
      setOpened(true);
      setCopyVisible(true);
      return;
    }

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setOpened(true));
    });
    const copyTimer = window.setTimeout(() => setCopyVisible(true), COPY_DELAY);

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      window.clearTimeout(copyTimer);
    };
  }, [reduce]);

  const reveal = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: copyVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: reduce ? 0 : 0.72, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="landing-hero"
      className="cinematic-hero relative isolate min-h-[100svh] overflow-hidden text-white"
    >
      <HeroBackdrop />

      <div className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-7xl grid-cols-1 items-center gap-7 px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5 lg:pb-12 lg:pt-20">
        <div className="order-last mx-auto w-full max-w-xl text-center lg:order-first lg:mx-0 lg:text-left">
          <motion.div {...reveal(0)} className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.17em] text-slate-300 shadow-[0_0_30px_-12px_rgba(99,102,241,0.7)] backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-400" />
              </span>
              AI-powered UML workspace
            </span>
          </motion.div>

          <motion.h1
            {...reveal(0.08)}
            className="mt-6 text-balance text-[clamp(1.95rem,9.6vw,2.35rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white sm:text-[3.2rem] lg:text-[2.85rem] xl:text-[3.6rem]"
          >
            <span className="block">Turn requirements</span>
            <span className="block">
              into{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                UML diagrams
              </span>
            </span>
            <span className="block">with AI</span>
          </motion.h1>

          <motion.p
            {...reveal(0.16)}
            className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-slate-400 sm:text-base lg:mx-0"
          >
            Describe your software in plain English. UMLForge turns it into structured, editable UML — with actors,
            classes, relationships, and export-ready details.
          </motion.p>

          <motion.div
            {...reveal(0.24)}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <Link to="/app/projects">
              <Button
                size="lg"
                variant="accent"
                className="group w-full shadow-[0_18px_50px_-18px_rgba(99,102,241,0.9)] sm:w-auto"
              >
                Generate Diagram
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <a href="#features" className="sm:w-auto">
              <Button size="lg" variant="glass" className="w-full sm:w-auto">
                Explore features
              </Button>
            </a>
          </motion.div>

          <motion.div
            {...reveal(0.32)}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 lg:justify-start"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-400/10 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              No setup required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-400/10 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              Free starter plan
            </span>
          </motion.div>
        </div>

        <motion.div
          className="order-first flex w-full items-center justify-center lg:order-last"
          initial={reduce ? false : { opacity: 0, y: 26, scale: 0.975 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduce ? 0 : 1.05, delay: reduce ? 0 : 0.12, ease: EASE }}
        >
          <LaptopShowcase opened={opened} reduce={reduce} />
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#03050a] to-transparent"
      />
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="cinematic-aurora absolute -left-48 top-[18%] h-[520px] w-[520px] rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="cinematic-aurora cinematic-aurora--delay absolute -right-24 top-0 h-[620px] w-[620px] rounded-full bg-cyan-500/[0.08] blur-[150px]" />
      <div className="absolute left-1/2 top-[46%] h-[660px] w-[1040px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.14),transparent_65%)]" />
      <div className="cinematic-orbit absolute left-[58%] top-[57%] h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute left-[58%] top-[57%] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#03050a]/95 to-transparent" />
      <div className="cinematic-grain absolute inset-0" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Laptop                                                             */
/* ------------------------------------------------------------------ */

function LaptopShowcase({ opened, reduce }: { opened: boolean; reduce: boolean }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = fitRef.current;
    if (!element) return;

    const updateScale = () => {
      const width = element.getBoundingClientRect().width;
      if (width > 0) setScale(width / STAGE_WIDTH);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={fitRef} className="laptop-fit pointer-events-none" aria-hidden="true">
      <div className="laptop-scaler" style={{ transform: `scale(${scale})` }}>
        <div className="laptop-stage">
          <motion.div
            className="laptop-closed"
            initial={reduce ? false : { opacity: 1 }}
            animate={{ opacity: opened ? 0 : 1, y: opened ? -18 : 0, scale: opened ? 1.015 : 1 }}
            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 1.2, ease: 'easeInOut' }}
          >
            <div className="laptop-closed-shadow" />
            <div className="laptop-closed-body">
              <div className="laptop-closed-base" />
              <div className="laptop-closed-lid">
                <span className="laptop-closed-sheen" />
                <Boxes className="laptop-closed-logo" strokeWidth={1.2} />
                <span className="laptop-closed-seam" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="laptop-camera"
            initial={reduce ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduce ? 0 : 0.42, delay: reduce ? 0 : 1.52, ease: 'easeOut' }}
          >
            <motion.div
              className="laptop-aura"
              initial={reduce ? false : { opacity: 0.26 }}
              animate={{ opacity: 0.92 }}
              transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 1.55, ease: 'easeOut' }}
            />
            <div className="laptop-floor-shadow" />

            <div className="laptop-scene">
              <div className="laptop-group">
                <div className="laptop-base">
                  <div className="laptop-hinge" />
                  <div className="laptop-speaker laptop-speaker--left" />
                  <div className="laptop-speaker laptop-speaker--right" />
                  <div className="laptop-keyboard" />
                  <div className="laptop-trackpad" />
                  <div className="laptop-front-lip" />
                  <motion.div
                    className="laptop-deck-glow"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 1.8, ease: 'easeOut' }}
                  />
                </div>

                <motion.div
                  className="laptop-lid"
                  initial={reduce ? false : { rotateX: -60 }}
                  animate={{ rotateX: reduce ? -4 : opened ? -4 : -60 }}
                  transition={{ duration: reduce ? 0 : 1.45, delay: reduce ? 0 : LID_DELAY, ease: EASE }}
                >
                  <div className="laptop-lid-face laptop-lid-back">
                    <Boxes className="laptop-logo-etch h-10 w-10" strokeWidth={1.25} />
                  </div>

                  <div className="laptop-lid-face laptop-lid-front">
                    <div className="laptop-camera-dot" />
                    <div className="laptop-display-frame">
                      <div className="laptop-screen">
                        <LaptopScreen reduce={reduce} />
                        <motion.div
                          className="absolute inset-0 z-20 bg-[#04060b]"
                          initial={reduce ? false : { opacity: 0.92 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 1.05, delay: reduce ? 0 : 1.95, ease: 'easeOut' }}
                        />
                        <div className="laptop-screen-shade" />
                        <div className="laptop-screen-glare" />
                        <div className="laptop-screen-scanline" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen: the UMLForge editor                                        */
/* ------------------------------------------------------------------ */

function LaptopScreen({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      className="laptop-ui text-slate-900"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 1.95, ease: 'easeOut' }}
    >
      <ScreenHeader />
      <div className="flex min-h-0 flex-1">
        <ScreenSidebar reduce={reduce} />
        <ScreenCanvas reduce={reduce} />
      </div>
    </motion.div>
  );
}

function ScreenHeader() {
  return (
    <div className="flex h-[34px] shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-2.5">
      <div className="grid h-5 w-5 place-items-center rounded text-slate-400">
        <ChevronLeft className="h-3 w-3" />
      </div>
      <div className="h-4 w-px bg-slate-200" />
      <Logo
        className="[&>span:last-child]:text-[11px]"
        markClassName="h-[18px] w-[18px] rounded-[5px]"
      />
      <div className="h-4 w-px bg-slate-200" />
      <div className="min-w-0">
        <div className="flex items-center gap-1">
          <span className="max-w-[84px] truncate text-[9.5px] font-semibold text-slate-800">
            Student Portal
          </span>
          <ChevronDown className="h-2.5 w-2.5 text-slate-400" />
        </div>
        <div className="flex items-center gap-1 text-[6.5px] font-medium text-slate-400">
          <span className="h-1 w-1 rounded-full bg-emerald-500" />
          Saved
        </div>
      </div>

      <div className="mx-auto flex items-center gap-0.5 text-slate-500">
        {[Undo2, Redo2].map((Icon, index) => (
          <div key={index} className="grid h-6 w-6 place-items-center rounded-md">
            <Icon className="h-3 w-3" />
          </div>
        ))}
        <div className="mx-0.5 h-4 w-px bg-slate-200" />
        <div className="grid h-6 w-6 place-items-center rounded-md">
          <Minus className="h-3 w-3" />
        </div>
        <span className="min-w-[24px] text-center text-[7px] font-medium text-slate-500">100%</span>
        <div className="grid h-6 w-6 place-items-center rounded-md">
          <Plus className="h-3 w-3" />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <div className="flex h-[22px] items-center gap-1 rounded-md px-1.5 text-[7.5px] font-medium text-slate-600">
          <Sparkles className="h-2.5 w-2.5 text-indigo-500" />
          AI Assistant
        </div>
        <div className="flex h-[22px] items-center gap-1 rounded-md border border-slate-200 px-1.5 text-[7.5px] font-medium text-slate-600 shadow-sm">
          <Download className="h-2.5 w-2.5" />
          Export
        </div>
        <div className="flex h-[22px] items-center gap-1 rounded-md bg-indigo-500 px-2 text-[7.5px] font-semibold text-white shadow-sm">
          <Check className="h-2.5 w-2.5" />
          Save
        </div>
      </div>
    </div>
  );
}

function ScreenSidebar({ reduce }: { reduce: boolean }) {
  const tools = [
    { icon: MousePointer2, label: 'Select' },
    { icon: UserRound, label: 'Actor' },
    { icon: Circle, label: 'Use case' },
    { icon: Layers, label: 'Class' },
  ];

  return (
    <motion.aside
      className="flex w-[166px] shrink-0 flex-col border-r border-slate-200 bg-white"
      initial={reduce ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 2.15, ease: EASE }}
    >
      <div className="flex shrink-0 items-center gap-0.5 border-b border-slate-200 p-1.5">
        <div className="flex h-[22px] flex-1 items-center justify-center gap-1 rounded-md bg-white text-[8px] font-semibold text-slate-800 shadow-sm">
          <Layers className="h-2.5 w-2.5 text-indigo-500" />
          Shapes
        </div>
        <div className="flex h-[22px] flex-1 items-center justify-center rounded-md text-[8px] font-medium text-slate-400">
          Templates
        </div>
      </div>

      <div className="border-b border-slate-200 p-2">
        <div className="rounded-lg border border-indigo-100 bg-gradient-to-b from-indigo-50/90 to-white p-2 shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded bg-indigo-500/10">
              <Sparkles className="h-2.5 w-2.5 text-indigo-500" />
            </span>
            <span className="text-[8.5px] font-semibold text-slate-800">Generate with AI</span>
          </div>
          <div className="mt-1.5 rounded-md border border-slate-200 bg-white px-1.5 py-1.5 text-[7.5px] leading-[1.5] text-slate-500 shadow-inner">
            <span className="font-medium text-slate-700">A student portal where</span> students register for courses
            and instructors create assignments
            <span className="laptop-caret" />
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-indigo-600">Use Case</span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[6.5px] font-medium text-slate-500">UML 2.5</span>
            <span className="ml-auto flex items-center gap-0.5 text-[6.5px] font-medium text-emerald-600">
              <span className="h-1 w-1 rounded-full bg-emerald-500" />
              Ready
            </span>
          </div>
          <div className="mt-1.5 flex h-[23px] items-center justify-center gap-1 rounded-md bg-indigo-500 text-[7.5px] font-semibold text-white shadow-[0_4px_10px_-4px_rgba(99,102,241,0.8)]">
            <Sparkles className="h-2.5 w-2.5" />
            Generate diagram
          </div>
        </div>
      </div>

      <div className="p-2">
        <div className="flex items-center justify-between">
          <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">Shapes</span>
          <span className="text-[6.5px] font-medium text-slate-400">4</span>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1">
          {tools.map((tool) => (
            <div
              key={tool.label}
              className={cn(
                'flex h-[25px] items-center gap-1 rounded-md border px-1.5 text-[7px] font-medium',
                tool.label === 'Select'
                  ? 'border-indigo-100 bg-indigo-50 text-indigo-600'
                  : 'border-slate-200 bg-white text-slate-600',
              )}
            >
              <tool.icon className="h-2.5 w-2.5" />
              {tool.label}
            </div>
          ))}
        </div>
      </div>

      <div className="p-2 pt-0">
        <div className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">Recent</div>
        <div className="mt-1.5 flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1">
          <FileText className="h-2.5 w-2.5 text-slate-400" />
          <span className="truncate text-[7px] font-medium text-slate-600">Course registration</span>
        </div>
      </div>

      <div className="mt-auto border-t border-slate-200 p-2">
        <div className="flex items-center justify-between text-[6.5px] font-medium text-slate-400">
          <span className="flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5 text-indigo-400" />
            AI credits
          </span>
          <span>8 / 10</span>
        </div>
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        </div>
      </div>
    </motion.aside>
  );
}

function ScreenCanvas({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative min-w-0 flex-1 overflow-hidden">
      <div className="laptop-canvas-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_16%,rgba(99,102,241,0.08),transparent_55%)]" />

      <div className="absolute left-2 top-2 z-20 flex items-center gap-1">
        <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-1.5 py-0.5 text-[6.5px] font-semibold text-slate-500 shadow-sm">
          <Layers className="h-2.5 w-2.5 text-indigo-500" />
          Use Case Diagram
        </div>
        <motion.div
          className="flex items-center gap-1 rounded-md border border-emerald-100 bg-emerald-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-emerald-600 shadow-sm"
          initial={reduce ? false : { opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 3.6, ease: EASE }}
        >
          <Sparkles className="h-2.5 w-2.5" />
          AI generated
        </motion.div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-2 pb-2 pt-3">
        <div className="relative h-[378px] w-[540px]">
          <div
            className={cn(
              'absolute rounded-lg border bg-white/35',
              'left-[150px] top-[24px] h-[306px] w-[360px] border-slate-300/80',
            )}
          >
            <div className="absolute -top-2.5 left-4 flex items-center gap-1 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[6.5px] font-semibold text-slate-500 shadow-sm">
              <Layers className="h-2 w-2 text-slate-400" />
              Student Portal System
            </div>
          </div>

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 540 378"
            fill="none"
          >
            <defs>
              <marker
                id="laptop-uml-arrow"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
              </marker>
            </defs>
            {[
              { d: 'M 112 118 C 180 118, 210 71, 300 71', delay: 3.2 },
              { d: 'M 112 124 C 185 124, 225 131, 300 131', delay: 3.31 },
              { d: 'M 112 262 C 185 262, 225 217, 300 217', delay: 3.42 },
              { d: 'M 112 268 C 185 268, 225 277, 300 277', delay: 3.53 },
            ].map((edge, index) => (
              <motion.path
                key={index}
                d={edge.d}
                stroke="#94a3b8"
                strokeWidth={1.15}
                strokeLinecap="round"
                markerEnd="url(#laptop-uml-arrow)"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : edge.delay, ease: 'easeOut' }}
              />
            ))}
          </svg>

          <ActorPreview label="Student" x={36} y={82} delay={2.95} reduce={reduce} />
          <ActorPreview label="Instructor" x={36} y={226} delay={3.07} reduce={reduce} />

          <UseCasePreview label="Register Course" x={300} y={52} width={152} delay={3.1} reduce={reduce} selected />
          <UseCasePreview label="View Grades" x={300} y={112} width={152} delay={3.19} reduce={reduce} />
          <UseCasePreview label="Create Course" x={300} y={198} width={152} delay={3.28} reduce={reduce} />
          <UseCasePreview label="Grade Assignments" x={300} y={258} width={162} delay={3.37} reduce={reduce} />

          {!reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute bottom-2 top-2 z-10 w-24 bg-gradient-to-r from-transparent via-indigo-400/20 to-transparent"
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 560, opacity: [0, 0.85, 0.85, 0] }}
              transition={{
                duration: 1.35,
                delay: 3,
                ease: 'easeInOut',
                times: [0, 0.18, 0.82, 1],
              }}
            />
          )}
        </div>
      </div>

      <div className="absolute bottom-2 left-2 z-20 flex items-center gap-0.5 rounded-md border border-slate-200 bg-white/95 p-0.5 text-slate-500 shadow-sm">
        <div className="grid h-4 w-4 place-items-center">
          <Minus className="h-2.5 w-2.5" />
        </div>
        <span className="min-w-[24px] text-center text-[6.5px] font-semibold">100%</span>
        <div className="grid h-4 w-4 place-items-center">
          <Plus className="h-2.5 w-2.5" />
        </div>
      </div>

      <AiGenerationCard reduce={reduce} />
    </div>
  );
}

function ActorPreview({
  label,
  x,
  y,
  delay,
  reduce,
}: {
  label: string;
  x: number;
  y: number;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      className="absolute flex w-[76px] flex-col items-center"
      style={{ left: x, top: y }}
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : delay, ease: EASE }}
    >
      <ActorFigure className="h-7 w-7 text-slate-600" />
      <span className="mt-0.5 text-[8px] font-medium text-slate-600">{label}</span>
    </motion.div>
  );
}

function UseCasePreview({
  label,
  x,
  y,
  width,
  delay,
  reduce,
  selected = false,
}: {
  label: string;
  x: number;
  y: number;
  width: number;
  delay: number;
  reduce: boolean;
  selected?: boolean;
}) {
  return (
    <motion.div
      className={cn(
        'absolute flex h-[38px] items-center justify-center rounded-full border bg-white text-[8px] font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.06)]',
        selected ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-400',
      )}
      style={{ left: x, top: y, width }}
      initial={reduce ? false : { opacity: 0, scale: 0.84 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {label}
      {selected && (
        <>
          <span className="absolute -left-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full border border-white bg-indigo-500" />
          <span className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full border border-white bg-indigo-500" />
          <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-white bg-indigo-500" />
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-white bg-indigo-500" />
        </>
      )}
    </motion.div>
  );
}

function AiGenerationCard({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute bottom-2 right-2 z-20 h-[68px] w-[196px]">
      <motion.div
        className="absolute inset-0 rounded-lg border border-slate-200 bg-white/95 p-2 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)]"
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={
          reduce
            ? { opacity: 0 }
            : { opacity: [0, 1, 1, 0], y: [6, 0, 0, 0] }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 2.1, delay: 2.8, times: [0, 0.12, 0.82, 1], ease: 'easeInOut' }
        }
      >
        <div className="flex items-center gap-1">
          <span className="grid h-4 w-4 place-items-center rounded bg-indigo-500/10">
            <Sparkles className="h-2.5 w-2.5 text-indigo-500" />
          </span>
          <span className="text-[8px] font-semibold text-slate-800">AI is generating</span>
          <span className="ml-auto rounded bg-slate-100 px-1 py-0.5 text-[6px] font-semibold uppercase tracking-wide text-slate-400">
            Live
          </span>
        </div>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="laptop-ai-progress h-full w-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduce ? 0 : 1.55, delay: reduce ? 0 : 3, ease: EASE }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-[6.5px] text-slate-400">
          <span>Placing actors & use cases</span>
          <span className="font-semibold text-indigo-500">72%</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 rounded-lg border border-emerald-100 bg-white/95 p-2 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)]"
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 4.5, ease: EASE }}
      >
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
            <Check className="h-2.5 w-2.5" />
          </span>
          <div className="min-w-0">
            <div className="text-[8px] font-semibold text-slate-800">Diagram ready</div>
            <div className="text-[6.5px] text-slate-400">6 shapes · 4 relationships</div>
          </div>
          <span className="ml-auto rounded bg-indigo-50 px-1 py-0.5 text-[6px] font-semibold text-indigo-600">UML</span>
        </div>
        <div className="mt-1.5 flex items-center gap-1">
          <span className="flex h-[16px] flex-1 items-center justify-center rounded bg-indigo-500 text-[6.5px] font-semibold text-white">
            Open in editor
          </span>
          <span className="flex h-[16px] items-center justify-center rounded border border-slate-200 px-1.5 text-[6.5px] font-medium text-slate-500">
            Regenerate
          </span>
        </div>
      </motion.div>
    </div>
  );
}
