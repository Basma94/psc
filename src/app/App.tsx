import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wifi, Cloud, Cpu, Shield, Layers, Server, Users, Bot, Rocket, Target,
  Tag, Clock, Briefcase, Link, ArrowRight, ChevronRight, Check,
  Lightbulb, Route, MessageCircle, Building, Headphones, Sparkles,
  Factory, Gauge, Smartphone, Monitor, Globe, Laptop, Download, FileText,
  ExternalLink, Search, Filter, CheckCircle, RotateCcw, Zap
} from "lucide-react";

// ─── MARKER ────────────────────────────────────────────────────────────────
// {/* MARKER-MAKE-KIT-INVOKED */}

// ─── TYPES ─────────────────────────────────────────────────────────────────
type Screen =
  | "landing"
  | "j1_catalogue" | "j1_product" | "j1_services" | "j1_service" | "j1_solution"
  | "j2_start" | "j2_chat" | "j2_analysis" | "j2_recs" | "j2_compare"
  | "j2_story" | "j2_impact" | "j2_review" | "j2_generate"
  | "readiness" | "final";

type Journey = "known" | "guided" | null;

interface Readiness {
  problem: boolean | null;
  solution: boolean | null;
  requirements: boolean | null;
  delivery: boolean | null;
  budget: boolean | null;
}

interface AppState {
  screen: Screen;
  journey: Journey;
  productId: string | null;
  serviceId: string | null;
  recIdx: number | null;
  deliveryOpt: string | null;
  readiness: Readiness;
}

const INITIAL_STATE: AppState = {
  screen: "landing",
  journey: null,
  productId: null,
  serviceId: null,
  recIdx: null,
  deliveryOpt: null,
  readiness: { problem: null, solution: null, requirements: null, delivery: null, budget: null },
};

// ─── DATA ──────────────────────────────────────────────────────────────────
const CATEGORIES = ["Network", "Cloud", "Security", "Connectivity", "AI & Automation", "Digital Services", "IoT", "Infrastructure"];
const SERVICE_DOMAINS = ["Network Services", "Cloud Services", "Security Services", "Connectivity Services", "Compute Services", "Management Services", "Support Services"];

const ICON_MAP: Record<string, React.ElementType> = {
  wifi: Wifi, cloud: Cloud, cpu: Cpu, shield: Shield, layers: Layers,
  server: Server, users: Users, bot: Bot, rocket: Rocket, target: Target,
  tag: Tag, clock: Clock, briefcase: Briefcase, link: Link, sparkle: Sparkles,
  factory: Factory, gauge: Gauge, simcard: Smartphone, monitor: Monitor,
  globe: Globe, laptop: Laptop, download: Download, file: FileText,
  external: ExternalLink, route: Route, message: MessageCircle,
  building: Building, headset: Headphones, bulb: Lightbulb, checkCircle: CheckCircle,
};

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const C = ICON_MAP[name] || Zap;
  return <C size={18} className={className} />;
}

const PRODUCTS = [
  {
    id: "5g", name: "Private 5G Network", category: "Network", icon: "wifi", color: "red",
    short: "Dedicated 5G network for enterprises and industries.",
    desc: "Private 5G Network enables enterprises to build a secure, high-performance wireless network tailored to their business needs.",
    badges: [["Enterprise", "navy"], ["Network", "blue"], ["5G", "red"], ["High Impact", "orange"]] as [string, string][],
    outcomes: [
      { k: "Increase productivity", v: "Up to 30% improvement", icon: "gauge", color: "teal" },
      { k: "Reduce downtime", v: "Up to 25% reduction", icon: "clock", color: "blue" },
      { k: "Improve safety", v: "Real-time monitoring", icon: "shield", color: "red" },
      { k: "Enable innovation", v: "Support Industry 4.0", icon: "sparkle", color: "purple" },
    ],
    services: ["radio", "core", "sim"],
  },
  {
    id: "sdwan", name: "SD-WAN Connect", category: "Cloud", icon: "globe", color: "blue",
    short: "Secure, intelligent WAN connectivity.",
    desc: "SD-WAN Connect gives distributed sites centrally managed, application-aware connectivity across public and private networks.",
    badges: [["Popular", "orange"], ["Enterprise", "navy"]] as [string, string][],
    outcomes: [
      { k: "Cut network costs", v: "Up to 20% savings", icon: "gauge", color: "teal" },
      { k: "Faster rollout", v: "Sites live in days", icon: "clock", color: "blue" },
      { k: "App-aware routing", v: "Prioritise critical traffic", icon: "route", color: "purple" },
      { k: "Central visibility", v: "One pane of glass", icon: "monitor", color: "orange" },
    ],
    services: ["core", "sim"],
  },
  {
    id: "analytics", name: "Network Analytics", category: "AI & Automation", icon: "cpu", color: "purple",
    short: "AI-powered network insights and analytics.",
    desc: "Network Analytics applies machine learning to network telemetry to surface anomalies, capacity risk, and optimisation opportunities before they affect customers.",
    badges: [["AI Powered", "purple"], ["Analytics", "teal"]] as [string, string][],
    outcomes: [
      { k: "Predict issues", v: "Before customer impact", icon: "target", color: "red" },
      { k: "Cut MTTR", v: "Up to 40% faster", icon: "clock", color: "blue" },
      { k: "Capacity planning", v: "Data-driven forecasts", icon: "gauge", color: "teal" },
      { k: "Automated insight", v: "No manual reporting", icon: "sparkle", color: "purple" },
    ],
    services: ["radio", "sim"],
  },
  {
    id: "cloudconnect", name: "Cloud Connect", category: "Cloud", icon: "cloud", color: "teal",
    short: "Secure and reliable cloud connectivity.",
    desc: "Cloud Connect provides dedicated, private connectivity from your sites directly into major cloud platforms, bypassing the public internet.",
    badges: [["Cloud", "teal"], ["Connectivity", "blue"]] as [string, string][],
    outcomes: [
      { k: "Lower latency", v: "Direct cloud on-ramp", icon: "gauge", color: "teal" },
      { k: "Predictable performance", v: "SLA-backed", icon: "shield", color: "red" },
      { k: "Simplify architecture", v: "One connection, many clouds", icon: "layers", color: "purple" },
      { k: "Reduce egress cost", v: "Optimised routing", icon: "tag", color: "orange" },
    ],
    services: ["core", "sim"],
  },
];

const SERVICES: Record<string, {
  id: string; name: string; icon: string; color: string; status: string; domain: string;
  badges: [string, string][]; desc: string; overview: string;
  table: Record<string, string>;
}> = {
  radio: {
    id: "radio", name: "5G Radio Access Service", icon: "wifi", color: "red", status: "Active", domain: "Network Services",
    badges: [["Network", "blue"], ["5G", "red"], ["Connectivity", "teal"]],
    desc: "Provides 5G radio access connectivity between devices and the 5G Core network.",
    overview: "Enables wireless access for devices using 5G technology with high performance, reliability and low latency.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Network Services", "Lifecycle Status": "Active", "Availability": "99.99%", "Support": "24/7", "Delivery Model": "Managed Service" },
  },
  core: {
    id: "core", name: "5G Core Network Service", icon: "server", color: "blue", status: "Active", domain: "Network Services",
    badges: [["Network", "blue"], ["Core", "navy"], ["Routing", "purple"]],
    desc: "5G core network for routing, mobility and session management.",
    overview: "Handles session management, mobility and routing between radio access and external networks — the backbone of the mobile network.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Network Services", "Lifecycle Status": "Active", "Availability": "99.995%", "Support": "24/7", "Delivery Model": "Managed Service" },
  },
  sim: {
    id: "sim", name: "SIM & Identity Service", icon: "simcard", color: "teal", status: "Active", domain: "Security Services",
    badges: [["Security", "red"], ["Identity", "navy"]],
    desc: "SIM provisioning and identity management for devices and users.",
    overview: "Manages secure identity, authentication and SIM lifecycle for every device connecting to the network.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Security Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
  },
};

