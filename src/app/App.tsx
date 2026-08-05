import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import {
  Wifi, Cloud, Cpu, Shield, Layers, Server, Users, Bot, Rocket, Target,
  Tag, Clock, Briefcase, Link, ArrowRight, ChevronRight, Check,
  Lightbulb, Route, MessageCircle, Building, Headphones, Sparkles,
  Factory, Gauge, Smartphone, Monitor, Globe, Laptop, Download, FileText,
  ExternalLink, Search, Filter, CheckCircle, RotateCcw, Zap,
  LayoutDashboard, TrendingUp, Activity, Euro, Boxes, Plug, MapPin, Lock, X,
} from "lucide-react";

// ─── MARKER ────────────────────────────────────────────────────────────────
// {/* MARKER-MAKE-KIT-INVOKED */}

// ─── TYPES ─────────────────────────────────────────────────────────────────
type Screen =
  | "landing" | "dashboard"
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
  selectedServices: string[];
}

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
  dashboard: LayoutDashboard, trend: TrendingUp, activity: Activity,
  euro: Euro, boxes: Boxes, plug: Plug, pin: MapPin, lock: Lock,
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
    features: [
      "Dedicated radio and core infrastructure isolated from public network",
      "Network slicing for prioritised, mission-critical traffic",
      "On-premises or hybrid edge deployment options",
      "Enterprise-grade SLAs with 24/7 monitoring",
      "Seamless integration with existing IT and OT systems",
    ],
    useCases: [
      { title: "Smart Manufacturing", desc: "Connect robotics, AGVs and sensors on the factory floor with ultra-low latency." },
      { title: "Port & Logistics Automation", desc: "Coordinate autonomous vehicles and cranes across large outdoor sites." },
      { title: "Campus & Venue Connectivity", desc: "Deliver reliable high-density coverage for large enterprise campuses and stadiums." },
    ],
    successStory: {
      company: "Manufacturing Company — Germany",
      blurb: "Private 5G network for smart factory and connected operations.",
      stats: [["30%", "Productivity Increase"], ["25%", "Downtime Reduction"], ["18%", "Cost Savings"], ["12mo", "Implementation Time"]],
    },
    kpis: [
      { k: "Network Availability", v: "+3.2 pts" },
      { k: "Mean Time to Repair", v: "-40%" },
      { k: "OEE (Overall Equipment Effectiveness)", v: "+11%" },
      { k: "Safety Incidents", v: "-22%" },
    ],
    commercial: { "Pricing Model": "Subscription + one-off setup", "Typical Contract Length": "36 months", "Minimum Commitment": "12 months", "Billing Cycle": "Monthly" },
    deliveryInfo: { "Typical Lead Time": "10–14 weeks", "Delivery Team": "Enterprise 5G Solutions", "Implementation Model": "Managed Rollout", "Onboarding Support": "Dedicated Project Manager" },
    relatedAssets: ["Private 5G Solution Brief (PDF)", "Reference Architecture Diagram", "ROI Calculator", "Industry 4.0 Case Study Deck"],
    dependencies: ["SIM & Identity Service", "Edge Compute Service", "Managed Firewall Service", "Monitoring & Observability Service"],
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
    features: [
      "Application-aware, policy-based routing across sites",
      "Centralised orchestration and one-pane-of-glass visibility",
      "Zero-touch provisioning for rapid site rollout",
      "Built-in encryption and integrated security stack",
      "Active-active links across broadband, MPLS and LTE/5G",
    ],
    useCases: [
      { title: "Retail Chain Connectivity", desc: "Roll out consistent, centrally managed connectivity across hundreds of stores." },
      { title: "Multi-Cloud Access", desc: "Prioritise business-critical SaaS and cloud traffic automatically." },
      { title: "Branch Office Modernisation", desc: "Replace costly MPLS circuits with secure, agile broadband-based WAN." },
    ],
    successStory: {
      company: "National Retail Chain — Spain",
      blurb: "SD-WAN rollout across 220 stores for consistent, centrally managed connectivity.",
      stats: [["20%", "Network Cost Savings"], ["3 days", "Avg Site Go-Live"], ["99.9%", "Uptime Achieved"], ["220", "Sites Migrated"]],
    },
    kpis: [
      { k: "WAN Cost per Site", v: "-20%" },
      { k: "Site Rollout Time", v: "-65%" },
      { k: "Application Performance", v: "+18%" },
      { k: "Network Incidents", v: "-30%" },
    ],
    commercial: { "Pricing Model": "Subscription per site", "Typical Contract Length": "24 months", "Minimum Commitment": "12 months", "Billing Cycle": "Monthly" },
    deliveryInfo: { "Typical Lead Time": "4–6 weeks", "Delivery Team": "Network Transformation", "Implementation Model": "Phased Site Rollout", "Onboarding Support": "Migration Playbook & PM" },
    relatedAssets: ["SD-WAN Solution Brief (PDF)", "Site Migration Playbook", "TCO Comparison Sheet", "Security Add-on Datasheet"],
    dependencies: ["Cloud Connect Service", "Managed Firewall Service", "Network Management Service"],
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
    features: [
      "Machine-learning models trained on live network telemetry",
      "Anomaly detection with automated root-cause suggestions",
      "Capacity forecasting and trend-based planning",
      "Customisable dashboards and executive reporting",
      "Open APIs for integration with existing OSS/BSS",
    ],
    useCases: [
      { title: "Proactive Fault Prevention", desc: "Detect degradation patterns before they cause a customer-visible outage." },
      { title: "Capacity Planning", desc: "Forecast congestion hotspots and plan upgrades ahead of demand." },
      { title: "Executive Reporting", desc: "Give leadership a real-time view of network health and SLA performance." },
    ],
    successStory: {
      company: "Regional Telco Operator — Italy",
      blurb: "AI-powered analytics deployed across the core and RAN to cut incident response time.",
      stats: [["40%", "Faster MTTR"], ["27%", "Fewer Escalations"], ["15%", "Capacity Cost Avoided"], ["6wk", "Time to Value"]],
    },
    kpis: [
      { k: "Mean Time to Detect", v: "-45%" },
      { k: "Mean Time to Repair", v: "-40%" },
      { k: "Forecast Accuracy", v: "92%" },
      { k: "Manual Reporting Effort", v: "-70%" },
    ],
    commercial: { "Pricing Model": "Subscription per network domain", "Typical Contract Length": "12 months", "Minimum Commitment": "6 months", "Billing Cycle": "Monthly" },
    deliveryInfo: { "Typical Lead Time": "6–8 weeks", "Delivery Team": "AI & Automation", "Implementation Model": "Data Onboarding + Model Tuning", "Onboarding Support": "Data Science Enablement" },
    relatedAssets: ["Analytics Solution Brief (PDF)", "Model Accuracy Whitepaper", "Integration Guide (OSS/BSS)", "Executive Dashboard Sample"],
    dependencies: ["Monitoring & Observability Service", "Edge Compute Service", "Network Management Service"],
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
    features: [
      "Dedicated private links into major hyperscale clouds",
      "Bypasses the public internet for predictable performance",
      "Multi-cloud on-ramp from a single connection",
      "Redundant paths with SLA-backed availability",
      "Usage-based egress optimisation",
    ],
    useCases: [
      { title: "Hybrid Cloud Migration", desc: "Extend on-prem workloads securely into public cloud environments." },
      { title: "Multi-Cloud Strategy", desc: "Connect once and reach AWS, Azure and Google Cloud from the same circuit." },
      { title: "Low-Latency Application Delivery", desc: "Support latency-sensitive workloads with a direct cloud on-ramp." },
    ],
    successStory: {
      company: "Financial Services Group — Netherlands",
      blurb: "Private cloud connectivity supporting a multi-cloud trading platform migration.",
      stats: [["35%", "Latency Reduction"], ["99.99%", "Link Availability"], ["3", "Clouds Connected"], ["8wk", "Migration Time"]],
    },
    kpis: [
      { k: "Application Latency", v: "-35%" },
      { k: "Cloud Egress Cost", v: "-18%" },
      { k: "Link Availability", v: "99.99%" },
      { k: "Time to Provision", v: "-50%" },
    ],
    commercial: { "Pricing Model": "Subscription per circuit", "Typical Contract Length": "24 months", "Minimum Commitment": "12 months", "Billing Cycle": "Monthly" },
    deliveryInfo: { "Typical Lead Time": "5–7 weeks", "Delivery Team": "Cloud Connectivity", "Implementation Model": "Circuit Provisioning + Cutover", "Onboarding Support": "Cloud Architect Support" },
    relatedAssets: ["Cloud Connect Solution Brief (PDF)", "Multi-Cloud Reference Architecture", "Egress Cost Calculator", "Migration Runbook"],
    dependencies: ["Edge Compute Service", "Managed Firewall Service", "Cloud Hosting Service"],
  },
];

