import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText, Shield, BarChart3, Building2, BookOpen, TrendingUp,
  Receipt, Calculator, ClipboardCheck, Landmark, FileCheck, PieChart,
  ArrowRight, CheckCircle2, Phone
} from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Shubham M Kumar and Co. | CA Services in Bihar" },
      { name: "description", content: "Comprehensive CA services including ITR filing, tax planning, GST registration & filing, statutory audit, company registration, LLP, bookkeeping, and financial advisory." },
      { property: "og:title", content: "Professional CA Services — Shubham M Kumar and Co." },
      { property: "og:description", content: "Taxation, GST compliance, audit & assurance, business registration, accounting, and financial advisory services across India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://smkandco.com/services" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: "CA services, taxation services Bihar, GST filing Patna, audit services, company registration, LLP registration, bookkeeping, financial advisory India" },
    ],
    links: [
      { rel: "canonical", href: "https://smkandco.com/services" },
    ],
  }),
  component: ServicesPage,
});

const serviceGroups = [
  {
    icon: FileText, title: "Taxation",
    desc: "Complete tax solutions for individuals and businesses.",
    color: "from-blue-500/10 to-indigo-500/10",
    items: [
      { icon: Receipt, label: "ITR Filing" },
      { icon: Calculator, label: "Tax Planning" },
      { icon: ClipboardCheck, label: "TDS Compliance" },
    ],
  },
  {
    icon: Shield, title: "GST Services",
    desc: "End-to-end GST compliance and advisory.",
    color: "from-emerald-500/10 to-teal-500/10",
    items: [
      { icon: Landmark, label: "GST Registration" },
      { icon: FileCheck, label: "GST Filing" },
      { icon: BarChart3, label: "GST Audit" },
    ],
  },
  {
    icon: BarChart3, title: "Audit & Assurance",
    desc: "Independent and thorough audit services.",
    color: "from-violet-500/10 to-purple-500/10",
    items: [
      { icon: ClipboardCheck, label: "Statutory Audit" },
      { icon: PieChart, label: "Internal Audit" },
      { icon: FileText, label: "Tax Audit" },
    ],
  },
  {
    icon: Building2, title: "Business Registration",
    desc: "Get your business entity registered hassle-free.",
    color: "from-amber-500/10 to-orange-500/10",
    items: [
      { icon: Landmark, label: "Company Registration" },
      { icon: FileCheck, label: "LLP Registration" },
      { icon: Building2, label: "Partnership Firm" },
    ],
  },
  {
    icon: BookOpen, title: "Accounting & Bookkeeping",
    desc: "Maintain accurate books of accounts with our help.",
    color: "from-cyan-500/10 to-sky-500/10",
    items: [
      { icon: Calculator, label: "Day-to-day Bookkeeping" },
      { icon: PieChart, label: "Financial Statements" },
      { icon: Receipt, label: "Payroll Management" },
    ],
  },
  {
    icon: TrendingUp, title: "Financial Advisory",
    desc: "Strategic financial guidance for growth.",
    color: "from-rose-500/10 to-pink-500/10",
    items: [
      { icon: TrendingUp, label: "Business Planning" },
      { icon: BarChart3, label: "Investment Advisory" },
      { icon: PieChart, label: "Wealth Management" },
    ],
  },
];

const process_steps = [
  { step: "01", title: "Consultation", desc: "We understand your needs through a free initial consultation" },
  { step: "02", title: "Analysis", desc: "Our experts analyze your financial situation thoroughly" },
  { step: "03", title: "Strategy", desc: "We create a customized plan tailored to your goals" },
  { step: "04", title: "Execution", desc: "Timely and accurate implementation with full compliance" },
];

function ServicesPage() {
  return (
    <>
      {/* Header with image */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.1_250/0.25),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 sm:py-24 lg:grid-cols-2">
          <div className="animate-fade-up text-center lg:text-left">
            <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-foreground/90 uppercase backdrop-blur-sm">
              What We Offer
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">Our Professional Services</h1>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Comprehensive financial and compliance solutions tailored to your business needs
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-7 py-3.5 text-sm font-bold text-primary shadow-xl transition-all hover:scale-105"
            >
              Get a Free Quote <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
              <img
                src={servicesHero}
                alt="Professional accounting and financial services"
                className="h-auto w-full object-cover"
                width={1280}
                height={720}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">Services</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What We Do Best</h2>
            <p className="mt-3 text-muted-foreground">Expert solutions across all financial domains</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceGroups.map((sg) => (
              <div
                key={sg.title}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${sg.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="relative">
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <sg.icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{sg.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{sg.desc}</p>
                  <ul className="mt-4 space-y-2.5">
                    {sg.items.map((item) => (
                      <li key={item.label} className="flex items-center gap-2.5 text-sm text-foreground/80">
                        <CheckCircle2 size={14} className="text-primary/70" />
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">How It Works</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Process</h2>
            <p className="mt-3 text-muted-foreground">Simple, transparent, and efficient</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process_steps.map((p) => (
              <div key={p.step} className="group relative rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-110">
                  {p.step}
                </div>
                <h3 className="text-base font-bold text-card-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end px-4 py-16 text-center sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.6_0.12_260/0.2),transparent_70%)]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/15 backdrop-blur-sm">
            <Phone size={28} className="text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Need a Custom Solution?</h2>
          <p className="mt-4 text-primary-foreground/80">Contact us for a free consultation and let's discuss your requirements.</p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-8 py-3.5 text-sm font-bold text-primary shadow-xl transition-all hover:scale-105"
          >
            Schedule a Call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