const DEPENDENCIES = [
  { name: "SIM & Identity Service", icon: "simcard", color: "teal" },
  { name: "Edge Compute Service", icon: "server", color: "blue" },
  { name: "Security Service", icon: "shield", color: "red" },
  { name: "Monitoring Service", icon: "monitor", color: "purple" },
];

const RECS = [
  {
    name: "Private 5G Network", match: 96,
    desc: "Dedicated and secure 5G network for enterprises with high performance and reliability.",
    badges: [["5G", "red"], ["Enterprise", "navy"], ["High Impact", "orange"]] as [string, string][],
    outcomes: [{ k: "Increase productivity", v: "Up to 30%" }, { k: "Reduce downtime", v: "Up to 25%" }, { k: "Improve safety", v: "Real-time monitoring" }, { k: "Enable innovation", v: "Industry 4.0" }],
  },
  {
    name: "5G Network Expansion", match: 88,
    desc: "Enhance existing 5G coverage and capacity in targeted enterprise areas.",
    badges: [["5G", "red"], ["Coverage", "blue"]] as [string, string][],
    outcomes: [{ k: "Wider coverage", v: "+3 priority sites" }, { k: "Faster rollout", v: "8–10 weeks" }, { k: "Lower cost", v: "Reuses existing core" }, { k: "Quick win", v: "Phased delivery" }],
  },
  {
    name: "Distributed Antenna System (DAS)", match: 76,
    desc: "Indoor and dense-area coverage improvement for enterprise buildings and campuses.",
    badges: [["4G", "teal"], ["5G", "red"], ["Indoor", "purple"]] as [string, string][],
    outcomes: [{ k: "Indoor coverage", v: "Dense-area optimised" }, { k: "Multi-operator", v: "Shared infrastructure" }, { k: "Lower disruption", v: "Non-invasive install" }, { k: "Scalable", v: "Add nodes as needed" }],
  },
];

const PHASES = [
  { id: "discover", label: "Discover", deliverables: ["Opportunity Brief", "Value Hypothesis"] },
  { id: "design", label: "Design", deliverables: ["Solution Design", "Architecture Proposal"] },
  { id: "scope", label: "Scope", deliverables: ["Scope Document", "Effort & Cost Estimate"] },
  { id: "plan", label: "Plan", deliverables: ["Delivery Approach Plan", "High-level Roadmap"] },
  { id: "commit", label: "Commit", deliverables: ["Commercial Proposal", "Statement of Work"] },
  { id: "handover", label: "Handover to Delivery", deliverables: ["Kick-off Scheduled", "Value Realisation Plan"] },
];

const QUESTIONS = [
  { key: "problem" as keyof Readiness, title: "Problem identified?", sub: "Do they have a clear business problem or need?", failPhase: "discover" },
  { key: "solution" as keyof Readiness, title: "Solution known?", sub: "Do they already have a specific solution or technology in mind?", failPhase: "design" },
  { key: "requirements" as keyof Readiness, title: "Requirements mature?", sub: "Are the requirements documented and detailed?", failPhase: "scope" },
  { key: "delivery" as keyof Readiness, title: "Delivery approach agreed?", sub: "Has the best approach to deliver value been chosen (PoC, MVP, Pilot, or Full Solution)?", failPhase: "plan" },
  { key: "budget" as keyof Readiness, title: "Budget & sponsor approved?", sub: "Is there allocated budget and executive sponsorship?", failPhase: "commit" },
];

// ─── RAIL CONFIG ───────────────────────────────────────────────────────────
const J1_STEPS: Screen[] = ["j1_catalogue", "j1_product", "j1_services", "j1_service", "j1_solution", "readiness", "final"];
const J1_LABELS = ["Catalogue", "Product", "Services", "Service", "Solution", "Readiness", "Route to Pega"];
const J2_STEPS: Screen[] = ["j2_start", "j2_chat", "j2_analysis", "j2_recs", "j2_compare", "j2_story", "j2_impact", "j2_review", "j2_generate", "readiness", "final"];
const J2_LABELS = ["Start", "Conversation", "Analysis", "Recommend", "Compare", "Story", "Impact", "Review", "Generate", "Readiness", "Route to Pega"];

function computePhase(r: Readiness) {
  for (const q of QUESTIONS) {
    if (r[q.key] === null || r[q.key] === undefined) return { phase: null, complete: false };
    if (r[q.key] === false) return { phase: q.failPhase, complete: true };
  }
  return { phase: "handover", complete: true };
}

// ─── STYLE HELPERS ─────────────────────────────────────────────────────────
const COLOR_BG: Record<string, string> = {
  red: "bg-[var(--red-tint)] text-[var(--red)]",
  navy: "bg-[var(--navy-tint)] text-[var(--navy)]",
  teal: "bg-[var(--teal-tint)] text-[var(--teal)]",
  orange: "bg-[var(--orange-tint)] text-[#B15A16]",
  blue: "bg-[var(--blue-tint)] text-[var(--blue)]",
  purple: "bg-[var(--purple-tint)] text-[var(--purple)]",
  green: "bg-[var(--green-tint)] text-[var(--green)]",
  ink: "bg-[var(--line-soft)] text-[var(--ink-2)]",
};