const SERVICES: Record<string, {
  id: string; name: string; icon: string; color: string; status: string; domain: string;
  badges: [string, string][]; desc: string; overview: string;
  table: Record<string, string>;
  technicalDetails: Record<string, string>;
  features: string[];
  serviceLevels: Record<string, string>;
  dependencies: string[];
  apis: { name: string; desc: string }[];
  coverage: string[];
  security: string[];
  pricing: { model: string; monthlyCost: number; unit: string };
  relatedServices: string[];
  relatedAssets: string[];
  resourceUnits: number;
  resources: { role: string; band: string; cost: number }[];
  deliveryWeeks: { min: number; max: number };
}> = {
  radio: {
    id: "radio", name: "5G Radio Access Service", icon: "wifi", color: "red", status: "Active", domain: "Network Services",
    badges: [["Network", "blue"], ["5G", "red"], ["Connectivity", "teal"]],
    desc: "Provides 5G radio access connectivity between devices and the 5G Core network.",
    overview: "Enables wireless access for devices using 5G technology with high performance, reliability and low latency.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Network Services", "Lifecycle Status": "Active", "Availability": "99.99%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Distributed RAN (O-RAN compliant)", "Deployment Model": "On-site or shared infrastructure", "Frequency Bands": "n78, n1, n3 (configurable)", "Integration Method": "Standard 3GPP interfaces" },
    features: ["Massive MIMO for high-density capacity", "Dynamic spectrum sharing with existing 4G", "Network slicing support for prioritised traffic", "Remote radio management and diagnostics"],
    serviceLevels: { "Availability SLA": "99.99%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["5G Core Network Service", "SIM & Identity Service", "Edge Compute Service"],
    apis: [{ name: "GET /radio/cells/{id}/status", desc: "Retrieve live status and KPIs for a radio cell." }, { name: "POST /radio/cells/{id}/config", desc: "Apply configuration changes to a radio cell." }],
    coverage: ["Indoor and outdoor enterprise sites", "Dense urban and campus environments", "Configurable per-site coverage radius"],
    security: ["End-to-end encryption over the air interface", "Mutual SIM-based device authentication", "Isolated enterprise slice from public traffic"],
    pricing: { model: "Subscription", monthlyCost: 4200, unit: "per site" },
    relatedServices: ["5G Core Network Service", "SIM & Identity Service"],
    relatedAssets: ["Radio Planning Guide", "Site Survey Checklist"],
    resourceUnits: 18,
    resources: [
      { role: "RF Engineer", band: "Band 4", cost: 18000 },
      { role: "Solution Architect", band: "Band 6", cost: 32000 },
      { role: "Field Engineer", band: "Band 3", cost: 12000 },
    ],
    deliveryWeeks: { min: 8, max: 12 },
  },
  core: {
    id: "core", name: "5G Core Network Service", icon: "server", color: "blue", status: "Active", domain: "Network Services",
    badges: [["Network", "blue"], ["Core", "navy"], ["Routing", "purple"]],
    desc: "5G core network for routing, mobility and session management.",
    overview: "Handles session management, mobility and routing between radio access and external networks — the backbone of the mobile network.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Network Services", "Lifecycle Status": "Active", "Availability": "99.995%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Cloud-native 5G Core (SBA)", "Deployment Model": "Centralised or distributed edge", "Redundancy": "Active-active, multi-site", "Integration Method": "REST/HTTP2 service-based interfaces" },
    features: ["Network slicing and QoS management", "Session and mobility management", "Policy control and charging integration", "Multi-access edge compute support"],
    serviceLevels: { "Availability SLA": "99.995%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 2 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["5G Radio Access Service", "Edge Compute Service", "Monitoring & Observability Service"],
    apis: [{ name: "GET /core/sessions", desc: "List active sessions and mobility state." }, { name: "POST /core/slices", desc: "Create or update a network slice definition." }],
    coverage: ["National core footprint", "Regional edge breakout points", "Private core instances on request"],
    security: ["Signalling encryption between network functions", "Role-based access control for operations", "Continuous vulnerability scanning"],
    pricing: { model: "Subscription", monthlyCost: 5800, unit: "per deployment" },
    relatedServices: ["5G Radio Access Service", "Edge Compute Service"],
    relatedAssets: ["Core Architecture Overview", "Slicing Configuration Guide"],
    resourceUnits: 26,
    resources: [
      { role: "Network Architect", band: "Band 6", cost: 38000 },
      { role: "Core Network Engineer", band: "Band 5", cost: 26000 },
      { role: "DevOps Engineer", band: "Band 4", cost: 20000 },
    ],
    deliveryWeeks: { min: 10, max: 16 },
  },
  cloudHosting: {
    id: "cloudHosting", name: "Cloud Hosting Service", icon: "cloud", color: "teal", status: "Active", domain: "Cloud Services",
    badges: [["Cloud", "teal"], ["Hosting", "navy"]],
    desc: "Managed hosting for enterprise workloads on a secure, scalable cloud platform.",
    overview: "Provides compute, storage and networking to run enterprise applications with elastic scaling and managed operations.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Cloud Services", "Lifecycle Status": "Active", "Availability": "99.95%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Multi-tenant with dedicated tenancy option", "Deployment Model": "Public, private or hybrid cloud", "Data Residency": "EU regions available", "Integration Method": "REST API / Terraform provider" },
    features: ["Elastic auto-scaling compute", "Managed backups and patching", "Container and VM workload support", "Role-based tenant isolation"],
    serviceLevels: { "Availability SLA": "99.95%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Cloud Backup & DR Service", "Managed Firewall Service", "Monitoring & Observability Service"],
    apis: [{ name: "POST /compute/instances", desc: "Provision a new compute instance." }, { name: "GET /compute/instances/{id}/metrics", desc: "Retrieve utilisation metrics." }],
    coverage: ["EU-West and EU-Central regions", "Optional in-country data residency", "Hybrid connectivity to on-prem"],
    security: ["Encryption at rest and in transit", "Tenant network isolation", "ISO 27001-aligned operations"],
    pricing: { model: "Usage-based + reserved capacity", monthlyCost: 3100, unit: "per workload cluster" },
    relatedServices: ["Cloud Backup & DR Service", "Virtual Machine Hosting Service"],
    relatedAssets: ["Cloud Hosting Datasheet", "Migration Readiness Checklist"],
    resourceUnits: 22,
    resources: [
      { role: "Cloud Engineer", band: "Band 4", cost: 19000 },
      { role: "Solution Architect", band: "Band 6", cost: 30000 },
    ],
    deliveryWeeks: { min: 4, max: 6 },
  },
  cloudBackup: {
    id: "cloudBackup", name: "Cloud Backup & DR Service", icon: "download", color: "teal", status: "Active", domain: "Cloud Services",
    badges: [["Cloud", "teal"], ["Resilience", "navy"]],
    desc: "Automated backup and disaster recovery for cloud and on-premises workloads.",
    overview: "Protects business-critical data and applications with scheduled backups and rapid recovery options.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Cloud Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Cross-region replicated storage", "Deployment Model": "Cloud-native or hybrid", "Recovery Objective": "RPO 15 min / RTO 1 hr", "Integration Method": "Agent-based and agentless backup" },
    features: ["Automated backup scheduling", "Cross-region replication", "One-click failover orchestration", "Immutable backup storage for ransomware protection"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Cloud Hosting Service", "Monitoring & Observability Service"],
    apis: [{ name: "POST /backup/jobs", desc: "Schedule or trigger a backup job." }, { name: "POST /dr/failover", desc: "Initiate a disaster recovery failover." }],
    coverage: ["Multi-region replication across EU", "Hybrid on-prem to cloud backup"],
    security: ["Immutable, encrypted backup storage", "Access-controlled recovery workflows", "Audit trail on all recovery actions"],
    pricing: { model: "Subscription per TB protected", monthlyCost: 1400, unit: "per 10 TB" },
    relatedServices: ["Cloud Hosting Service"],
    relatedAssets: ["DR Runbook Template", "Backup Policy Guide"],
    resourceUnits: 10,
    resources: [
      { role: "Cloud Engineer", band: "Band 4", cost: 14000 },
      { role: "DR Specialist", band: "Band 5", cost: 22000 },
    ],
    deliveryWeeks: { min: 3, max: 5 },
  },
  sim: {
    id: "sim", name: "SIM & Identity Service", icon: "simcard", color: "teal", status: "Active", domain: "Security Services",
    badges: [["Security", "red"], ["Identity", "navy"]],
    desc: "SIM provisioning and identity management for devices and users.",
    overview: "Manages secure identity, authentication and SIM lifecycle for every device connecting to the network.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Security Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Centralised HSS/UDM-backed identity store", "Deployment Model": "Managed, multi-tenant", "Provisioning": "Bulk and API-driven", "Integration Method": "REST API + SCIM" },
    features: ["Automated SIM lifecycle management", "Multi-factor device authentication", "Bulk provisioning and de-provisioning", "Real-time identity revocation"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Managed Firewall Service"],
    apis: [{ name: "POST /identity/sims", desc: "Provision a new SIM/identity profile." }, { name: "DELETE /identity/sims/{id}", desc: "Revoke a device identity." }],
    coverage: ["All connected sites and devices", "Roaming identity federation available"],
    security: ["Mutual authentication for every device", "Encrypted credential storage", "Continuous anomaly monitoring on identities"],
    pricing: { model: "Subscription per identity", monthlyCost: 900, unit: "per 100 identities" },
    relatedServices: ["Managed Firewall Service", "5G Radio Access Service"],
    relatedAssets: ["Identity Provisioning Guide", "SIM Lifecycle Policy"],
    resourceUnits: 6,
    resources: [
      { role: "Identity & Access Engineer", band: "Band 4", cost: 16000 },
      { role: "Security Analyst", band: "Band 4", cost: 15000 },
    ],
    deliveryWeeks: { min: 3, max: 4 },
  },
  firewall: {
    id: "firewall", name: "Managed Firewall Service", icon: "shield", color: "red", status: "Active", domain: "Security Services",
    badges: [["Security", "red"], ["Managed", "navy"]],
    desc: "Perimeter and internal traffic protection with continuously updated threat intelligence.",
    overview: "Provides managed next-generation firewall capabilities including intrusion prevention and traffic inspection.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Security Services", "Lifecycle Status": "Active", "Availability": "99.95%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Next-generation firewall (NGFW)", "Deployment Model": "Physical, virtual or cloud-hosted", "Threat Intelligence": "Continuously updated feeds", "Integration Method": "Syslog / REST API" },
    features: ["Deep packet inspection and IPS", "Application-aware policy enforcement", "Automated threat intelligence updates", "Centralised policy management across sites"],
    serviceLevels: { "Availability SLA": "99.95%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["SIM & Identity Service", "Monitoring & Observability Service"],
    apis: [{ name: "GET /firewall/policies", desc: "List active firewall policies." }, { name: "POST /firewall/rules", desc: "Create or update a firewall rule." }],
    coverage: ["Perimeter, branch and cloud edge deployment", "Zero-trust segmentation across sites"],
    security: ["Intrusion prevention and detection", "Automated patching and CVE response", "24/7 security operations centre monitoring"],
    pricing: { model: "Subscription per gateway", monthlyCost: 2200, unit: "per gateway" },
    relatedServices: ["SIM & Identity Service", "Network Management Service"],
    relatedAssets: ["Firewall Policy Baseline", "Security Onboarding Checklist"],
    resourceUnits: 14,
    resources: [
      { role: "Security Engineer", band: "Band 5", cost: 24000 },
      { role: "Security Analyst", band: "Band 4", cost: 15000 },
    ],
    deliveryWeeks: { min: 3, max: 5 },
  },
  sdwanSvc: {
    id: "sdwanSvc", name: "SD-WAN Connectivity Service", icon: "route", color: "purple", status: "Active", domain: "Connectivity Services",
    badges: [["Connectivity", "blue"], ["SD-WAN", "purple"]],
    desc: "Application-aware WAN connectivity across broadband, MPLS and cellular links.",
    overview: "Delivers centrally orchestrated, secure connectivity between sites with dynamic path selection.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Connectivity Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Software-defined overlay", "Deployment Model": "Zero-touch provisioned edge appliance", "Transport": "Broadband, MPLS, LTE/5G", "Integration Method": "Vendor SD-WAN controller API" },
    features: ["Dynamic path selection by application", "Zero-touch site provisioning", "Integrated encryption across all transports", "Centralised orchestration dashboard"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Cloud Connect Service", "Managed Firewall Service"],
    apis: [{ name: "GET /sdwan/sites/{id}/health", desc: "Retrieve link health for a site." }, { name: "POST /sdwan/policies", desc: "Apply an application routing policy." }],
    coverage: ["Nationwide broadband and LTE/5G footprint", "Global MPLS partner network"],
    security: ["IPsec encryption across all overlay tunnels", "Segmented traffic per business unit", "Integrated firewall enforcement"],
    pricing: { model: "Subscription per site", monthlyCost: 650, unit: "per site" },
    relatedServices: ["Cloud Connect Service", "Managed Firewall Service"],
    relatedAssets: ["SD-WAN Site Rollout Guide", "Application Policy Templates"],
    resourceUnits: 8,
    resources: [
      { role: "Network Engineer", band: "Band 4", cost: 18000 },
      { role: "Solution Architect", band: "Band 6", cost: 28000 },
    ],
    deliveryWeeks: { min: 4, max: 6 },
  },
  cloudConnectSvc: {
    id: "cloudConnectSvc", name: "Cloud Connect Service", icon: "globe", color: "blue", status: "Active", domain: "Connectivity Services",
    badges: [["Connectivity", "blue"], ["Cloud", "teal"]],
    desc: "Private, dedicated connectivity from enterprise sites directly into major cloud platforms.",
    overview: "Bypasses the public internet with dedicated circuits into hyperscale cloud on-ramps for predictable performance.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Connectivity Services", "Lifecycle Status": "Active", "Availability": "99.99%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Dedicated private circuits (Layer 2/3)", "Deployment Model": "Direct cloud on-ramp", "Cloud Providers": "AWS, Azure, Google Cloud", "Integration Method": "BGP peering / cloud provider APIs" },
    features: ["Dedicated, non-internet-routed circuits", "Multi-cloud on-ramp from one connection", "Redundant diverse-path options", "Usage-based egress cost optimisation"],
    serviceLevels: { "Availability SLA": "99.99%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 2 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Edge Compute Service", "Managed Firewall Service"],
    apis: [{ name: "GET /cloudconnect/circuits/{id}", desc: "Retrieve circuit status and throughput." }, { name: "POST /cloudconnect/peering", desc: "Configure BGP peering to a cloud provider." }],
    coverage: ["Direct on-ramps to major EU cloud regions", "Cross-border diverse routing available"],
    security: ["Private, non-internet-routed paths", "Encrypted peering options", "Traffic isolation per cloud provider"],
    pricing: { model: "Subscription per circuit", monthlyCost: 2600, unit: "per circuit" },
    relatedServices: ["SD-WAN Connectivity Service", "Cloud Hosting Service"],
    relatedAssets: ["Cloud On-Ramp Reference Architecture", "Egress Cost Calculator"],
    resourceUnits: 12,
    resources: [
      { role: "Network Architect", band: "Band 6", cost: 32000 },
      { role: "Cloud Engineer", band: "Band 4", cost: 18000 },
    ],
    deliveryWeeks: { min: 5, max: 7 },
  },
  edgeCompute: {
    id: "edgeCompute", name: "Edge Compute Service", icon: "server", color: "navy", status: "Active", domain: "Compute Services",
    badges: [["Compute", "navy"], ["Edge", "teal"]],
    desc: "Low-latency compute capacity deployed close to where data is generated.",
    overview: "Runs latency-sensitive applications and analytics workloads at the network edge, close to devices and sites.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Compute Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Distributed edge nodes", "Deployment Model": "On-site, near-site or regional edge", "Workload Types": "Containers, VMs, ML inference", "Integration Method": "Kubernetes API / REST" },
    features: ["Sub-10ms local processing latency", "Container and VM workload orchestration", "Local data processing for compliance", "Auto-scaling within edge site capacity"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["5G Core Network Service", "Cloud Hosting Service"],
    apis: [{ name: "POST /edge/workloads", desc: "Deploy a workload to an edge node." }, { name: "GET /edge/nodes/{id}/capacity", desc: "Retrieve remaining compute capacity." }],
    coverage: ["On-site edge nodes at customer premises", "Regional edge points of presence"],
    security: ["Isolated workload namespaces", "Encrypted node-to-core communication", "Local data residency controls"],
    pricing: { model: "Subscription per node", monthlyCost: 1900, unit: "per edge node" },
    relatedServices: ["5G Core Network Service", "Virtual Machine Hosting Service"],
    relatedAssets: ["Edge Deployment Guide", "Workload Sizing Calculator"],
    resourceUnits: 20,
    resources: [
      { role: "Solution Architect", band: "Band 6", cost: 30000 },
      { role: "Data Engineer", band: "Band 4", cost: 20000 },
      { role: "DevOps Engineer", band: "Band 4", cost: 18000 },
    ],
    deliveryWeeks: { min: 6, max: 9 },
  },
  vmHosting: {
    id: "vmHosting", name: "Virtual Machine Hosting Service", icon: "cpu", color: "purple", status: "Active", domain: "Compute Services",
    badges: [["Compute", "navy"], ["Virtualisation", "purple"]],
    desc: "On-demand virtual machines for enterprise workloads with flexible sizing.",
    overview: "Provides managed virtual machine infrastructure with flexible compute, memory and storage configurations.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Compute Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Hypervisor-based virtualisation", "Deployment Model": "Dedicated or shared host", "Sizing": "Configurable vCPU / RAM / storage", "Integration Method": "REST API / Terraform provider" },
    features: ["Flexible VM sizing and templates", "Snapshot and clone management", "Automated patch management", "Live migration for maintenance windows"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Cloud Hosting Service", "Cloud Backup & DR Service"],
    apis: [{ name: "POST /vm/instances", desc: "Provision a new virtual machine." }, { name: "POST /vm/instances/{id}/snapshot", desc: "Create a VM snapshot." }],
    coverage: ["Regional data centres across EU", "Dedicated host option per customer"],
    security: ["Hypervisor-level isolation", "Encrypted virtual disks", "Role-based access to VM management"],
    pricing: { model: "Usage-based", monthlyCost: 1100, unit: "per 10 vCPU" },
    relatedServices: ["Cloud Hosting Service", "Edge Compute Service"],
    relatedAssets: ["VM Sizing Guide", "Patch Management Policy"],
    resourceUnits: 12,
    resources: [
      { role: "Cloud Engineer", band: "Band 4", cost: 16000 },
      { role: "Systems Administrator", band: "Band 3", cost: 11000 },
    ],
    deliveryWeeks: { min: 3, max: 5 },
  },
  networkMgmt: {
    id: "networkMgmt", name: "Network Management Service", icon: "monitor", color: "navy", status: "Active", domain: "Management Services",
    badges: [["Management", "navy"], ["Operations", "teal"]],
    desc: "Centralised configuration, monitoring and lifecycle management for network infrastructure.",
    overview: "Provides a single control point to configure, manage and maintain network elements across the estate.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Management Services", "Lifecycle Status": "Active", "Availability": "99.9%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Centralised NMS platform", "Deployment Model": "Cloud-hosted control plane", "Configuration": "Template and policy-driven", "Integration Method": "NETCONF / REST API" },
    features: ["Centralised configuration management", "Automated compliance and drift detection", "Change management workflows", "Multi-vendor device support"],
    serviceLevels: { "Availability SLA": "99.9%", "Response Time": "< 30 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Monitoring & Observability Service", "Managed Firewall Service"],
    apis: [{ name: "GET /management/devices", desc: "List managed network devices and status." }, { name: "POST /management/config/push", desc: "Push configuration to one or more devices." }],
    coverage: ["Full managed network estate", "Multi-vendor device compatibility"],
    security: ["Role-based administrative access", "Full audit trail of configuration changes", "Encrypted management-plane traffic"],
    pricing: { model: "Subscription per managed device", monthlyCost: 400, unit: "per 10 devices" },
    relatedServices: ["Monitoring & Observability Service", "Managed Firewall Service"],
    relatedAssets: ["Configuration Standards Guide", "Change Management Process"],
    resourceUnits: 9,
    resources: [
      { role: "Network Engineer", band: "Band 4", cost: 17000 },
      { role: "Project Manager", band: "Band 5", cost: 24000 },
    ],
    deliveryWeeks: { min: 4, max: 6 },
  },
  monitoring: {
    id: "monitoring", name: "Monitoring & Observability Service", icon: "gauge", color: "orange", status: "Active", domain: "Management Services",
    badges: [["Management", "navy"], ["Observability", "orange"]],
    desc: "Real-time monitoring, alerting and analytics across network and cloud infrastructure.",
    overview: "Aggregates telemetry across the estate to give operations teams real-time visibility and proactive alerting.",
    table: { "Service Type": "Resource Facing Service (RFS)", "Service Domain": "Management Services", "Lifecycle Status": "Active", "Availability": "99.95%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Distributed telemetry collection + central analytics", "Deployment Model": "Cloud-hosted platform", "Data Retention": "13 months rolling", "Integration Method": "SNMP / Streaming Telemetry / REST" },
    features: ["Real-time dashboards and alerting", "Anomaly detection on key metrics", "Custom SLA and threshold tracking", "Integration with ticketing and ITSM tools"],
    serviceLevels: { "Availability SLA": "99.95%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 2 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Network Management Service"],
    apis: [{ name: "GET /monitoring/metrics", desc: "Query time-series metrics for a resource." }, { name: "POST /monitoring/alerts/rules", desc: "Create a new alerting rule." }],
    coverage: ["Full network, cloud and edge estate", "Custom dashboards per business unit"],
    security: ["Read-only telemetry access by default", "Encrypted data in transit and at rest", "Configurable data retention policies"],
    pricing: { model: "Subscription per monitored asset", monthlyCost: 300, unit: "per 10 assets" },
    relatedServices: ["Network Management Service"],
    relatedAssets: ["Alerting Runbook Template", "Dashboard Starter Pack"],
    resourceUnits: 7,
    resources: [
      { role: "Data Engineer", band: "Band 4", cost: 19000 },
      { role: "Solution Architect", band: "Band 6", cost: 26000 },
    ],
    deliveryWeeks: { min: 3, max: 5 },
  },
  support247: {
    id: "support247", name: "24/7 Technical Support Service", icon: "headset", color: "teal", status: "Active", domain: "Support Services",
    badges: [["Support", "teal"], ["24/7", "navy"]],
    desc: "Round-the-clock technical support with defined response and resolution SLAs.",
    overview: "Provides always-on access to technical specialists for incident management, troubleshooting and change requests.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Support Services", "Lifecycle Status": "Active", "Availability": "100%", "Support": "24/7", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Tiered support desk (L1–L3)", "Deployment Model": "Follow-the-sun global coverage", "Escalation Path": "Defined per severity level", "Integration Method": "ITSM ticketing integration" },
    features: ["24/7/365 multilingual support desk", "Defined response & resolution SLAs by severity", "Dedicated technical account manager option", "Proactive incident notifications"],
    serviceLevels: { "Availability SLA": "100%", "Response Time": "< 15 min (P1)", "Resolution Time": "< 4 hrs (P1)", "Support Hours": "24/7" },
    dependencies: ["Monitoring & Observability Service"],
    apis: [{ name: "POST /support/tickets", desc: "Raise a new support ticket." }, { name: "GET /support/tickets/{id}", desc: "Retrieve ticket status and history." }],
    coverage: ["Global follow-the-sun coverage", "Multilingual support desks"],
    security: ["Verified caller/requester authentication", "Access-controlled ticketing system", "Confidentiality-bound support staff"],
    pricing: { model: "Subscription", monthlyCost: 1200, unit: "per contract" },
    relatedServices: ["Field Services & Maintenance"],
    relatedAssets: ["Support SLA Handbook", "Escalation Matrix"],
    resourceUnits: 5,
    resources: [
      { role: "Service Delivery Manager", band: "Band 5", cost: 22000 },
      { role: "Support Engineer", band: "Band 3", cost: 12000 },
    ],
    deliveryWeeks: { min: 2, max: 3 },
  },
  fieldServices: {
    id: "fieldServices", name: "Field Services & Maintenance", icon: "building", color: "navy", status: "Active", domain: "Support Services",
    badges: [["Support", "teal"], ["On-site", "navy"]],
    desc: "On-site installation, maintenance and repair delivered by certified field engineers.",
    overview: "Provides certified field engineers for installation, preventive maintenance and on-site incident resolution.",
    table: { "Service Type": "Customer Facing Service (CFS)", "Service Domain": "Support Services", "Lifecycle Status": "Active", "Availability": "N/A", "Support": "Business hours + on-call", "Delivery Model": "Managed Service" },
    technicalDetails: { "Architecture": "Regional field engineer network", "Deployment Model": "Scheduled and on-call dispatch", "Coverage Model": "SLA-backed site visit windows", "Integration Method": "Dispatch & scheduling API" },
    features: ["Certified engineers for install & maintenance", "Scheduled preventive maintenance visits", "SLA-backed on-site response windows", "Spare parts logistics management"],
    serviceLevels: { "Availability SLA": "N/A", "Response Time": "< 4 hrs (P1, metro areas)", "Resolution Time": "< 8 hrs (P1)", "Support Hours": "Business hours + on-call" },
    dependencies: ["24/7 Technical Support Service"],
    apis: [{ name: "POST /field/visits", desc: "Schedule a field engineer site visit." }, { name: "GET /field/visits/{id}", desc: "Track visit status and ETA." }],
    coverage: ["Nationwide field engineer network", "Priority dispatch in metro areas"],
    security: ["Background-checked field engineers", "Site access audit logging", "Chain-of-custody for hardware swaps"],
    pricing: { model: "Subscription + call-out fee", monthlyCost: 800, unit: "per site" },
    relatedServices: ["24/7 Technical Support Service"],
    relatedAssets: ["Field Engineer SLA Sheet", "Spare Parts Catalogue"],
    resourceUnits: 4,
    resources: [
      { role: "Field Engineer", band: "Band 3", cost: 13000 },
      { role: "Delivery Manager", band: "Band 5", cost: 21000 },
    ],
    deliveryWeeks: { min: 2, max: 4 },
  },
};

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

