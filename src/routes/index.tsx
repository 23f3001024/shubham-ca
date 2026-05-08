import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  FileText, Shield, BarChart3, Building2, BookOpen, TrendingUp,
  Star, ArrowRight, Users, Award, Clock, CheckCircle2, Phone
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroTeam from "@/assets/hero-team.jpg";
import aboutWorkspace from "@/assets/about-workspace.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham M Kumar and Co. — Chartered Accountants in Bihar" },
      { name: "description", content: "Trusted CA firm in Patna, Bihar offering taxation, GST filing, audit & assurance, business registration, accounting, and financial advisory services." },
      { property: "og:title", content: "Shubham M Kumar and Co. — Chartered Accountants in Bihar" },
      { property: "og:description", content: "Expert taxation, GST, audit, and business advisory services for individuals and businesses across India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://smkandco.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Shubham M Kumar and Co. — Chartered Accountants" },
      { name: "twitter:description", content: "Trusted CA firm in Bihar — taxation, GST, audit & business advisory." },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: "chartered accountant, CA firm Bihar, Patna CA, GST filing, ITR filing, tax planning, audit services, business registration, LLP registration, financial advisory" },
    ],
    links: [
      { rel: "canonical", href: "https://smkandco.com/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AccountingService",
          "name": "Shubham M Kumar and Co.",
          "description": "Chartered Accountancy firm offering taxation, GST, audit, and business advisory services.",
          "url": "https://smkandco.com",
          "telephone": "+918804019484",
          "email": "info@smkandco.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Main Road",
            "addressLocality": "Patna",
            "addressRegion": "Bihar",
            "postalCode": "800001",
            "addressCountry": "IN"
          },
          "areaServed": "India",
          "priceRange": "$$",
          "openingHours": "Mo-Sa 10:00-19:00",
          "sameAs": [],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "500"
          }
        }),
      },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: FileText, title: "Taxation", desc: "ITR Filing, Tax Planning & TDS Compliance", color: "from-blue-500/10 to-indigo-500/10" },
  { icon: Shield, title: "GST Services", desc: "Registration, Filing & Audit", color: "from-emerald-500/10 to-teal-500/10" },
  { icon: BarChart3, title: "Audit & Assurance", desc: "Statutory, Internal & Tax Audit", color: "from-violet-500/10 to-purple-500/10" },
  { icon: Building2, title: "Business Registration", desc: "Company, LLP & Partnership", color: "from-amber-500/10 to-orange-500/10" },
  { icon: BookOpen, title: "Accounting", desc: "Bookkeeping & Financial Statements", color: "from-cyan-500/10 to-sky-500/10" },
  { icon: TrendingUp, title: "Financial Advisory", desc: "Strategic planning & wealth management", color: "from-rose-500/10 to-pink-500/10" },
];

const testimonials = [
  { name: "Rajesh Kumar", role: "Business Owner", text: "SMK & Co. has been instrumental in keeping our tax filings accurate and timely. Truly professional service!", stars: 5 },
  { name: "Priya Singh", role: "Startup Founder", text: "From company registration to GST compliance, they handled everything seamlessly. Highly recommended!", stars: 5 },
  { name: "Amit Verma", role: "Retailer", text: "Their financial advisory helped us save significantly on taxes. Great team with deep expertise.", stars: 4 },
];

const faqs = [
  { q: "What services does your CA firm offer?", a: "We offer a comprehensive range of services including taxation, GST compliance, audit & assurance, business registration, accounting & bookkeeping, and financial advisory." },
  { q: "Do you assist with GST registration and filing?", a: "Yes, we provide end-to-end GST services including registration, monthly/quarterly filing, annual returns, and GST audit." },
  { q: "Can you help with company incorporation?", a: "Absolutely. We assist with registering Private Limited Companies, LLPs, Partnerships, and other business structures." },
  { q: "What areas do you serve?", a: "We are based in Patna, Bihar and serve clients across India through our digital-first approach." },
];

const whyUs = [
  { icon: Users, title: "Expert Team", desc: "Qualified CAs with years of industry experience" },
  { icon: Award, title: "Trusted Service", desc: "Hundreds of satisfied clients across Bihar" },
  { icon: Clock, title: "Timely Delivery", desc: "We never miss deadlines — guaranteed" },
];

