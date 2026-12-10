"use client";

import { Code2, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/theme-toggle";

const Linkedin = (props: { size?: number }) => { void props; return <span className="text-icon">in</span>; };
const Github = Code2;

const links = ["about", "skills", "experience", "projects", "education", "certification", "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-25% 0px -65%" });
    links.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  return <header className="site-header"><nav className="nav-shell" aria-label="Primary navigation"><a href="#about" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">A</span><span>{profile.firstName}</span></a><div className={`nav-links ${open ? "is-open" : ""}`}>{links.map((link) => <a key={link} href={`#${link}`} className={active === link ? "active" : ""} onClick={() => setOpen(false)}>{link === "about" ? "About Me" : link[0].toUpperCase() + link.slice(1)}</a>)}<div className="nav-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><ThemeToggle /></div></div><div className="nav-actions"><ThemeToggle /><button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button></div></nav></header>;
}