const PRODUCT_TABS = ["Overview", "Business Outcomes", "Features", "Use Cases", "Success Stories", "KPIs Improved", "Included Services", "Dependencies", "Commercial", "Delivery Info", "Related Assets"];
const SERVICE_TABS = ["Overview", "Technical Details", "Features", "Service Levels", "Dependencies", "APIs & Interfaces", "Coverage", "Security", "Pricing", "Related Services", "Related Assets"];

// ─── DASHBOARD DATA ────────────────────────────────────────────────────────
const DEMAND_TREND = [
  { month: "Jan", known: 14, guided: 9 },
  { month: "Feb", known: 16, guided: 11 },
  { month: "Mar", known: 15, guided: 14 },
  { month: "Apr", known: 19, guided: 16 },
  { month: "May", known: 22, guided: 18 },
  { month: "Jun", known: 21, guided: 22 },
  { month: "Jul", known: 25, guided: 24 },
  { month: "Aug", known: 28, guided: 27 },
];

const PRODUCT_DEMAND = [
  { name: "Private 5G Network", count: 42, value: 512000 },
  { name: "SD-WAN Connect", count: 35, value: 287000 },
  { name: "Network Analytics", count: 27, value: 198000 },
  { name: "Cloud Connect", count: 19, value: 156000 },
];