const stats = [
  { value: "500+", label: "Clients Served" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Compliance Rate" },
  { value: "24/7", label: "Support Available" },
];

function HomePage() {
  return (
    <>
      {/* Hero — Split layout with image */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.1_250/0.25),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.5_0.2_280/0.15),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 sm:py-24 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up text-center lg:text-left">
            <span className="mb-5 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-foreground/90 uppercase backdrop-blur-sm">
              Chartered Accountants
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Trusted CA Firm
              <span className="block mt-1 bg-gradient-to-r from-primary-foreground via-primary-foreground/90 to-primary-foreground/70 bg-clip-text text-transparent">
                in Bihar
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg lg:mx-0">
              Shubham M Kumar and Co. provides expert taxation, GST, audit, and business advisory services to individuals and businesses.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-7 py-3.5 text-sm font-bold text-primary shadow-xl shadow-black/20 transition-all hover:scale-105 hover:shadow-2xl"
              >
                Get Started <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-7 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur-sm transition-all hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
              >
                Our Services
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              {[
                "Tax Experts",
                "GST Certified",
                "10+ Years",
              ].map((tag) => (
                <div key={tag} className="flex items-center gap-1.5 text-xs font-medium text-primary-foreground/70">
                  <CheckCircle2 size={14} className="text-primary-foreground/60" />
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="animate-fade-in relative hidden lg:block">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
              <img
                src={heroTeam}
                alt="Shubham M Kumar and Co. professional team"
                className="h-auto w-full object-cover"
                width={1280}
                height={720}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero-start/40 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-4 -left-6 rounded-2xl bg-card/95 p-4 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                  <Users size={20} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-card-foreground">500+</div>
                  <div className="text-xs text-muted-foreground">Happy Clients</div>
                </div>
              </div>
            </div>
            {/* Another floating card */}
            <div className="absolute -right-4 top-8 rounded-2xl bg-card/95 p-4 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-600">
                  <Award size={20} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-card-foreground">100%</div>
                  <div className="text-xs text-muted-foreground">Compliance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-8 z-10 px-4">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-border/60 bg-card p-5 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">What We Do</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Services</h2>
            <p className="mt-3 text-muted-foreground">Comprehensive financial solutions for your business</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="relative">
                  <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3.5 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-card-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    Learn more <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet with Image */}
      <section className="bg-surface px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={aboutWorkspace}
                alt="Professional accounting workspace"
                className="h-auto w-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden rounded-2xl bg-primary p-6 text-center shadow-xl sm:block">
              <div className="text-3xl font-extrabold text-primary-foreground">10+</div>
              <div className="text-xs font-medium text-primary-foreground/80">Years of Excellence</div>
            </div>
          </div>
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">About Us</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About Our Firm</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Shubham M Kumar and Co. is a professionally managed Chartered Accountancy firm based in Patna, Bihar. We are committed to providing quality services in the areas of taxation, audit, GST, and business advisory.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              With a client-first approach and a team of qualified professionals, we ensure accuracy, compliance, and timely delivery for every engagement.
            </p>
            <ul className="mt-6 space-y-3">
              {["Expert Chartered Accountants", "Personalized Client Attention", "Timely & Accurate Delivery", "Pan-India Digital Services"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 size={13} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105"
            >
              Learn More <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">Why Us</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why Choose Us</h2>
          <p className="mt-3 text-muted-foreground">What sets us apart from the rest</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {whyUs.map((item) => (
              <div key={item.title} className="group flex flex-col items-center rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="rounded-2xl bg-primary/10 p-5 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon size={32} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-card-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">Testimonials</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What Our Clients Say</h2>
            <p className="mt-3 text-muted-foreground">Trusted by businesses across Bihar</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="group rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < t.stars ? "fill-yellow-400 text-yellow-400" : "text-border"} />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-border/40 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-card-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-3 text-muted-foreground">Common questions about our services</p>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-sm font-medium">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end px-4 py-20 text-center sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.6_0.12_260/0.2),transparent_70%)]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/15 backdrop-blur-sm">
            <Phone size={28} className="text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Let us handle your finances while you focus on growing your business.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-8 py-3.5 text-sm font-bold text-primary shadow-xl shadow-black/20 transition-all hover:scale-105"
            >
              Contact Us Today <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 py-3.5 text-sm font-bold text-primary-foreground transition-all hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
