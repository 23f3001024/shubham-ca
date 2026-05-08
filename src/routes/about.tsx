import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, Heart, ShieldCheck, Lightbulb, Handshake, ArrowRight, CheckCircle2, Users, Award, Clock } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Shubham M Kumar and Co. | Chartered Accountants Bihar" },
      { name: "description", content: "Established in 2014, Shubham M Kumar and Co. is a professionally managed CA firm in Patna, Bihar with 500+ clients and 10+ years of excellence in taxation, audit, and advisory." },
      { property: "og:title", content: "About Us — Shubham M Kumar and Co." },
      { property: "og:description", content: "Learn about our vision, mission, core values, and 10+ years of Chartered Accountancy excellence in Bihar." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://smkandco.com/about" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: "about SMK and Co, chartered accountant Patna, CA firm Bihar, accounting firm history" },
    ],
    links: [
      { rel: "canonical", href: "https://smkandco.com/about" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: ShieldCheck, title: "Integrity", desc: "We uphold the highest ethical standards in every engagement." },
  { icon: Lightbulb, title: "Excellence", desc: "Continuous learning and delivering quality outcomes." },
  { icon: Handshake, title: "Client Focus", desc: "Your success is our priority — always." },
  { icon: Heart, title: "Trust", desc: "We build lasting relationships based on transparency." },
];

const milestones = [
  { year: "2014", title: "Firm Established", desc: "Founded in Patna with a vision to deliver excellence" },
  { year: "2017", title: "100+ Clients", desc: "Expanded services across Bihar and beyond" },
  { year: "2020", title: "Digital Transformation", desc: "Launched online services for pan-India reach" },
  { year: "2024", title: "500+ Clients", desc: "Trusted by businesses of all sizes" },
];

function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end px-4 py-20 text-center sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.1_250/0.25),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl animate-fade-up">
          <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-foreground/90 uppercase backdrop-blur-sm">
            Who We Are
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">About Our Firm</h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Dedicated to empowering businesses with reliable financial services since 2014
          </p>
        </div>
      </section>

      {/* Introduction with Image */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">Our Story</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Shubham M Kumar and Co.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Established with a vision to provide top-notch financial and advisory services, Shubham M Kumar and Co. is a professionally managed Chartered Accountancy firm based in Patna, Bihar.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We pride ourselves on our commitment to quality, accuracy, and client satisfaction. Our team of qualified Chartered Accountants brings years of experience across diverse industries.
            </p>
            <ul className="mt-6 space-y-3">
              {["Expert Chartered Accountants", "Personalized Client Attention", "Pan-India Digital Services"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 size={13} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105"
            >
              Get in Touch <ArrowRight size={14} />
            </Link>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={aboutTeam}
                alt="Professional CA team in meeting"
                className="h-auto w-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-primary p-5 text-center shadow-xl sm:block">
              <div className="text-2xl font-extrabold text-primary-foreground">10+</div>
              <div className="text-xs font-medium text-primary-foreground/80">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-surface px-4 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Users, value: "500+", label: "Happy Clients" },
            { icon: Award, value: "10+", label: "Years Experience" },
            { icon: CheckCircle2, value: "100%", label: "Compliance Rate" },
            { icon: Clock, value: "24/7", label: "Support" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-3 rounded-xl bg-primary/10 p-3 text-primary">
                <s.icon size={22} />
              </div>
              <div className="text-2xl font-extrabold text-primary">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="group rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Eye size={28} />
            </div>
            <h3 className="text-xl font-bold text-card-foreground">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To be the most trusted and preferred Chartered Accountancy firm in Bihar, recognized for delivering excellence and value to our clients.
            </p>
          </div>
          <div className="group rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Target size={28} />
            </div>
            <h3 className="text-xl font-bold text-card-foreground">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To provide accurate, timely, and cost-effective financial services while maintaining the highest standards of professional ethics and integrity.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">Our Journey</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Key Milestones</h2>
          </div>
          <div className="mt-12 space-y-6">
            {milestones.map((m, i) => (
              <div key={m.year} className="group flex gap-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground shadow-md">
                  {m.year}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-card-foreground">{m.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">What Drives Us</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Core Values</h2>
          <p className="mt-3 text-muted-foreground">The principles that guide everything we do</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <v.icon size={24} />
                </div>
                <h3 className="text-base font-semibold text-card-foreground">{v.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end px-4 py-16 text-center sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.6_0.12_260/0.2),transparent_70%)]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Let's Work Together</h2>
          <p className="mt-4 text-primary-foreground/80">Partner with a firm that puts your success first.</p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-8 py-3.5 text-sm font-bold text-primary shadow-xl transition-all hover:scale-105"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
