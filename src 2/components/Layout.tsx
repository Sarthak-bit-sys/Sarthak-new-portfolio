import React, { useEffect, useState } from "react";
import { Instagram, Facebook, Linkedin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-accent selection:text-white">
      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 transition-all duration-300 md:px-16 ${
          isScrolled || pathname !== '/' ? "bg-brand-bg/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent"
        }`}
      >
        <Link to="/" className="font-display text-2xl font-extrabold tracking-widest text-white">
          AARØNN<span className="text-brand-accent">.</span>
        </Link>
        <ul className="hidden md:flex gap-11 items-center">
          <li>
            <Link to="/" className="text-xs uppercase tracking-widest text-brand-muted hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <a href="/#about-me" className="text-xs uppercase tracking-widest text-brand-muted hover:text-white transition-colors">
              About Me
            </a>
          </li>
          <li>
            <a href="/#my-works" className="text-xs uppercase tracking-widest text-brand-muted hover:text-white transition-colors">
              My Works
            </a>
          </li>
        </ul>
        <a href="#contact" className="btn-contact">
          Contact
        </a>
      </nav>

      <main>{children}</main>

      {/* FOOTER */}
      <footer className="py-16 md:py-24 px-6 md:px-16 border-t border-brand-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
          <div>
            <div className="font-display text-2xl font-extrabold tracking-widest text-white mb-4">
              AARØNN<span className="text-brand-accent">.</span>
            </div>
          </div>
          <div className="text-brand-muted text-sm leading-relaxed space-y-1">
            <p>Street Avenue 21, CA</p>
            <p>0-8-00-888-000</p>
          </div>
          <div className="space-y-4">
            <div className="text-white font-medium">+9 0283353</div>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 bg-brand-surface border border-brand-border rounded flex items-center justify-center text-brand-muted hover:text-brand-accent hover:border-brand-accent transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-brand-border mt-16 pt-8 text-center text-xs text-brand-muted uppercase tracking-widest">
          © 2026. Aaronn. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