const SERVICE_DEMAND = [
  { id: "radio", count: 38, value: 159600 },
  { id: "core", count: 34, value: 197200 },
  { id: "sim", count: 30, value: 27000 },
  { id: "firewall", count: 26, value: 57200 },
  { id: "cloudHosting", count: 24, value: 74400 },
  { id: "sdwanSvc", count: 22, value: 14300 },
  { id: "monitoring", count: 20, value: 6000 },
  { id: "networkMgmt", count: 18, value: 7200 },
  { id: "cloudConnectSvc", count: 16, value: 41600 },
  { id: "edgeCompute", count: 14, value: 26600 },
  { id: "support247", count: 12, value: 14400 },
  { id: "vmHosting", count: 10, value: 11000 },
  { id: "cloudBackup", count: 7, value: 9800 },
  { id: "fieldServices", count: 5, value: 4000 },
];

const CATEGORY_SPLIT = [
  { name: "Network", value: 38 },
  { name: "Cloud", value: 22 },
  { name: "Security", value: 14 },
  { name: "Connectivity", value: 12 },
  { name: "AI & Automation", value: 9 },
  { name: "Digital Services", value: 5 },
];
const PIE_COLORS = ["var(--red)", "var(--navy)", "var(--teal)", "var(--purple)", "var(--orange)", "var(--blue)"];

const RECENT_DEMANDS = [
  { ref: "PEGA-DEM-20481", name: "Private 5G — Manufacturing Site", phase: "Design", journey: "Known solution", date: "2 Aug 2026" },
  { ref: "PEGA-DEM-20477", name: "SD-WAN rollout — Retail chain", phase: "Scope", journey: "AI guided", date: "1 Aug 2026" },
  { ref: "PEGA-DEM-20465", name: "Network Analytics — Telco ops", phase: "Handover", journey: "Known solution", date: "30 Jul 2026" },
  { ref: "PEGA-DEM-20459", name: "Cloud Connect — Financial services", phase: "Plan", journey: "AI guided", date: "29 Jul 2026" },
  { ref: "PEGA-DEM-20452", name: "Private 5G — Logistics hub", phase: "Commit", journey: "Known solution", date: "27 Jul 2026" },
];