function IconBadge({ name, color, size = "md" }: { name: string; color: string; size?: "sm" | "md" | "lg" }) {
  const sz = size === "sm" ? "w-9 h-9" : size === "lg" ? "w-14 h-14" : "w-11 h-11";
  const r = size === "sm" ? "rounded-lg" : size === "lg" ? "rounded-2xl" : "rounded-xl";
  return (
    <div className={`${sz} ${r} flex items-center justify-center flex-shrink-0 ${COLOR_BG[color] || COLOR_BG.navy}`}>
      <Icon name={name} />
    </div>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  const cls: Record<string, string> = {
    red: "bg-[var(--red-tint)] text-[var(--red-dark)]",
    navy: "bg-[var(--navy-tint)] text-[var(--navy)]",
    teal: "bg-[var(--teal-tint)] text-[var(--teal)]",
    orange: "bg-[var(--orange-tint)] text-[#B15A16]",
    blue: "bg-[var(--blue-tint)] text-[var(--blue)]",
    purple: "bg-[var(--purple-tint)] text-[var(--purple)]",
    green: "bg-[var(--green-tint)] text-[var(--green)]",
  };
  return (
    <span className={`inline-flex items-center gap-1 text-[0.68rem] font-bold px-2 py-0.5 rounded-full tracking-wide ${cls[color] || cls.navy}`}>
      {label}
    </span>
  );
}

function Btn({
  children, variant = "primary", onClick, disabled, className = "", block = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "navy" | "ghost";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  block?: boolean;
}) {
  const base = "inline-flex items-center gap-1.5 text-sm font-semibold rounded-xl px-4 py-2.5 border transition-all duration-150 cursor-pointer select-none";
  const variants = {
    primary: "bg-[var(--red)] text-white border-transparent hover:bg-[var(--red-dark)] active:scale-[0.98]",
    secondary: "bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--faint)] active:scale-[0.98]",
    navy: "bg-[var(--navy)] text-white border-transparent hover:bg-[#24305f] active:scale-[0.98]",
    ghost: "bg-transparent text-[var(--muted-color)] border-transparent hover:text-[var(--ink)] p-1",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${block ? "w-full justify-center" : ""} ${disabled ? "opacity-40 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

function KVTable({ data }: { data: Record<string, string> }) {
  return (
    <div className="border border-[var(--line)] rounded-xl overflow-hidden">
      {Object.entries(data).map(([k, v], i) => (
        <div key={i} className={`grid text-sm ${i < Object.keys(data).length - 1 ? "border-b border-[var(--line-soft)]" : ""}`} style={{ gridTemplateColumns: "180px 1fr" }}>
          <div className="px-3.5 py-2.5 text-[var(--muted-color)] font-semibold bg-[var(--surface-alt)] text-[0.83rem]">{k}</div>
          <div className="px-3.5 py-2.5 text-[var(--ink-2)] text-[0.83rem]">{v}</div>
        </div>
      ))}
    </div>
  );
}

function SideList({ items, active }: { items: string[]; active: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      {items.map((item) => (
        <div key={item} className={`px-3 py-2 rounded-lg text-[0.84rem] cursor-default transition-colors ${item === active ? "bg-[var(--red-tint)] text-[var(--red-dark)] font-bold" : "text-[var(--ink-2)] hover:bg-[var(--surface-sunk)]"}`}>
          {item}
        </div>
      ))}
    </div>
  );
}

function TabsRow({ items, active }: { items: string[]; active: string }) {
  return (
    <div className="flex gap-0 border-b border-[var(--line)] mb-5 overflow-x-auto">
      {items.map((t) => (
        <div key={t} className={`px-0 mr-5 pb-2.5 text-[0.85rem] font-semibold border-b-2 flex-shrink-0 whitespace-nowrap transition-colors cursor-default ${t === active ? "text-[var(--red)] border-[var(--red)]" : "text-[var(--muted-color)] border-transparent"}`}>
          {t}
        </div>
      ))}
    </div>
  );
}

function PageTransition({ children, k }: { children: React.ReactNode; k: string }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── TOP BAR ───────────────────────────────────────────────────────────────
function Topbar({ state, onRestart }: { state: AppState; onRestart: () => void }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[var(--line)] flex items-center justify-between gap-4 px-7 py-3.5">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-[9px] bg-[var(--red)] flex items-center justify-center text-white font-bold text-base" style={{ fontFamily: "var(--font-display)" }}>
          D
        </div>
        <span className="font-bold text-[1.05rem]" style={{ fontFamily: "var(--font-display)" }}>
          Demand Intelligence Platform
        </span>
        <span className="flex items-center gap-1.5 text-[0.67rem] font-medium tracking-widest text-[var(--muted-color)] bg-[var(--surface-alt)] border border-[var(--line)] rounded-full px-2.5 py-1" style={{ fontFamily: "var(--font-mono)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--navy)]" />
          Route to Pega
        </span>
      </div>
      <div className="flex items-center gap-3">
        {state.journey && (
          <div className="hidden sm:flex items-center gap-2 text-[0.82rem] text-[var(--ink-2)]">
            <div className="w-6 h-6 rounded-full bg-[var(--navy-tint)] text-[var(--navy)] flex items-center justify-center">
              <Users size={11} />
            </div>
            Customer / Requester
          </div>
        )}
        {state.screen !== "landing" && (
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 text-[0.78rem] text-[var(--muted-color)] border border-[var(--line)] rounded-lg px-3 py-1.5 hover:border-[var(--faint)] hover:text-[var(--ink)] transition-colors"
          >
            <RotateCcw size={12} />
            Start over
          </motion.button>
        )}
      </div>
    </header>
  );
}

// ─── JOURNEY RAIL ──────────────────────────────────────────────────────────
function JourneyRail({ state }: { state: AppState }) {
  if (state.screen === "landing") return null;
  const steps = state.journey === "known" ? J1_STEPS : J2_STEPS;
  const labels = state.journey === "known" ? J1_LABELS : J2_LABELS;
  const idx = steps.indexOf(state.screen);
  const compact = steps.length > 7;

  return (
    <div className="bg-white border-b border-[var(--line)] overflow-x-auto">
      <div className="flex items-center gap-0 max-w-[1180px] mx-auto px-7 py-3 w-max min-w-full">
        {compact && (
          <span className="text-[0.75rem] text-[var(--muted-color)] mr-4 flex-shrink-0" style={{ fontFamily: "var(--font-mono)" }}>
            {idx + 1}/{steps.length}
          </span>
        )}
        {steps.map((s, i) => {
          const done = i < idx;
          const active = i === idx;
          const isFinal = i === steps.length - 1;
          return (
            <div key={s} className="flex items-center gap-0">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <motion.div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[0.65rem] font-bold border-2 transition-all ${done ? "bg-[var(--red)] border-[var(--red)] text-white" : active ? "border-[var(--red)] text-[var(--red)] bg-white shadow-[0_0_0_4px_var(--red-tint)]" : "border-[var(--line)] text-[var(--faint)] bg-white"} ${isFinal && !done && !active ? "rounded-lg border-dashed border-[var(--navy)] text-[var(--navy)]" : ""}`}
                  animate={active ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  {done ? <Check size={10} /> : i + 1}
                </motion.div>
                {(!compact || active) && (
                  <span className={`text-[0.7rem] whitespace-nowrap font-semibold ${done ? "text-[var(--ink-2)]" : active ? "text-[var(--ink)]" : "text-[var(--faint)]"}`}>
                    {labels[i]}
                  </span>
                )}
              </div>
              {i < steps.length - 1 && (
                <div className={`h-px flex-1 mx-1.5 min-w-3 ${done ? "bg-[var(--red)]" : (i === steps.length - 2 ? "border-t border-dashed border-[var(--faint)] bg-transparent" : "bg-[var(--line)]")}`} style={{ width: 20 }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── LANDING ───────────────────────────────────────────────────────────────
function Landing({ onJourney }: { onJourney: (j: Journey) => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="pt-8 pb-10">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-2">Customer</div>
        <h1 className="text-[2.3rem] font-bold max-w-xl leading-[1.1] text-[var(--ink)]" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
          I need a solution for my business challenge.
        </h1>
        <p className="text-[var(--muted-color)] text-base mt-3 max-w-lg leading-relaxed">
          Tell us what you&apos;re trying to solve — browse the catalogue yourself, or let AI guide you to the right solution.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
        {[
          {
            journey: "known" as Journey, icon: "briefcase", color: "red",
            title: "I know the solution I need",
            desc: "Browse our product and service catalogue directly and build your own solution.",
            cta: "Browse products",
          },
          {
            journey: "guided" as Journey, icon: "bot", color: "navy",
            title: "I need help finding the right solution",
            desc: "Answer a few questions and AI will recommend the best-fit solutions for you.",
            cta: "Start AI discovery",
          },
        ].map(({ journey, icon, color, title, desc, cta }) => (
          <motion.div
            key={journey}
            whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(20,22,26,0.1)" }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onJourney(journey)}
            className="bg-white border-[1.5px] border-[var(--line)] rounded-2xl p-7 cursor-pointer overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[var(--red-tint)] opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
            <IconBadge name={icon} color={color} size="lg" />
            <h3 className="text-[1.15rem] font-bold mt-4 mb-1.5 text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>
              {title}
            </h3>
            <p className="text-[var(--muted-color)] text-[0.88rem] leading-relaxed">{desc}</p>
            <div className="mt-3.5 text-[0.82rem] font-bold text-[var(--red)] flex items-center gap-1">
              {cta} <ChevronRight size={14} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white border border-[var(--line)] rounded-2xl p-5 flex gap-5">
        <IconBadge name="route" color="navy" size="md" />
        <div>
          <h4 className="text-[0.95rem] font-bold text-[var(--ink)] mb-1" style={{ fontFamily: "var(--font-display)" }}>
            This experience routes confirmed demands to Pega
          </h4>
          <p className="text-[var(--muted-color)] text-[0.84rem] leading-relaxed max-w-2xl">
            Discovery, catalogue browsing and AI qualification all happen here. Once a demand is confirmed and its delivery readiness is assessed, it is packaged and handed off to Pega, which owns case management and phase delivery from that point forward.
          </p>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {["Discovery & Catalogue", "AI Readiness Check", "Pega Case Management"].map((n, i) => (
              <div key={n} className="flex items-center gap-2">
                {i > 0 && <ArrowRight size={13} className="text-[var(--faint)]" />}
                <span className={`text-[0.72rem] font-bold px-2.5 py-1.5 rounded-lg border ${i === 2 ? "border-dashed border-[var(--navy)] text-[var(--navy)] bg-[var(--navy-tint)]" : "border-[var(--line)] bg-[var(--surface-alt)] text-[var(--ink-2)]"}`}>
                  {n}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── JOURNEY 1 ─────────────────────────────────────────────────────────────
function J1Catalogue({ onProduct }: { onProduct: (id: string) => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 1 · Product Catalogue</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Browse products</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">Explore solutions by category, or search for what you need.</p>
      </div>
      <div className="grid gap-5" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={CATEGORIES} active="Network" />
        <div>
          <div className="flex gap-2.5 mb-4">
            <div className="flex-1 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-[var(--faint)] bg-white text-[0.85rem]">
              <Search size={15} /> Search products…
            </div>
            <button className="flex items-center gap-1.5 border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-[0.83rem] text-[var(--ink-2)] bg-white hover:border-[var(--faint)] transition-colors">
              <Filter size={14} /> Filters
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PRODUCTS.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(20,22,26,0.08)" }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onProduct(p.id)}
                className="bg-white border border-[var(--line)] rounded-xl p-5 cursor-pointer group"
              >
                <IconBadge name={p.icon} color={p.color} />
                <h3 className="text-[1rem] font-bold mt-3 mb-1.5 text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{p.name}</h3>
                <p className="text-[0.8rem] text-[var(--muted-color)] mb-2.5">{p.short}</p>
                <div className="flex gap-1.5 flex-wrap mb-2.5">
                  {p.badges.map(([label, color]) => <Badge key={label} label={label} color={color} />)}
                </div>
                <div className="text-[0.8rem] font-bold text-[var(--red)] flex items-center gap-1 group-hover:gap-2 transition-all">
                  View details <ChevronRight size={13} />
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-[0.78rem] text-[var(--muted-color)] mt-3">Showing 1–{PRODUCTS.length} of {PRODUCTS.length} products</p>
        </div>
      </div>
    </div>
  );
}

function J1Product({ p, onBack, onNext }: { p: typeof PRODUCTS[0]; onBack: () => void; onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[0.84rem] text-[var(--muted-color)] hover:text-[var(--ink)] mb-4 transition-colors">
        <ArrowRight size={14} className="rotate-180" /> Back to catalogue
      </button>
      <div className="grid gap-6" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={["Overview", "Business Outcomes", "Features", "Use Cases", "Success Stories", "KPIs Improved", "Included Services", "Dependencies", "Commercial", "Delivery Info", "Related Assets"]} active="Overview" />
        <div>
          <div className="flex gap-4 items-start mb-4">
            <IconBadge name={p.icon} color={p.color} size="lg" />
            <div className="flex-1">
              <h2 className="text-[1.35rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{p.name}</h2>
              <div className="flex gap-1.5 mt-2 flex-wrap">{p.badges.map(([label, color]) => <Badge key={label} label={label} color={color} />)}</div>
            </div>
            <Badge label="Available" color="green" />
          </div>
          <p className="text-[var(--muted-color)] text-[0.9rem] leading-relaxed max-w-2xl mb-5">{p.desc}</p>
          <div className="text-[0.97rem] font-bold text-[var(--ink)] mb-3.5" style={{ fontFamily: "var(--font-display)" }}>Business Outcomes</div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {p.outcomes.map((o) => (
              <div key={o.k} className="flex gap-3 items-start">
                <IconBadge name={o.icon} color={o.color} size="sm" />
                <div>
                  <div className="text-[0.85rem] font-bold text-[var(--ink)]">{o.k}</div>
                  <div className="text-[0.78rem] text-[var(--muted-color)]">{o.v}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2.5 pt-4 border-t border-[var(--line)]">
            <Btn variant="secondary"><Layers size={15} /> Compare</Btn>
            <Btn variant="secondary"><Sparkles size={15} /> Ask AI</Btn>
            <Btn onClick={onNext}>View Services <ArrowRight size={15} /></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function J1Services({ p, onService, onBack }: { p: typeof PRODUCTS[0]; onService: (id: string) => void; onBack: () => void }) {
  const svcs = p.services.map((id) => SERVICES[id]);
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 2 · Service Catalogue</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Services behind {p.name}</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">Every product is delivered as a composition of catalogue services. Pick one to see its full profile.</p>
      </div>
      <div className="grid gap-5" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={SERVICE_DOMAINS} active="Network Services" />
        <div>
          <div className="flex gap-2.5 mb-4">
            <div className="flex-1 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-[var(--faint)] bg-white text-[0.85rem]">
              <Search size={15} /> Search services…
            </div>
          </div>
          {svcs.map((s) => (
            <motion.div
              key={s.id}
              whileHover={{ y: -2, boxShadow: "0 6px 20px rgba(20,22,26,0.07)" }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onService(s.id)}
              className="flex items-center gap-4 bg-white border border-[var(--line)] rounded-xl p-4 mb-2.5 cursor-pointer group"
            >
              <IconBadge name={s.icon} color={s.color} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-[0.97rem] font-bold text-[var(--ink)]">{s.name}</h3>
                  <Badge label={s.status} color="green" />
                </div>
                <p className="text-[0.8rem] text-[var(--muted-color)] mt-0.5">{s.desc}</p>
              </div>
              <div className="text-[0.8rem] font-bold text-[var(--red)] flex items-center gap-1 flex-shrink-0 group-hover:gap-2 transition-all">
                View details <ChevronRight size={13} />
              </div>
            </motion.div>
          ))}
          <p className="text-[0.78rem] text-[var(--muted-color)] mt-2">Showing 1–{svcs.length} of {svcs.length} services</p>
        </div>
      </div>
    </div>
  );
}

function J1Service({ s, onBack, onNext }: { s: typeof SERVICES[string]; onBack: () => void; onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[0.84rem] text-[var(--muted-color)] hover:text-[var(--ink)] mb-4 transition-colors">
        <ArrowRight size={14} className="rotate-180" /> Back to services
      </button>
      <div className="grid gap-6" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={["Overview", "Technical Details", "Features", "Service Levels", "Dependencies", "APIs & Interfaces", "Coverage", "Security", "Pricing", "Related Services", "Related Assets"]} active="Overview" />
        <div>
          <div className="flex gap-4 items-start mb-4">
            <IconBadge name={s.icon} color={s.color} size="lg" />
            <div className="flex-1">
              <h2 className="text-[1.35rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{s.name}</h2>
              <div className="flex gap-1.5 mt-2 flex-wrap">{s.badges.map(([label, color]) => <Badge key={label} label={label} color={color} />)}</div>
            </div>
            <Badge label={s.status} color="green" />
          </div>
          <p className="text-[var(--muted-color)] text-[0.9rem] leading-relaxed max-w-2xl mb-5">{s.overview}</p>
          <div className="text-[0.97rem] font-bold text-[var(--ink)] mb-3" style={{ fontFamily: "var(--font-display)" }}>Service Profile</div>
          <KVTable data={s.table} />
          <div className="flex gap-2.5 pt-5 mt-5 border-t border-[var(--line)]">
            <Btn variant="secondary"><Link size={15} /> View APIs</Btn>
            <Btn variant="secondary"><Sparkles size={15} /> Ask AI</Btn>
            <Btn onClick={onNext}>Add to Solution <ArrowRight size={15} /></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function J1Solution({ p, s, onNext }: { p: typeof PRODUCTS[0]; s: typeof SERVICES[string]; onNext: () => void }) {
  const chain = [
    { label: "Customer Devices", icon: "laptop" },
    { label: s.name, icon: s.icon },
    ...(s.id === "radio" ? [{ label: "5G Core Network Service", icon: "server" }] : []),
    { label: "Internet / Private Network", icon: "globe" },
  ];
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 3 · Solution / Architecture View</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{p.name} — Solution View</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">End-to-end solution composed of products and services.</p>
      </div>
      <div className="bg-white border border-[var(--line)] rounded-xl p-8">
        <div className="flex items-center gap-4 flex-wrap justify-center mb-8">
          {chain.map((n, i) => (
            <div key={n.label} className="flex items-center gap-4">
              {i > 0 && <ArrowRight size={16} className="text-[var(--faint)]" />}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center w-36"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] text-[var(--ink-2)] flex items-center justify-center mx-auto mb-2">
                  <Icon name={n.icon} />
                </div>
                <div className="text-[0.77rem] font-bold text-[var(--ink)]">{n.label}</div>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="border-t border-dashed border-[var(--line)] pt-5">
          <p className="text-[0.8rem] font-bold text-[var(--ink-2)] mb-3">Composed with:</p>
          <div className="grid grid-cols-4 gap-2.5">
            {DEPENDENCIES.map((d) => (
              <div key={d.name} className="flex items-center gap-2.5 bg-[var(--surface-alt)] border border-[var(--line)] rounded-xl p-3">
                <IconBadge name={d.icon} color={d.color} size="sm" />
                <span className="text-[0.78rem] font-semibold text-[var(--ink-2)]">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6 pt-5 border-t border-[var(--line)]">
        <span className="text-[0.8rem] text-[var(--muted-color)]">Solution composed of 1 product · {p.services.length} services</span>
        <Btn onClick={onNext}>Continue to Readiness Check <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

// ─── JOURNEY 2 ─────────────────────────────────────────────────────────────
function J2Start({ onNext }: { onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto flex items-center justify-center py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-[var(--line)] rounded-2xl p-10 max-w-md text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-[var(--red-tint)] text-[var(--red)] flex items-center justify-center mx-auto mb-5">
          <Bot size={28} />
        </div>
        <h2 className="text-[1.3rem] font-bold text-[var(--ink)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
          Let&apos;s understand your business need
        </h2>
        <p className="text-[var(--muted-color)] text-[0.88rem] leading-relaxed mb-6">
          I&apos;ll ask you a few questions to understand your challenge and goals, then recommend the best solutions.
        </p>
        <Btn onClick={onNext} block>Start Conversation <ArrowRight size={15} /></Btn>
        <p className="text-[0.78rem] text-[var(--muted-color)] mt-3 flex items-center justify-center gap-1.5">
          <Shield size={12} /> Your information is secure and confidential
        </p>
      </motion.div>
    </div>
  );
}

const CHAT_MESSAGES = [
  { role: "ai", text: "What business challenge are you trying to solve?" },
  { role: "user", text: "We need better network coverage for enterprise customers in Spain." },
  { role: "ai", text: "Got it. Which areas or cities are most affected?" },
  { role: "user", text: "Madrid, Barcelona and Valencia." },
  { role: "ai", text: "Is this related to 4G, 5G, or both?" },
];

const SUMMARY_ITEMS = [
  { icon: "target", k: "Business Goal", v: "Improve coverage", c: "red" },
  { icon: "globe", k: "Market", v: "Spain", c: "blue" },
  { icon: "wifi", k: "Technology", v: "4G, 5G", c: "teal" },
  { icon: "users", k: "Customer Segment", v: "Enterprise", c: "navy" },
  { icon: "gauge", k: "Priority", v: "High", c: "orange" },
  { icon: "bulb", k: "Business Driver", v: "Revenue Growth", c: "purple" },
  { icon: "sparkle", k: "Strategic Objective", v: "Improve Customer Experience", c: "red" },
];

function J2Chat({ onNext }: { onNext: () => void }) {
  const [visible, setVisible] = useState(1);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible((v) => {
        if (v >= CHAT_MESSAGES.length) { clearInterval(t); return v; }
        return v + 1;
      });
    }, 700);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [visible]);

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 2 · AI Conversation</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Guided questions</h2>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="text-[0.8rem] text-[var(--muted-color)]">AI Understanding</span>
            <div className="flex-1 h-1.5 bg-[var(--line-soft)] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[var(--red)] rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "78%" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            <span className="text-[0.85rem] font-semibold text-[var(--red)]" style={{ fontFamily: "var(--font-mono)" }}>78%</span>
          </div>
          <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
            <AnimatePresence>
              {CHAT_MESSAGES.slice(0, visible).map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${m.role === "ai" ? "bg-[var(--red-tint)] text-[var(--red)]" : "bg-[var(--navy-tint)] text-[var(--navy)]"}`}>
                    {m.role === "ai" ? <Bot size={13} /> : <Users size={13} />}
                  </div>
                  <div className={`max-w-[72%] px-3.5 py-2 rounded-xl text-[0.87rem] leading-relaxed ${m.role === "ai" ? "bg-[var(--surface-alt)] rounded-tl-sm text-[var(--ink)]" : "bg-[var(--red)] text-white rounded-tr-sm"}`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {visible >= CHAT_MESSAGES.length && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 ml-9 flex-wrap">
                {["4G", "5G", "Both", "Not sure"].map((t) => (
                  <span key={t} className={`border rounded-full px-3 py-1 text-[0.8rem] font-semibold cursor-default ${t === "Both" ? "bg-[var(--red)] border-[var(--red)] text-white" : "border-[var(--line)] bg-white text-[var(--ink-2)]"}`}>
                    {t}
                  </span>
                ))}
              </motion.div>
            )}
            <div ref={endRef} />
          </div>
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-4">
          <h4 className="text-[0.85rem] font-bold text-[var(--ink-2)] mb-3">Live Summary (Auto-generated)</h4>
          {SUMMARY_ITEMS.map(({ icon, k, v, c }) => (
            <div key={k} className="flex items-center gap-2 py-2 border-b border-[var(--line-soft)] last:border-0 text-[0.82rem]">
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${COLOR_BG[c]}`}>
                <Icon name={icon} className="!w-3 !h-3" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-[var(--ink)] leading-none mb-0.5">{k}</div>
                <div className="text-[var(--muted-color)] text-[0.77rem]">{v}</div>
              </div>
              <Check size={13} className="text-[var(--green)] flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end mt-5 pt-4 border-t border-[var(--line)]">
        <Btn onClick={onNext}>Continue to Requirement Analysis <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = () => {
      start += 3;
      if (start >= value) { setDisplay(value); return; }
      setDisplay(start);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value]);
  return <>{display}</>;
}

function J2Analysis({ onNext }: { onNext: () => void }) {
  const scores = [
    { label: "Requirement Understanding", value: 92 },
    { label: "Information Completeness", value: 88 },
  ];
  const insights = [
    ["Business Challenge", "Coverage gaps in key enterprise areas"],
    ["Desired Outcome", "Reliable 4G/5G coverage for enterprise users"],
    ["Impact Area", "Madrid, Barcelona, Valencia"],
    ["Key KPI", "Improve network availability"],
    ["Urgency", "High"],
    ["Estimated Impact", "High"],
  ];

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 3 · AI Requirement Analysis</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Here&apos;s what the AI understood</h2>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {scores.map(({ label, value }) => (
          <div key={label} className="bg-white border border-[var(--line)] rounded-xl p-4">
            <div className="text-[0.78rem] text-[var(--muted-color)] mb-1.5">{label}</div>
            <div className="text-[1.8rem] font-bold text-[var(--red)]" style={{ fontFamily: "var(--font-display)" }}>
              <AnimatedNumber value={value} />%
            </div>
          </div>
        ))}
        <div className="bg-white border border-[var(--line)] rounded-xl p-4">
          <div className="text-[0.78rem] text-[var(--muted-color)] mb-1.5">Confidence Score</div>
          <div className="text-[1.4rem] font-bold text-[var(--green)]" style={{ fontFamily: "var(--font-display)" }}>High</div>
        </div>
      </div>
      <div className="text-[0.97rem] font-bold text-[var(--ink)] mb-3" style={{ fontFamily: "var(--font-display)" }}>AI Extracted Insights</div>
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        {insights.map(([k, v]) => (
          <div key={k} className="bg-white border border-[var(--line)] rounded-xl p-3.5">
            <div className="text-[0.74rem] text-[var(--muted-color)] font-semibold mb-1">{k}</div>
            <div className="text-[0.87rem] font-semibold text-[var(--ink)]">{v}</div>
          </div>
        ))}
      </div>
      <div className="flex justify-end pt-4 border-t border-[var(--line)]">
        <Btn onClick={onNext}>View Recommended Solutions <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function J2Recs({ onRec }: { onRec: (idx: number) => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 4 · AI Solution Recommendations</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Top matches for your requirements</h2>
      </div>
      <div className="space-y-3">
        {RECS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4, boxShadow: "0 4px 16px rgba(20,22,26,0.08)" }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onRec(i)}
            className="flex items-center gap-4 bg-white border border-[var(--line)] rounded-xl p-4 cursor-pointer group hover:border-[var(--red)] transition-all"
          >
            <IconBadge name="wifi" color={i === 0 ? "red" : i === 1 ? "blue" : "purple"} />
            <div className="flex-1">
              <div className="font-bold text-[0.95rem] text-[var(--ink)]">{r.name}</div>
              <div className="text-[var(--muted-color)] text-[0.82rem] mt-0.5 mb-1.5">{r.desc}</div>
              <div className="flex gap-1.5 flex-wrap">
                {r.badges.map(([label, color]) => <Badge key={label} label={label} color={color} />)}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-[1.2rem] font-bold text-[var(--red)]" style={{ fontFamily: "var(--font-display)" }}>{r.match}%</div>
              <div className="text-[0.68rem] text-[var(--muted-color)]">Match</div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-[0.8rem] text-[var(--muted-color)] mt-3 flex items-center gap-1 cursor-default hover:text-[var(--ink)] transition-colors">
        View all solutions <ChevronRight size={13} />
      </p>
    </div>
  );
}

function J2Compare({ r, onNext }: { r: typeof RECS[0]; onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 5 · Solution Details & Comparison</div>
        <div className="flex items-center gap-3">
          <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{r.name}</h2>
          <Badge label={`${r.match}% Match`} color="red" />
        </div>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">{r.desc}</p>
      </div>
      <TabsRow items={["Overview", "Business Benefits", "Use Cases", "Architecture", "Success Stories", "Pricing"]} active="Overview" />
      <div className="grid grid-cols-4 gap-3 mb-5">
        {r.outcomes.map((o) => (
          <div key={o.k} className="bg-white border border-[var(--line)] rounded-xl p-4 text-center">
            <div className="text-[1rem] font-bold text-[var(--red)]" style={{ fontFamily: "var(--font-display)" }}>{o.v}</div>
            <div className="text-[0.72rem] text-[var(--muted-color)] mt-0.5">{o.k}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2.5 pt-4 border-t border-[var(--line)]">
        <Btn variant="secondary"><Sparkles size={15} /> Ask AI</Btn>
        <Btn variant="secondary"><Layers size={15} /> Compare</Btn>
        <Btn onClick={onNext}>Select This Solution <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function J2Story({ onNext }: { onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 6 · Similar Success Stories</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>See how others solved similar challenges</h2>
      </div>
      <div className="bg-white border border-[var(--line)] rounded-2xl overflow-hidden grid" style={{ gridTemplateColumns: "200px 1fr" }}>
        <div className="bg-gradient-to-br from-[var(--navy-tint)] to-[var(--teal-tint)] flex items-center justify-center min-h-[160px)]">
          <Factory size={48} className="text-[var(--navy)]" />
        </div>
        <div className="p-5 pr-6">
          <h3 className="text-[1.05rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Manufacturing Company — Germany</h3>
          <p className="text-[0.82rem] text-[var(--muted-color)] mt-1.5 mb-4">Private 5G network for smart factory and connected operations.</p>
          <div className="grid grid-cols-4 gap-2.5">
            {[["30%", "Productivity Increase"], ["25%", "Downtime Reduction"], ["18%", "Cost Savings"], ["12mo", "Implementation Time"]].map(([num, lbl]) => (
              <div key={lbl} className="bg-[var(--surface-alt)] border border-[var(--line)] rounded-xl p-3 text-center">
                <div className="text-[1.2rem] font-bold text-[var(--red)]" style={{ fontFamily: "var(--font-display)" }}>{num}</div>
                <div className="text-[0.7rem] text-[var(--muted-color)] mt-0.5">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="text-[0.8rem] text-[var(--muted-color)] mt-3 flex items-center gap-1 cursor-default">
        View all success stories <ChevronRight size={13} />
      </p>
      <div className="flex justify-end mt-4 pt-4 border-t border-[var(--line)]">
        <Btn onClick={onNext}>Continue <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function RingGauge({ pct, label }: { pct: number; label: string }) {
  const r = 36, c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} fill="none" stroke="var(--line-soft)" strokeWidth="8" />
        <motion.circle
          cx="48" cy="48" r={r} fill="none" stroke="var(--red)" strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * pct) / 100 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ transformOrigin: "48px 48px", transform: "rotate(-90deg)" }}
        />
        <text x="48" y="54" textAnchor="middle" className="font-bold" fill="var(--ink)" fontSize="16" fontFamily="var(--font-display)">{pct}%</text>
      </svg>
      <p className="text-[0.78rem] text-[var(--muted-color)] text-center">{label}</p>
    </div>
  );
}

function J2Impact({ onNext }: { onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 7 · Impact & Effort Estimation</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>What this means for delivery</h2>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <div className="text-[0.9rem] font-bold text-[var(--ink)] mb-3">Impacted Areas</div>
          <div className="space-y-2">
            {["RAN", "Core Network", "Transmission", "IT Systems", "Security", "Operations"].map((a) => (
              <div key={a} className="flex items-center gap-2 text-[0.87rem] text-[var(--ink)]">
                <div className="w-5 h-5 rounded-md bg-[var(--green-tint)] text-[var(--green)] flex items-center justify-center flex-shrink-0">
                  <Check size={11} />
                </div>
                {a}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <div className="text-[0.9rem] font-bold text-[var(--ink)] mb-3">Effort Estimate</div>
          <KVTable data={{ Complexity: "High", "T-Shirt Size": "L", Duration: "6–9 months", Effort: "320–450 hrs" }} />
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5 flex flex-col items-center justify-center">
          <div className="text-[0.9rem] font-bold text-[var(--ink)] mb-4">Confidence</div>
          <RingGauge pct={85} label="Based on similar projects & AI analysis" />
        </div>
      </div>
      <div className="flex justify-end pt-4 border-t border-[var(--line)]">
        <Btn onClick={onNext}>Continue <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function J2Review({ rec, onNext }: { rec: typeof RECS[0] | null; onNext: () => void }) {
  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 8 · Review & Confirm Your Demand</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Almost there</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <div className="text-[0.9rem] font-bold text-[var(--ink)] mb-3">Summary</div>
          <KVTable data={{
            "Business Goal": "Improve coverage for enterprise customers",
            "Solution": rec ? rec.name : "Private 5G Network",
            "Market": "Spain (Madrid, Barcelona, Valencia)",
            "Priority": "High",
            "Estimated Timeline": "6–9 months",
          }} />
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <div className="text-[0.9rem] font-bold text-[var(--ink)] mb-3">AI Generated Demand Preview</div>
          <div className="space-y-2">
            {["Executive Summary", "Business Benefits", "Technical Requirements", "Impact Assessment", "Cost Estimate", "Risk Assessment"].map((a) => (
              <div key={a} className="flex items-center gap-2 text-[0.87rem] text-[var(--ink)]">
                <div className="w-5 h-5 rounded-md bg-[var(--green-tint)] text-[var(--green)] flex items-center justify-center flex-shrink-0">
                  <Check size={11} />
                </div>
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end pt-4 border-t border-[var(--line)]">
        <Btn onClick={onNext}>Generate Full Demand <ArrowRight size={15} /></Btn>
      </div>
    </div>
  );
}

function J2Generate({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);
  const steps = ["Extracting information", "Mapping to catalogue", "Analysing impact", "Preparing recommendations"];

  useEffect(() => {
    if (step >= steps.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 600);
    return () => clearTimeout(t);
  }, [step, steps.length]);

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[var(--line)] rounded-xl p-10 text-center">
          <RingGauge pct={90} label="" />
          <h3 className="text-[1.1rem] font-bold text-[var(--ink)] mt-2 mb-1" style={{ fontFamily: "var(--font-display)" }}>AI is generating your demand form…</h3>
          <p className="text-[var(--muted-color)] text-[0.85rem]">This usually takes a few seconds.</p>
          <div className="text-left max-w-[240px] mx-auto mt-5 space-y-2">
            {steps.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: i < step ? 1 : 0.3 }}
                className="flex items-center gap-2 text-[0.85rem] text-[var(--ink)]"
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${i < step ? "bg-[var(--green-tint)] text-[var(--green)]" : "bg-[var(--line-soft)] text-[var(--faint)]"}`}>
                  <Check size={11} />
                </div>
                {s}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-6">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-2">Next Step</h4>
          <p className="text-[var(--muted-color)] text-[0.85rem] mb-3">Review the AI-generated demand form before it is routed to Pega.</p>
          <p className="text-[var(--muted-color)] text-[0.85rem] mb-3">You&apos;ll be able to:</p>
          <div className="space-y-2 mb-6">
            {["Review all details", "Edit any information", "Add attachments", "Confirm & submit"].map((a) => (
              <div key={a} className="flex items-center gap-2 text-[0.87rem] text-[var(--ink)]">
                <div className="w-5 h-5 rounded-md bg-[var(--green-tint)] text-[var(--green)] flex items-center justify-center flex-shrink-0">
                  <Check size={11} />
                </div>
                {a}
              </div>
            ))}
          </div>
          <Btn onClick={onNext} block>Continue to Readiness Check <ArrowRight size={15} /></Btn>
        </div>
      </div>
    </div>
  );
}

// ─── READINESS ─────────────────────────────────────────────────────────────
function Readiness({
  readiness, deliveryOpt, onAnswer, onDeliveryOpt, onNext,
}: {
  readiness: AppState["readiness"];
  deliveryOpt: string | null;
  onAnswer: (key: keyof AppState["readiness"], val: boolean) => void;
  onDeliveryOpt: (opt: string) => void;
  onNext: () => void;
}) {
  const { phase, complete } = computePhase(readiness);
  const phaseObj = phase ? PHASES.find((p) => p.id === phase) : null;
  const phaseIdx = phase ? PHASES.findIndex((p) => p.id === phase) : -1;

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-6">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Delivery Readiness Check</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>A few quick questions decide where this enters delivery</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1 max-w-xl">
          Based on the Presales Engagement & Delivery Model — your answers determine the recommended entry phase.
        </p>
      </div>

      <div className="space-y-3">
        {QUESTIONS.map((q, i) => (
          <motion.div
            key={q.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white border border-[var(--line)] rounded-xl p-5 flex gap-4"
          >
            <div className="w-7 h-7 rounded-full bg-[var(--red-tint)] text-[var(--red-dark)] flex items-center justify-center font-bold text-[0.8rem] flex-shrink-0 mt-0.5">
              {i + 1}
            </div>
            <div className="flex-1">
              <div className="font-bold text-[0.92rem] text-[var(--ink)]">{q.title}</div>
              <div className="text-[var(--muted-color)] text-[0.8rem] mt-0.5 mb-3">{q.sub}</div>
              <div className="flex gap-2">
                {[true, false].map((val) => (
                  <motion.button
                    key={String(val)}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onAnswer(q.key, val)}
                    className={`border-[1.5px] rounded-lg px-4 py-1.5 text-[0.82rem] font-bold transition-all ${readiness[q.key] === val
                      ? val
                        ? "bg-[var(--green-tint)] border-[var(--green)] text-[var(--green)]"
                        : "bg-[var(--red-tint)] border-[var(--red)] text-[var(--red-dark)]"
                      : "border-[var(--line)] bg-white text-[var(--muted-color)] hover:border-[var(--faint)]"
                      }`}
                  >
                    {val ? "Yes" : "No"}
                  </motion.button>
                ))}
              </div>
              {q.key === "delivery" && readiness.delivery === true && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex gap-2 mt-3 flex-wrap"
                >
                  {["PoC", "MVP", "Pilot", "Full Solution"].map((o) => (
                    <button
                      key={o}
                      onClick={() => onDeliveryOpt(o)}
                      className={`border-[1.5px] rounded-lg px-3.5 py-1.5 text-[0.8rem] font-semibold transition-all ${deliveryOpt === o ? "border-[var(--red)] bg-[var(--red-tint)] text-[var(--red-dark)]" : "border-[var(--line)] bg-white text-[var(--ink-2)] hover:border-[var(--faint)]"}`}
                    >
                      {o}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {complete && phaseObj && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 bg-[var(--red-tint)] border-[1.5px] border-[var(--red)] rounded-2xl p-5"
          >
            <div className="text-[0.74rem] font-bold text-[var(--red-dark)] uppercase tracking-[0.06em]">Recommended entry point</div>
            <h3 className="text-[1.3rem] font-bold text-[var(--ink)] mt-1 mb-1.5" style={{ fontFamily: "var(--font-display)" }}>{phaseObj.label}</h3>
            <p className="text-[0.85rem] text-[var(--red-dark)]">
              {phase === "handover"
                ? "Every gate is clear — this demand is ready to hand over straight into delivery."
                : `The first unmet gate is "${QUESTIONS.find((q) => q.failPhase === phase)?.title}" — so delivery should start at ${phaseObj.label}.`}
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {PHASES.map((p, i) => (
                <span
                  key={p.id}
                  className={`text-[0.72rem] font-bold px-2.5 py-1 rounded-full border ${i < phaseIdx ? "border-[var(--green)] text-[var(--green)] bg-white" : i === phaseIdx ? "bg-[var(--red)] border-[var(--red)] text-white" : "border-[var(--line)] bg-white text-[var(--faint)]"}`}
                >
                  {p.label}
                </span>
              ))}
            </div>
            <div className="mt-3 space-y-1">
              {phaseObj.deliverables.map((d) => (
                <div key={d} className="text-[0.83rem] text-[var(--ink-2)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--red-dark)] flex-shrink-0" />{d}
                </div>
              ))}
            </div>
          </motion.div>
        )}
        {!complete && (
          <div className="mt-4 bg-white border border-[var(--line)] rounded-xl p-4 text-center text-[0.8rem] text-[var(--muted-color)]">
            Answer all {QUESTIONS.length} questions to see your recommended entry point.
          </div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center mt-6 pt-5 border-t border-[var(--line)]">
        <span />
        <Btn onClick={onNext} disabled={!complete}>
          Route to Pega <ArrowRight size={15} />
        </Btn>
      </div>
    </div>
  );
}

// ─── FINAL ─────────────────────────────────────────────────────────────────
function Final({ readiness }: { readiness: AppState["readiness"] }) {
  const { phase } = computePhase(readiness);
  const phaseObj = PHASES.find((p) => p.id === phase) || PHASES[0];
  const phaseIdx = PHASES.findIndex((p) => p.id === phaseObj.id);
  const caseRef = useRef(`PEGA-DEM-${20000 + Math.floor(Math.random() * 900)}`).current;

  return (
    <div className="max-w-[760px] mx-auto text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-[74px] h-[74px] rounded-2xl bg-[var(--navy-tint)] text-[var(--navy)] flex items-center justify-center mx-auto mb-5"
      >
        <Route size={32} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="text-[1.5rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>
          Your demand is on its way to Pega
        </h2>
        <p className="text-[var(--muted-color)] text-[0.9rem] mt-1.5">
          Readiness check complete — recommended entry point is <strong className="text-[var(--ink)]">{phaseObj.label}</strong>.
        </p>
        <div className="inline-block bg-[var(--surface-alt)] border border-[var(--line)] rounded-lg px-4 py-2 mt-3 mb-5 text-[0.85rem] text-[var(--muted-color)]" style={{ fontFamily: "var(--font-mono)" }}>
          Case reference: {caseRef}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="flex items-center justify-center gap-3 mb-6 flex-wrap"
      >
        <div className="border border-[var(--line)] rounded-xl p-4 bg-white text-left min-w-[190px]">
          <div className="font-bold text-[0.88rem] text-[var(--ink)]">This Platform</div>
          <div className="text-[0.76rem] text-[var(--muted-color)] mt-0.5">Discovery, Catalogue & AI Qualification</div>
        </div>
        <ArrowRight size={22} className="text-[var(--faint)]" />
        <div className="border border-dashed border-[var(--navy)] rounded-xl p-4 bg-[var(--navy-tint)] text-left min-w-[190px]">
          <div className="font-bold text-[0.88rem] text-[var(--navy)]">Pega Case Management</div>
          <div className="text-[0.76rem] text-[var(--muted-color)] mt-0.5">{phaseObj.label} onward — owned in Pega</div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        className="bg-white border border-[var(--line)] rounded-xl p-5 text-left mb-5"
      >
        <h4 className="text-[0.88rem] font-bold text-[var(--ink)] mb-3">What happens next in Pega</h4>
        <div className="space-y-2">
          {[
            `Case created at the ${phaseObj.label} phase`,
            `${phaseObj.deliverables.join(" and ")} tracked as deliverables`,
            "Delivery lead notified to pick up the case",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[0.87rem] text-[var(--ink)]">
              <div className="w-5 h-5 rounded-md bg-[var(--green-tint)] text-[var(--green)] flex items-center justify-center flex-shrink-0">
                <Check size={11} />
              </div>
              {item}
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
        className="flex gap-2.5 justify-center flex-wrap"
      >
        <Btn variant="navy"><ExternalLink size={14} /> Open in Pega</Btn>
        <Btn variant="secondary"><Download size={14} /> Download demand summary</Btn>
      </motion.div>
    </div>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  const goto = useCallback((screen: Screen) => {
    setState((s) => ({ ...s, screen }));
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const onRestart = useCallback(() => {
    setState(INITIAL_STATE);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const onJourney = useCallback((j: Journey) => {
    setState((s) => ({ ...s, journey: j }));
    goto(j === "known" ? "j1_catalogue" : "j2_start");
  }, [goto]);

  const onAnswer = useCallback((key: keyof AppState["readiness"], val: boolean) => {
    setState((s) => ({ ...s, readiness: { ...s.readiness, [key]: val } }));
  }, []);

  const onDeliveryOpt = useCallback((opt: string) => {
    setState((s) => ({ ...s, deliveryOpt: opt }));
  }, []);

  const product = PRODUCTS.find((p) => p.id === state.productId) || PRODUCTS[0];
  const service = SERVICES[state.serviceId || "radio"];
  const rec = state.recIdx !== null ? RECS[state.recIdx] : RECS[0];

  const screenNode = (() => {
    switch (state.screen) {
      case "landing": return <Landing onJourney={onJourney} />;
      case "j1_catalogue": return <J1Catalogue onProduct={(id) => { setState((s) => ({ ...s, productId: id })); goto("j1_product"); }} />;
      case "j1_product": return <J1Product p={product} onBack={() => goto("j1_catalogue")} onNext={() => goto("j1_services")} />;
      case "j1_services": return <J1Services p={product} onService={(id) => { setState((s) => ({ ...s, serviceId: id })); goto("j1_service"); }} onBack={() => goto("j1_product")} />;
      case "j1_service": return <J1Service s={service} onBack={() => goto("j1_services")} onNext={() => goto("j1_solution")} />;
      case "j1_solution": return <J1Solution p={product} s={service} onNext={() => goto("readiness")} />;
      case "j2_start": return <J2Start onNext={() => goto("j2_chat")} />;
      case "j2_chat": return <J2Chat onNext={() => goto("j2_analysis")} />;
      case "j2_analysis": return <J2Analysis onNext={() => goto("j2_recs")} />;
      case "j2_recs": return <J2Recs onRec={(i) => { setState((s) => ({ ...s, recIdx: i })); goto("j2_compare"); }} />;
      case "j2_compare": return <J2Compare r={rec} onNext={() => goto("j2_story")} />;
      case "j2_story": return <J2Story onNext={() => goto("j2_impact")} />;
      case "j2_impact": return <J2Impact onNext={() => goto("j2_review")} />;
      case "j2_review": return <J2Review rec={state.recIdx !== null ? RECS[state.recIdx] : null} onNext={() => goto("j2_generate")} />;
      case "j2_generate": return <J2Generate onNext={() => goto("readiness")} />;
      case "readiness": return <Readiness readiness={state.readiness} deliveryOpt={state.deliveryOpt} onAnswer={onAnswer} onDeliveryOpt={onDeliveryOpt} onNext={() => goto("final")} />;
      case "final": return <Final readiness={state.readiness} />;
      default: return <Landing onJourney={onJourney} />;
    }
  })();

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "var(--font-body)", backgroundColor: "var(--surface-alt)", color: "var(--ink)", WebkitFontSmoothing: "antialiased" }}>
      {/* MARKER-MAKE-KIT-INVOKED */}
      <Topbar state={state} onRestart={onRestart} />
      <JourneyRail state={state} />
      <main className="flex-1 px-7 py-8 pb-16">
        <AnimatePresence mode="wait">
          <PageTransition k={state.screen}>
            {screenNode}
          </PageTransition>
        </AnimatePresence>
      </main>
    </div>
  );
}
