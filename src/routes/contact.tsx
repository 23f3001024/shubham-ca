import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import contactOffice from "@/assets/contact-office.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Shubham M Kumar and Co. | CA Firm Patna Bihar" },
      { name: "description", content: "Contact Shubham M Kumar and Co. in Patna, Bihar. Call +91 8804019484 or email info@smkandco.com. Mon-Sat 10 AM – 7 PM. Free consultation available." },
      { property: "og:title", content: "Contact Us — Shubham M Kumar and Co." },
      { property: "og:description", content: "Reach out to our CA firm in Patna, Bihar for expert taxation, GST, and audit services. Free consultation available." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://smkandco.com/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: "contact CA Patna, chartered accountant Bihar contact, SMK and Co phone, CA firm email" },
    ],
    links: [
      { rel: "canonical", href: "https://smkandco.com/contact" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "AccountingService",
            "name": "Shubham M Kumar and Co.",
            "telephone": "+918804019484",
            "email": "info@smkandco.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Main Road",
              "addressLocality": "Patna",
              "addressRegion": "Bihar",
              "postalCode": "800001",
              "addressCountry": "IN"
            }
          }
        }),
      },
    ],
  }),
  component: ContactPage,
});

const contactInfo = [
  { icon: MapPin, label: "Visit Us", value: "Main Road, Patna, Bihar 800001, India", color: "bg-blue-500/10 text-blue-600" },
  { icon: Phone, label: "Call Us", value: "+91 8804019484", color: "bg-emerald-500/10 text-emerald-600" },
  { icon: Mail, label: "Email Us", value: "info@smkandco.com", color: "bg-violet-500/10 text-violet-600" },
  { icon: Clock, label: "Working Hours", value: "Mon – Sat: 10 AM – 7 PM", color: "bg-amber-500/10 text-amber-600" },
];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hero-start to-hero-end px-4 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.1_250/0.25),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl animate-fade-up text-center">
          <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-foreground/90 uppercase backdrop-blur-sm">
            Get in Touch
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            We'd love to hear from you — reach out and let's grow together
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-10 z-10 px-4" aria-label="Contact information">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 xs:grid-cols-2 sm:grid-cols-4">
          {contactInfo.map((item) => (
            <div key={item.label} className="flex flex-col items-center rounded-2xl border border-border/60 bg-card p-4 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5">
              <div className={`mb-3 rounded-xl p-3 ${item.color}`}>
                <item.icon size={20} />
              </div>
              <div className="text-xs font-semibold text-foreground">{item.label}</div>
              <div className="mt-1 text-xs text-muted-foreground">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Image */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                <MessageCircle size={22} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-card-foreground">Send us a Message</h2>
                <p className="text-sm text-muted-foreground">Fill out the form and we'll get back to you shortly.</p>
              </div>
            </div>

            {submitted ? (
              <div className="rounded-xl bg-primary/10 p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                  <Send size={24} />
                </div>
                <p className="text-lg font-semibold text-primary">Thank you! Message received.</p>
                <p className="mt-2 text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Phone</label>
                    <input
                      type="tel"
                      placeholder="Your phone"
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Subject</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your requirement…"
                    className="w-full resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <Button type="submit" className="w-full rounded-xl py-2.5">
                  <Send size={16} className="mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Right column: Image + Map */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={contactOffice}
                alt="Our professional office"
                className="h-56 w-full object-cover sm:h-64"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-border/60 shadow-sm">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.39827498773!2d85.0502!3d25.6093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58dce6732867%3A0x4059f39a1ac82f06!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