function defaultState(): AppState {
  return {
    screen: "landing",
    journey: null,
    productId: null,
    serviceId: null,
    recIdx: null,
    deliveryOpt: null,
    readiness: { problem: null, solution: null, requirements: null, delivery: null, budget: null },
    selectedServices: Object.keys(SERVICES),
  };
}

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
    <div className="border border-[var(--line)] rounded-xl overflow-hidden mb-5">
      {Object.entries(data).map(([k, v], i) => (
        <div key={i} className={`grid text-sm ${i < Object.keys(data).length - 1 ? "border-b border-[var(--line-soft)]" : ""}`} style={{ gridTemplateColumns: "180px 1fr" }}>
          <div className="px-3.5 py-2.5 text-[var(--muted-color)] font-semibold bg-[var(--surface-alt)] text-[0.83rem]">{k}</div>
          <div className="px-3.5 py-2.5 text-[var(--ink-2)] text-[0.83rem]">{v}</div>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, icon = "checkCircle", color = "green" }: { items: string[]; icon?: string; color?: string }) {
  return (
    <div className="space-y-2 mb-5">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2.5 bg-white border border-[var(--line)] rounded-xl px-3.5 py-2.5">
          <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${COLOR_BG[color] || COLOR_BG.green}`}>
            <Icon name={icon} className="!w-3 !h-3" />
          </div>
          <span className="text-[0.85rem] text-[var(--ink-2)] leading-snug">{item}</span>
        </div>
      ))}
    </div>
  );
}

function SideList({ items, active, onSelect }: { items: string[]; active: string; onSelect?: (item: string) => void }) {
  return (
    <div className="flex flex-col gap-0.5">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onSelect?.(item)}
          className={`w-full text-left bg-transparent border-0 px-3 py-2 rounded-lg text-[0.84rem] transition-colors ${item === active ? "bg-[var(--red-tint)] text-[var(--red-dark)] font-bold" : "text-[var(--ink-2)] hover:bg-[var(--surface-sunk)]"} ${onSelect ? "cursor-pointer" : "cursor-default"}`}
        >
          {item}
        </button>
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
function Topbar({ state, onRestart, onDashboard }: { state: AppState; onRestart: () => void; onDashboard: () => void }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[var(--line)] flex items-center justify-between gap-4 px-7 py-3.5">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-[9px] bg-[var(--red)] flex items-center justify-center text-white font-bold text-base" style={{ fontFamily: "var(--font-display)" }}>
          D
        </div>
        <span className="font-bold text-[1.05rem]" style={{ fontFamily: "var(--font-display)" }}>
          Demand Intelligence Platform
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
        {state.screen !== "dashboard" && (
          <motion.button
            onClick={onDashboard}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 text-[0.78rem] text-[var(--muted-color)] border border-[var(--line)] rounded-lg px-3 py-1.5 hover:border-[var(--faint)] hover:text-[var(--ink)] transition-colors"
          >
            <LayoutDashboard size={12} />
            Insights
          </motion.button>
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
function JourneyRail({ state, onNavigate }: { state: AppState; onNavigate: (screen: Screen) => void }) {
  if (state.screen === "landing" || state.screen === "dashboard") return null;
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
          const reachable = i <= idx;
          return (
            <div key={s} className="flex items-center gap-0">
              <button
                onClick={() => reachable && onNavigate(s)}
                disabled={!reachable}
                aria-label={labels[i]}
                className={`flex items-center gap-1.5 flex-shrink-0 bg-transparent border-0 p-0 ${reachable ? "cursor-pointer" : "cursor-not-allowed"}`}
              >
                <motion.div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[0.65rem] font-bold border-2 transition-all ${done ? "bg-[var(--red)] border-[var(--red)] text-white" : active ? "border-[var(--red)] text-[var(--red)] bg-white shadow-[0_0_0_4px_var(--red-tint)]" : "border-[var(--line)] text-[var(--faint)] bg-white"} ${isFinal && !done && !active ? "rounded-lg border-dashed border-[var(--navy)] text-[var(--navy)]" : ""} ${reachable && !active ? "hover:scale-110" : ""}`}
                  animate={active ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  {done ? <Check size={10} /> : i + 1}
                </motion.div>
                {(!compact || active) && (
                  <span className={`text-[0.7rem] whitespace-nowrap font-semibold transition-colors ${done ? "text-[var(--ink-2)] hover:text-[var(--red)]" : active ? "text-[var(--ink)]" : "text-[var(--faint)]"}`}>
                    {labels[i]}
                  </span>
                )}
              </button>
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

function J1Product({ p, onBack, onNext, onAskAI }: { p: typeof PRODUCTS[0]; onBack: () => void; onNext: () => void; onAskAI: () => void }) {
  const [tab, setTab] = useState<string>("Overview");
  const includedServices = p.services.map((id) => SERVICES[id]).filter(Boolean);

  return (
    <div className="max-w-[1180px] mx-auto">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[0.84rem] text-[var(--muted-color)] hover:text-[var(--ink)] mb-4 transition-colors">
        <ArrowRight size={14} className="rotate-180" /> Back to catalogue
      </button>
      <div className="grid gap-6" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={PRODUCT_TABS} active={tab} onSelect={setTab} />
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

          {tab === "Overview" && (
            <KVTable data={{
              "Category": p.category,
              "Included Services": `${p.services.length} services`,
              "Typical Lead Time": p.deliveryInfo["Typical Lead Time"],
              "Pricing Model": p.commercial["Pricing Model"],
            }} />
          )}
          {tab === "Business Outcomes" && (
            <div className="grid grid-cols-2 gap-3 mb-5">
              {p.outcomes.map((o) => (
                <div key={o.k} className="flex gap-3 items-start bg-white border border-[var(--line)] rounded-xl p-4">
                  <IconBadge name={o.icon} color={o.color} size="sm" />
                  <div>
                    <div className="text-[0.85rem] font-bold text-[var(--ink)]">{o.k}</div>
                    <div className="text-[0.78rem] text-[var(--muted-color)]">{o.v}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "Features" && <BulletList items={p.features} />}
          {tab === "Use Cases" && (
            <div className="space-y-3 mb-5">
              {p.useCases.map((u) => (
                <div key={u.title} className="bg-white border border-[var(--line)] rounded-xl p-4">
                  <div className="font-bold text-[0.9rem] text-[var(--ink)] mb-1">{u.title}</div>
                  <div className="text-[0.83rem] text-[var(--muted-color)]">{u.desc}</div>
                </div>
              ))}
            </div>
          )}
          {tab === "Success Stories" && (
            <div className="bg-white border border-[var(--line)] rounded-2xl overflow-hidden grid mb-5" style={{ gridTemplateColumns: "180px 1fr" }}>
              <div className="bg-gradient-to-br from-[var(--navy-tint)] to-[var(--teal-tint)] flex items-center justify-center min-h-[140px]">
                <Factory size={40} className="text-[var(--navy)]" />
              </div>
              <div className="p-5">
                <h3 className="text-[1rem] font-bold text-[var(--ink)]">{p.successStory.company}</h3>
                <p className="text-[0.78rem] text-[var(--muted-color)] mt-1 mb-3">{p.successStory.blurb}</p>
                <div className="grid grid-cols-4 gap-2">
                  {p.successStory.stats.map(([num, lbl]) => (
                    <div key={lbl} className="bg-[var(--surface-alt)] border border-[var(--line)] rounded-lg p-2.5 text-center">
                      <div className="text-[1rem] font-bold text-[var(--red)]" style={{ fontFamily: "var(--font-display)" }}>{num}</div>
                      <div className="text-[0.65rem] text-[var(--muted-color)] mt-0.5">{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {tab === "KPIs Improved" && (
            <div className="grid grid-cols-2 gap-3 mb-5">
              {p.kpis.map((k) => (
                <div key={k.k} className="flex items-center justify-between bg-white border border-[var(--line)] rounded-xl p-3.5">
                  <span className="text-[0.85rem] text-[var(--ink-2)] font-semibold">{k.k}</span>
                  <span className="text-[0.85rem] font-bold text-[var(--green)]">{k.v}</span>
                </div>
              ))}
            </div>
          )}
          {tab === "Included Services" && (
            <div className="space-y-2 mb-5">
              {includedServices.map((s) => (
                <div key={s.id} className="flex items-center gap-3 bg-white border border-[var(--line)] rounded-xl p-3.5">
                  <IconBadge name={s.icon} color={s.color} size="sm" />
                  <div className="flex-1">
                    <div className="text-[0.87rem] font-bold text-[var(--ink)]">{s.name}</div>
                    <div className="text-[0.76rem] text-[var(--muted-color)]">{s.domain}</div>
                  </div>
                  <Badge label={s.status} color="green" />
                </div>
              ))}
            </div>
          )}
          {tab === "Dependencies" && <BulletList items={p.dependencies} icon="link" color="navy" />}
          {tab === "Commercial" && <KVTable data={p.commercial} />}
          {tab === "Delivery Info" && <KVTable data={p.deliveryInfo} />}
          {tab === "Related Assets" && <BulletList items={p.relatedAssets} icon="file" color="orange" />}

          <div className="flex gap-2.5 pt-4 border-t border-[var(--line)]">
            <Btn variant="secondary"><Layers size={15} /> Compare</Btn>
            <Btn variant="secondary" onClick={onAskAI}><Sparkles size={15} /> Ask AI</Btn>
            <Btn onClick={onNext}>View Services <ArrowRight size={15} /></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function J1Services({
  selectedServices, onToggle, onService, onNext, onSelectAll, onClearAll, onAskAI,
}: {
  selectedServices: string[];
  onToggle: (id: string) => void;
  onService: (id: string) => void;
  onNext: () => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onAskAI: () => void;
}) {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [activeDomain, setActiveDomain] = useState(SERVICE_DOMAINS[0]);

  const scrollToDomain = (domain: string) => {
    setActiveDomain(domain);
    sectionRefs.current[domain]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const allServices = Object.values(SERVICES);
  const total = allServices.length;
  const selectedCount = selectedServices.length;

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 2 · Service Catalogue</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Build your solution from our services</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">All catalogue services are pre-selected. Untick anything you don&apos;t need, or open a service to see its full profile.</p>
      </div>
      <div className="grid gap-5" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={SERVICE_DOMAINS} active={activeDomain} onSelect={scrollToDomain} />
        <div>
          <div className="flex gap-2.5 mb-4 items-center">
            <div className="flex-1 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-[var(--faint)] bg-white text-[0.85rem]">
              <Search size={15} /> Search services…
            </div>
            <span className="text-[0.8rem] font-semibold text-[var(--ink-2)] whitespace-nowrap">{selectedCount} of {total} selected</span>
            <button onClick={selectedCount === total ? onClearAll : onSelectAll} className="text-[0.8rem] font-bold text-[var(--red)] whitespace-nowrap hover:underline">
              {selectedCount === total ? "Clear all" : "Select all"}
            </button>
          </div>

          {SERVICE_DOMAINS.map((domain) => {
            const svcs = allServices.filter((s) => s.domain === domain);
            if (!svcs.length) return null;
            return (
              <div key={domain} ref={(el) => { sectionRefs.current[domain] = el; }} className="mb-6 scroll-mt-24">
                <h3 className="text-[0.85rem] font-bold text-[var(--ink-2)] uppercase tracking-wide mb-2.5">{domain}</h3>
                <div className="space-y-2.5">
                  {svcs.map((s) => {
                    const checked = selectedServices.includes(s.id);
                    return (
                      <motion.div
                        key={s.id}
                        whileHover={{ y: -2, boxShadow: "0 6px 20px rgba(20,22,26,0.07)" }}
                        className={`flex items-center gap-4 bg-white border border-[var(--line)] rounded-xl p-4 transition-opacity ${checked ? "" : "opacity-55"}`}
                      >
                        <button
                          onClick={() => onToggle(s.id)}
                          aria-label={checked ? `Remove ${s.name}` : `Add ${s.name}`}
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${checked ? "bg-[var(--red)] border-[var(--red)] text-white" : "border-[var(--line)] bg-white"}`}
                        >
                          {checked && <Check size={13} />}
                        </button>
                        <IconBadge name={s.icon} color={s.color} />
                        <div className="flex-1 cursor-pointer" onClick={() => onService(s.id)}>
                          <div className="flex items-center gap-2">
                            <h3 className="text-[0.97rem] font-bold text-[var(--ink)]">{s.name}</h3>
                            <Badge label={s.status} color="green" />
                          </div>
                          <p className="text-[0.8rem] text-[var(--muted-color)] mt-0.5">{s.desc}</p>
                        </div>
                        <button onClick={() => onService(s.id)} className="text-[0.8rem] font-bold text-[var(--red)] flex items-center gap-1 flex-shrink-0 hover:gap-2 transition-all">
                          View details <ChevronRight size={13} />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex justify-between items-center gap-2.5 pt-4 mt-2 border-t border-[var(--line)]">
            <span className="text-[0.8rem] text-[var(--muted-color)]">{selectedCount} service{selectedCount === 1 ? "" : "s"} selected across {SERVICE_DOMAINS.length} domains</span>
            <div className="flex gap-2.5">
              <Btn variant="secondary" onClick={onAskAI}><Sparkles size={15} /> Ask AI</Btn>
              <Btn onClick={onNext} disabled={selectedCount === 0}>Next <ArrowRight size={15} /></Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function J1Service({ s, selected, onToggle, onBack, onAskAI }: {
  s: typeof SERVICES[string]; selected: boolean; onToggle: () => void; onBack: () => void; onAskAI: () => void;
}) {
  const [tab, setTab] = useState<string>("Overview");
  return (
    <div className="max-w-[1180px] mx-auto">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[0.84rem] text-[var(--muted-color)] hover:text-[var(--ink)] mb-4 transition-colors">
        <ArrowRight size={14} className="rotate-180" /> Back to services
      </button>
      <div className="grid gap-6" style={{ gridTemplateColumns: "200px 1fr" }}>
        <SideList items={SERVICE_TABS} active={tab} onSelect={setTab} />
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

          {tab === "Overview" && <KVTable data={s.table} />}
          {tab === "Technical Details" && <KVTable data={s.technicalDetails} />}
          {tab === "Features" && <BulletList items={s.features} />}
          {tab === "Service Levels" && <KVTable data={s.serviceLevels} />}
          {tab === "Dependencies" && <BulletList items={s.dependencies} icon="link" color="navy" />}
          {tab === "APIs & Interfaces" && (
            <div className="space-y-2 mb-5">
              {s.apis.map((a) => (
                <div key={a.name} className="bg-white border border-[var(--line)] rounded-xl p-3.5">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon name="plug" className="text-[var(--navy)]" />
                    <span className="font-bold text-[0.85rem] text-[var(--ink)]" style={{ fontFamily: "var(--font-mono)" }}>{a.name}</span>
                  </div>
                  <div className="text-[0.8rem] text-[var(--muted-color)]">{a.desc}</div>
                </div>
              ))}
            </div>
          )}
          {tab === "Coverage" && <BulletList items={s.coverage} icon="pin" color="blue" />}
          {tab === "Security" && <BulletList items={s.security} icon="lock" color="red" />}
          {tab === "Pricing" && (
            <>
              <div className="bg-white border border-[var(--line)] rounded-xl p-5 mb-3 flex items-center justify-between">
                <div>
                  <div className="text-[0.78rem] text-[var(--muted-color)] mb-1">{s.pricing.model}</div>
                  <div className="text-[1.4rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>
                    €{s.pricing.monthlyCost.toLocaleString()} <span className="text-[0.8rem] font-normal text-[var(--muted-color)]">/ {s.pricing.unit}</span>
                  </div>
                </div>
                <IconBadge name="euro" color="green" size="lg" />
              </div>
              <div className="bg-white border border-[var(--line)] rounded-xl p-5 mb-3 flex items-center justify-between">
                <div>
                  <div className="text-[0.78rem] text-[var(--muted-color)] mb-1">Delivery Timeline</div>
                  <div className="text-[1.4rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>
                    {s.deliveryWeeks.min}–{s.deliveryWeeks.max} <span className="text-[0.8rem] font-normal text-[var(--muted-color)]">weeks to deliver</span>
                  </div>
                </div>
                <IconBadge name="clock" color="navy" size="lg" />
              </div>
              <div className="text-[0.85rem] font-bold text-[var(--ink)] mb-2">Delivery Resources</div>
              <div className="border border-[var(--line)] rounded-xl overflow-hidden mb-5">
                {s.resources.map((r, i) => (
                  <div key={r.role} className={`grid text-sm items-center ${i < s.resources.length - 1 ? "border-b border-[var(--line-soft)]" : ""}`} style={{ gridTemplateColumns: "1fr 110px 110px" }}>
                    <div className="px-3.5 py-2.5 text-[var(--ink)] font-semibold text-[0.83rem]">{r.role}</div>
                    <div className="px-3.5 py-2.5"><Badge label={r.band} color="navy" /></div>
                    <div className="px-3.5 py-2.5 text-[var(--ink-2)] text-[0.83rem] text-right">€{r.cost.toLocaleString()}</div>
                  </div>
                ))}
                <div className="grid text-sm items-center bg-[var(--surface-alt)]" style={{ gridTemplateColumns: "1fr 110px 110px" }}>
                  <div className="px-3.5 py-2.5 text-[var(--ink)] font-bold text-[0.83rem]">Total</div>
                  <div />
                  <div className="px-3.5 py-2.5 text-[var(--ink)] font-bold text-[0.83rem] text-right">
                    €{s.resources.reduce((sum, r) => sum + r.cost, 0).toLocaleString()}
                  </div>
                </div>
              </div>
            </>
          )}
          {tab === "Related Services" && <BulletList items={s.relatedServices} icon="link" color="purple" />}
          {tab === "Related Assets" && <BulletList items={s.relatedAssets} icon="file" color="orange" />}

          <div className="flex gap-2.5 pt-5 mt-5 border-t border-[var(--line)]">
            <Btn variant="secondary" onClick={onAskAI}><Sparkles size={15} /> Ask AI</Btn>
            <Btn variant={selected ? "secondary" : "primary"} onClick={onToggle}>
              {selected ? <><Check size={15} /> Included in Solution</> : <>Add to Solution <ArrowRight size={15} /></>}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function J1Solution({ p, services, onNext }: {
  p: typeof PRODUCTS[0]; services: typeof SERVICES[string][]; onNext: () => void;
}) {
  const serviceCost = services.reduce((sum, s) => sum + s.pricing.monthlyCost, 0);
  const resourceCost = services.reduce((sum, s) => sum + s.resources.reduce((rSum, r) => rSum + r.cost, 0), 0);
  const combinedCost = serviceCost + resourceCost;
  const totalResources = services.reduce((sum, s) => sum + s.resourceUnits, 0);
  const domainsCovered = new Set(services.map((s) => s.domain)).size;
  const timeline = services.length
    ? {
        min: Math.max(...services.map((s) => s.deliveryWeeks.min)),
        max: Math.max(...services.map((s) => s.deliveryWeeks.max)),
      }
    : { min: 0, max: 0 };

  const teamMap = new Map<string, { role: string; band: string; count: number; cost: number }>();
  services.forEach((s) => {
    s.resources.forEach((r) => {
      const key = `${r.role}__${r.band}`;
      const existing = teamMap.get(key);
      if (existing) {
        existing.count += 1;
        existing.cost += r.cost;
      } else {
        teamMap.set(key, { role: r.role, band: r.band, count: 1, cost: r.cost });
      }
    });
  });
  const team = Array.from(teamMap.values()).sort((a, b) => b.cost - a.cost);

  const depNames = Array.from(new Set(services.flatMap((s) => s.dependencies)))
    .filter((name) => !services.some((sv) => sv.name === name))
    .slice(0, 4);

  const chainServices = services.slice(0, 6);
  const extraCount = services.length - chainServices.length;
  const chain = [
    { label: "Customer Devices", icon: "laptop" },
    ...chainServices.map((s) => ({ label: s.name, icon: s.icon })),
    ...(extraCount > 0 ? [{ label: `+${extraCount} more services`, icon: "layers" }] : []),
    { label: "Internet / Private Network", icon: "globe" },
  ];

  return (
    <div className="max-w-[1180px] mx-auto">
      <div className="mb-5">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5">Step 3 · Solution / Architecture View</div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>{p.name} — Solution View</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1">End-to-end solution composed of products and services.</p>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-5">
        {[
          { icon: "checkCircle", label: "Services Selected", value: `${services.length}`, color: "red" },
          { icon: "euro", label: "Estimated Cost", value: `€${combinedCost.toLocaleString()}`, sub: "Services + delivery resources", color: "green" },
          { icon: "clock", label: "Delivery Timeline", value: services.length ? `${timeline.min}–${timeline.max} wks` : "—", color: "orange" },
          { icon: "boxes", label: "Total Resource Units", value: `${totalResources}`, color: "navy" },
          { icon: "layers", label: "Domains Covered", value: `${domainsCovered} of ${SERVICE_DOMAINS.length}`, color: "purple" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-[var(--line)] rounded-xl p-4">
            <IconBadge name={stat.icon} color={stat.color} size="sm" />
            <div className="text-[1.15rem] font-bold text-[var(--ink)] mt-2.5" style={{ fontFamily: "var(--font-display)" }}>{stat.value}</div>
            <div className="text-[0.74rem] text-[var(--muted-color)] mt-0.5">{stat.label}</div>
            {stat.sub && <div className="text-[0.68rem] text-[var(--faint)] mt-0.5">{stat.sub}</div>}
          </div>
        ))}
      </div>

      <div className="bg-white border border-[var(--line)] rounded-xl p-8">
        <div className="flex items-center gap-4 flex-wrap justify-center mb-8">
          {chain.map((n, i) => (
            <div key={`${n.label}-${i}`} className="flex items-center gap-4">
              {i > 0 && <ArrowRight size={16} className="text-[var(--faint)]" />}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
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
        {depNames.length > 0 && (
          <div className="border-t border-dashed border-[var(--line)] pt-5">
            <p className="text-[0.8rem] font-bold text-[var(--ink-2)] mb-3">Composed with:</p>
            <div className="grid grid-cols-4 gap-2.5">
              {depNames.map((name) => {
                const match = Object.values(SERVICES).find((sv) => sv.name === name);
                return (
                  <div key={name} className="flex items-center gap-2.5 bg-[var(--surface-alt)] border border-[var(--line)] rounded-xl p-3">
                    <IconBadge name={match?.icon || "link"} color={match?.color || "navy"} size="sm" />
                    <span className="text-[0.78rem] font-semibold text-[var(--ink-2)]">{name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {team.length > 0 && (
        <div className="bg-white border border-[var(--line)] rounded-xl p-6 mt-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[0.95rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Delivery Team &amp; Resources</p>
            <span className="text-[0.78rem] text-[var(--muted-color)]">Estimated {timeline.min}–{timeline.max} weeks · €{resourceCost.toLocaleString()} delivery cost</span>
          </div>
          <div className="border border-[var(--line)] rounded-xl overflow-hidden">
            <div className="grid text-[0.74rem] font-bold text-[var(--muted-color)] bg-[var(--surface-alt)]" style={{ gridTemplateColumns: "1fr 120px 90px 130px" }}>
              <div className="px-3.5 py-2.5">Role</div>
              <div className="px-3.5 py-2.5">Band</div>
              <div className="px-3.5 py-2.5 text-right">Count</div>
              <div className="px-3.5 py-2.5 text-right">Estimated Cost</div>
            </div>
            {team.map((t, i) => (
              <div key={`${t.role}-${t.band}`} className={`grid text-sm items-center ${i < team.length - 1 ? "border-t border-[var(--line-soft)]" : "border-t border-[var(--line-soft)]"}`} style={{ gridTemplateColumns: "1fr 120px 90px 130px" }}>
                <div className="px-3.5 py-2.5 text-[var(--ink)] font-semibold text-[0.83rem]">{t.role}</div>
                <div className="px-3.5 py-2.5"><Badge label={t.band} color="navy" /></div>
                <div className="px-3.5 py-2.5 text-[var(--ink-2)] text-[0.83rem] text-right">{t.count}</div>
                <div className="px-3.5 py-2.5 text-[var(--ink-2)] text-[0.83rem] text-right">€{t.cost.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mt-6 pt-5 border-t border-[var(--line)]">
        <span className="text-[0.8rem] text-[var(--muted-color)]">Solution composed of 1 product · {services.length} services</span>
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

function J2Compare({ r, onNext, onAskAI }: { r: typeof RECS[0]; onNext: () => void; onAskAI: () => void }) {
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
        <Btn variant="secondary" onClick={onAskAI}><Sparkles size={15} /> Ask AI</Btn>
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

// ─── DASHBOARD ─────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub, color }: { icon: string; label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="bg-white border border-[var(--line)] rounded-xl p-4">
      <IconBadge name={icon} color={color} size="sm" />
      <div className="text-[1.4rem] font-bold text-[var(--ink)] mt-2.5" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
      <div className="text-[0.78rem] text-[var(--muted-color)] mt-0.5">{label}</div>
      {sub && <div className="text-[0.72rem] text-[var(--green)] font-semibold mt-1">{sub}</div>}
    </div>
  );
}

function Dashboard({ onBack }: { onBack: () => void }) {
  const totalDemands = DEMAND_TREND.reduce((sum, m) => sum + m.known + m.guided, 0);
  const firstMonth = DEMAND_TREND[0];
  const lastMonth = DEMAND_TREND[DEMAND_TREND.length - 1];
  const prevMonth = DEMAND_TREND[DEMAND_TREND.length - 2];
  const momGrowth = Math.round((((lastMonth.known + lastMonth.guided) - (prevMonth.known + prevMonth.guided)) / (prevMonth.known + prevMonth.guided)) * 100);

  const demandItems = [
    ...PRODUCT_DEMAND.map((d) => {
      const p = PRODUCTS.find((pr) => pr.name === d.name);
      return { type: "Product", name: d.name, icon: p?.icon || "briefcase", color: p?.color || "navy", count: d.count, value: d.value };
    }),
    ...SERVICE_DEMAND.map((d) => {
      const s = SERVICES[d.id];
      return { type: "Service", name: s.name, icon: s.icon, color: s.color, count: d.count, value: d.value };
    }),
  ];
  const mostRequested = [...demandItems].sort((a, b) => b.count - a.count).slice(0, 5);
  const leastRequested = [...demandItems].sort((a, b) => a.count - b.count).slice(0, 5);
  const totalPipelineValue = demandItems.reduce((sum, d) => sum + d.value, 0);

  const guidedShareFirst = Math.round((firstMonth.guided / (firstMonth.known + firstMonth.guided)) * 100);
  const guidedShareLast = Math.round((lastMonth.guided / (lastMonth.known + lastMonth.guided)) * 100);
  const guidedShareDelta = guidedShareLast - guidedShareFirst;

  const aiInsights = [
    `${mostRequested[0].name} is leading demand with ${mostRequested[0].count} requests and €${mostRequested[0].value.toLocaleString()} in pipeline value — prioritise delivery capacity and account coverage here.`,
    `${leastRequested[0].name} has the lowest uptake (${leastRequested[0].count} requests, €${leastRequested[0].value.toLocaleString()} value) — consider a bundled promotion or awareness push to lift adoption.`,
    `AI-guided journeys now make up ${guidedShareLast}% of monthly demand, ${guidedShareDelta >= 0 ? "up" : "down"} ${Math.abs(guidedShareDelta)}pp since Jan — worth expanding AI discovery coverage into underrepresented categories.`,
  ];

  return (
    <div className="max-w-[1180px] mx-auto">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[0.84rem] text-[var(--muted-color)] hover:text-[var(--ink)] mb-4 transition-colors">
        <ArrowRight size={14} className="rotate-180" /> Back
      </button>
      <div className="mb-6">
        <div className="text-[0.72rem] font-bold tracking-[0.09em] text-[var(--red)] uppercase mb-1.5 flex items-center gap-1.5">
          <TrendingUp size={13} /> Insights Dashboard
        </div>
        <h2 className="text-[1.7rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Demand trend insights</h2>
        <p className="text-[var(--muted-color)] text-[0.93rem] mt-1 max-w-xl">
          A live view of how demand is flowing through discovery, catalogue browsing and AI qualification — before it reaches Pega.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <StatCard icon="activity" label="Total demands (8 mo)" value={`${totalDemands}`} sub={`+${momGrowth}% vs last month`} color="red" />
        <StatCard icon="euro" label="Total pipeline value" value={`€${Math.round(totalPipelineValue / 1000).toLocaleString()}K`} color="green" />
        <StatCard icon="gauge" label="Avg readiness score" value="82%" color="teal" />
        <StatCard icon="clock" label="Avg time to route" value="4.2 days" color="navy" />
      </div>

      <div className="grid gap-3 mb-3" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-1">Demand volume by month</h4>
          <p className="text-[0.76rem] text-[var(--muted-color)] mb-3">Known-solution vs AI-guided journeys</p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DEMAND_TREND} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--line-soft)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-color)" }} axisLine={{ stroke: "var(--line)" }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted-color)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid var(--line)", fontSize: 12 }} />
                <Area type="monotone" dataKey="known" name="Known solution" stackId="1" stroke="var(--red)" fill="var(--red-tint)" strokeWidth={2} />
                <Area type="monotone" dataKey="guided" name="AI guided" stackId="1" stroke="var(--navy)" fill="var(--navy-tint)" strokeWidth={2} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-1">Demand by category</h4>
          <p className="text-[0.76rem] text-[var(--muted-color)] mb-3">Share of total demand</p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={CATEGORY_SPLIT} dataKey="value" nameKey="name" innerRadius={48} outerRadius={78} paddingAngle={2}>
                  {CATEGORY_SPLIT.map((entry, i) => <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid var(--line)", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
            {CATEGORY_SPLIT.map((c, i) => (
              <div key={c.name} className="flex items-center gap-1.5 text-[0.74rem] text-[var(--ink-2)]">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                {c.name} <span className="text-[var(--muted-color)]">· {c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 mb-3" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-1">Most requested — products &amp; services</h4>
          <p className="text-[0.76rem] text-[var(--muted-color)] mb-3">Ranked by request volume</p>
          <div className="space-y-2.5">
            {mostRequested.map((item) => (
              <div key={`${item.type}-${item.name}`} className="flex items-center gap-3">
                <IconBadge name={item.icon} color={item.color} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[0.85rem] text-[var(--ink)] truncate">{item.name}</span>
                    <Badge label={item.type} color={item.type === "Product" ? "navy" : "teal"} />
                  </div>
                  <div className="text-[0.72rem] text-[var(--muted-color)] mt-0.5">{item.count} requests · €{item.value.toLocaleString()} value</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-[var(--line)] rounded-xl p-5">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-1">Least requested — growth opportunities</h4>
          <p className="text-[0.76rem] text-[var(--muted-color)] mb-3">Lowest request volume</p>
          <div className="space-y-2.5">
            {leastRequested.map((item) => (
              <div key={`${item.type}-${item.name}`} className="flex items-center gap-3">
                <IconBadge name={item.icon} color={item.color} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[0.85rem] text-[var(--ink)] truncate">{item.name}</span>
                    <Badge label={item.type} color={item.type === "Product" ? "navy" : "teal"} />
                  </div>
                  <div className="text-[0.72rem] text-[var(--muted-color)] mt-0.5">{item.count} requests · €{item.value.toLocaleString()} value</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border-[1.5px] border-[var(--purple)] bg-[var(--purple-tint)] rounded-xl p-5 mb-3 flex gap-4">
        <IconBadge name="sparkle" color="purple" size="md" />
        <div>
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)] mb-2" style={{ fontFamily: "var(--font-display)" }}>AI Recommendation</h4>
          <ul className="space-y-1.5">
            {aiInsights.map((insight, i) => (
              <li key={i} className="text-[0.82rem] text-[var(--ink-2)] leading-relaxed flex gap-2">
                <span className="text-[var(--purple)] flex-shrink-0">•</span>
                {insight}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white border border-[var(--line)] rounded-xl overflow-hidden">
        <div className="px-5 pt-4 pb-3">
          <h4 className="text-[0.9rem] font-bold text-[var(--ink)]">Recent demands</h4>
        </div>
        <div className="grid text-[0.78rem] font-bold text-[var(--muted-color)] px-5 py-2 border-t border-b border-[var(--line)] bg-[var(--surface-alt)]" style={{ gridTemplateColumns: "140px 1.5fr 110px 130px 100px" }}>
          <div>Reference</div><div>Demand</div><div>Phase</div><div>Journey</div><div>Date</div>
        </div>
        {RECENT_DEMANDS.map((d, i) => (
          <div key={d.ref} className={`grid text-[0.83rem] px-5 py-2.5 items-center ${i < RECENT_DEMANDS.length - 1 ? "border-b border-[var(--line-soft)]" : ""}`} style={{ gridTemplateColumns: "140px 1.5fr 110px 130px 100px" }}>
            <div className="text-[var(--muted-color)]" style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem" }}>{d.ref}</div>
            <div className="text-[var(--ink)] font-semibold">{d.name}</div>
            <div><Badge label={d.phase} color={d.phase === "Handover" ? "green" : "navy"} /></div>
            <div className="text-[var(--muted-color)]">{d.journey}</div>
            <div className="text-[var(--muted-color)]">{d.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ASK AI ────────────────────────────────────────────────────────────────
type AIMessage = { role: "ai" | "user"; text: string };

function aiReply(question: string, title: string): string {
  const q = question.toLowerCase();
  if (q.includes("cost") || q.includes("price") || q.includes("pricing") || q.includes("expensive")) {
    return `Pricing for ${title} depends on scope and commitment. Check the Commercial / Pricing tab for the full breakdown, or the Solution Summary for a live estimate based on what you've selected so far.`;
  }
  if (q.includes("time") || q.includes("long") || q.includes("lead") || q.includes("when")) {
    return `Timelines vary by scope. You'll find typical lead times for ${title} in the Delivery Info tab — most enterprise deployments take a few weeks to a few months depending on complexity.`;
  }
  if (q.includes("sla") || q.includes("availability") || q.includes("uptime") || q.includes("reliab")) {
    return `${title} is backed by enterprise-grade SLAs. Open the Service Levels tab to see exact availability, response and resolution targets.`;
  }
  if (q.includes("secur") || q.includes("safe") || q.includes("privacy") || q.includes("compliance")) {
    return `Security is built in — encryption, access controls and continuous monitoring are standard across the catalogue. See the Security tab for the specifics on ${title}.`;
  }
  if (q.includes("depend") || q.includes("require") || q.includes("need")) {
    return `${title} typically works alongside a few supporting services. Check the Dependencies tab to see exactly what's needed alongside it.`;
  }
  if (q.includes("kpi") || q.includes("outcome") || q.includes("benefit") || q.includes("result")) {
    return `${title} is designed to move a few key metrics — take a look at the Business Outcomes and KPIs Improved tabs for the numbers customers typically see.`;
  }
  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return `Hi there! Ask me anything about ${title} — pricing, timelines, SLAs, security, dependencies or outcomes — and I'll point you in the right direction.`;
  }
  return `Good question about ${title}. I'd recommend checking the relevant tab for full detail — or tell me more about what you're trying to solve and I can help you narrow it down.`;
}

function AskAIPanel({ open, title, hint, onClose }: { open: boolean; title: string; hint: string; onClose: () => void }) {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setMessages([{ role: "ai", text: hint }]);
      setInput("");
      setTyping(false);
    }
  }, [open, title, hint]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const question = input.trim();
    if (!question) return;
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: aiReply(question, title) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 h-full w-full max-w-[400px] bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--line)] flex-shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[var(--red-tint)] text-[var(--red)] flex items-center justify-center flex-shrink-0">
                  <Sparkles size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[0.92rem] font-bold text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>Ask AI</div>
                  <div className="text-[0.74rem] text-[var(--muted-color)] truncate">{title}</div>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted-color)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)] transition-colors flex-shrink-0">
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${m.role === "ai" ? "bg-[var(--red-tint)] text-[var(--red)]" : "bg-[var(--navy-tint)] text-[var(--navy)]"}`}>
                    {m.role === "ai" ? <Bot size={13} /> : <Users size={13} />}
                  </div>
                  <div className={`max-w-[78%] px-3.5 py-2 rounded-xl text-[0.85rem] leading-relaxed ${m.role === "ai" ? "bg-[var(--surface-alt)] rounded-tl-sm text-[var(--ink)]" : "bg-[var(--red)] text-white rounded-tr-sm"}`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-[var(--red-tint)] text-[var(--red)]">
                    <Bot size={13} />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-xl bg-[var(--surface-alt)] rounded-tl-sm flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[var(--faint)]"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
            <div className="p-4 border-t border-[var(--line)] flex gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder="Ask a question…"
                className="flex-1 border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-[0.85rem] outline-none focus:border-[var(--red)] transition-colors"
              />
              <button
                onClick={send}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-xl bg-[var(--red)] text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--red-dark)] transition-colors flex-shrink-0"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState<AppState>(() => defaultState());

  const goto = useCallback((screen: Screen) => {
    setState((s) => ({ ...s, screen }));
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const onRestart = useCallback(() => {
    setState(defaultState());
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

  const onToggleService = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      selectedServices: s.selectedServices.includes(id)
        ? s.selectedServices.filter((x) => x !== id)
        : [...s.selectedServices, id],
    }));
  }, []);

  const [ai, setAi] = useState<{ open: boolean; title: string; hint: string }>({ open: false, title: "", hint: "" });
  const askAI = useCallback((title: string, hint: string) => setAi({ open: true, title, hint }), []);
  const closeAI = useCallback(() => setAi((a) => ({ ...a, open: false })), []);

  const product = PRODUCTS.find((p) => p.id === state.productId) || PRODUCTS[0];
  const service = SERVICES[state.serviceId || "radio"];
  const rec = state.recIdx !== null ? RECS[state.recIdx] : RECS[0];

  const screenNode = (() => {
    switch (state.screen) {
      case "landing": return <Landing onJourney={onJourney} />;
      case "dashboard": return <Dashboard onBack={() => goto("landing")} />;
      case "j1_catalogue": return <J1Catalogue onProduct={(id) => { setState((s) => ({ ...s, productId: id })); goto("j1_product"); }} />;
      case "j1_product": return (
        <J1Product
          p={product}
          onBack={() => goto("j1_catalogue")}
          onNext={() => goto("j1_services")}
          onAskAI={() => askAI(product.name, `Ask me anything about ${product.name} — outcomes, features, pricing or how it fits your use case.`)}
        />
      );
      case "j1_services": return (
        <J1Services
          selectedServices={state.selectedServices}
          onToggle={onToggleService}
          onSelectAll={() => setState((s) => ({ ...s, selectedServices: Object.keys(SERVICES) }))}
          onClearAll={() => setState((s) => ({ ...s, selectedServices: [] }))}
          onService={(id) => { setState((s) => ({ ...s, serviceId: id })); goto("j1_service"); }}
          onNext={() => goto("j1_solution")}
          onAskAI={() => askAI("your solution", "Ask which services you actually need, or how to reduce cost and complexity.")}
        />
      );
      case "j1_service": return (
        <J1Service
          s={service}
          selected={state.selectedServices.includes(service.id)}
          onToggle={() => onToggleService(service.id)}
          onBack={() => goto("j1_services")}
          onAskAI={() => askAI(service.name, `Ask me anything about ${service.name} — technical details, SLAs, pricing or dependencies.`)}
        />
      );
      case "j1_solution": {
        const selectedSvcObjs = state.selectedServices.map((id) => SERVICES[id]).filter(Boolean);
        return <J1Solution p={product} services={selectedSvcObjs} onNext={() => goto("readiness")} />;
      }
      case "j2_start": return <J2Start onNext={() => goto("j2_chat")} />;
      case "j2_chat": return <J2Chat onNext={() => goto("j2_analysis")} />;
      case "j2_analysis": return <J2Analysis onNext={() => goto("j2_recs")} />;
      case "j2_recs": return <J2Recs onRec={(i) => { setState((s) => ({ ...s, recIdx: i })); goto("j2_compare"); }} />;
      case "j2_compare": return (
        <J2Compare
          r={rec}
          onNext={() => goto("j2_story")}
          onAskAI={() => askAI(rec.name, `Ask me anything about ${rec.name} — fit, benefits, or how it compares to other options.`)}
        />
      );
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
      <Topbar state={state} onRestart={onRestart} onDashboard={() => goto("dashboard")} />
      <JourneyRail state={state} onNavigate={goto} />
      <main className="flex-1 px-7 py-8 pb-16">
        <AnimatePresence mode="wait">
          <PageTransition k={state.screen}>
            {screenNode}
          </PageTransition>
        </AnimatePresence>
      </main>
      <AskAIPanel open={ai.open} title={ai.title} hint={ai.hint} onClose={closeAI} />
    </div>
  );
}
