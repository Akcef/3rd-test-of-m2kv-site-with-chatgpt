import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import m2kLogo from "@/assets/m2k-logo.png";

const Footer = () =>
<footer className="border-t bg-secondary/50">
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2">
            <img src={m2kLogo} alt="m2k Ventures" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl font-bold tracking-tight">
              m2k<span className="text-primary">ventures</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Empowering businesses through cutting-edge technology solutions and expert IT consulting.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["About", "Services", "Blog", "Contact"].map((l) =>
          <li key={l}>
                <Link to={`/${l.toLowerCase()}`} className="hover:text-primary transition-colors">{l}</Link>
              </li>
          )}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["Web & App Development", "Cloud & Infrastructure", "Cybersecurity", "IT Consulting"].map((s) =>
          <li key={s}>{s}</li>
          )}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> contact@m2kv.co.uk</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> + 44 7456 623633</li>
            
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} m2k Ventures LLP. All rights reserved.
      </div>
    </div>
  </footer>;


export default Footer;