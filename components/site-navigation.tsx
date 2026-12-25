"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Sun, Moon, ExternalLink } from "lucide-react";

const sections = ["About", "Projects", "Journey", "Certificates", "Contact"];

export default function SiteNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("my-portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const next = saved === "light" || saved === "dark" ? saved : prefersLight ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("my-portfolio-theme", next);
  };

  const sectionHref = (name: string) => pathname === "/" ? `#${name.toLowerCase()}` : `/#${name.toLowerCase()}`;
  const returnHome = () => { if (pathname !== "/") document.documentElement.dataset.returningHome = "true"; setMenuOpen(false); };

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Mohammad Yasin home" onClick={returnHome}>
        <span className="brand-mark">Y<span>.</span></span>
        <span className="brand-name">MOHAMMAD YASIN<small>DEVELOPER / BUILDER</small></span>
      </Link>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} id="primary-navigation" aria-label="Main navigation">
        {sections.map((name, index) => (
          <a key={name} style={{ "--nav-index": index } as React.CSSProperties} href={sectionHref(name)} onClick={returnHome}>
            <span>0{index + 1}</span>{name}
          </a>
        ))}
        <Link className="cv-nav-link" href="/cv" onClick={() => setMenuOpen(false)}><span>06</span>CV <ArrowUpRight size={13} /></Link>
        <a className="mobile-nav-link" href="https://github.com/md-yasin-code" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
          GITHUB <ExternalLink size={13} />
        </a>
      </nav>
      <div className="header-tools">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}<span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
        </button>
        <a className="header-cta" href={sectionHref("Contact")} onClick={returnHome}>LET’S TALK <ArrowUpRight size={14} /></a>
      </div>
      <button className={menuOpen ? "menu-toggle is-open" : "menu-toggle"} type="button" aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
        <span /><span />
      </button>
    </header>
  );
}
