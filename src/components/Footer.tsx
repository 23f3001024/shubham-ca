import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-primary">SMK & Co.</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Shubham M Kumar and Co. — Your trusted Chartered Accountant firm in Bihar.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <Link to="/about" className="hover:text-primary transition-colors">About</Link>
              <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Services</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Taxation</span>
              <span>GST Services</span>
              <span>Audit & Assurance</span>
              <span>Business Registration</span>
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Patna, Bihar 800001</span>
              <span>+91 8804019484</span>
              <span>info@smkandco.com</span>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border/40 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Shubham M Kumar and Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
