"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [{href:"/services",label:"Services"},{href:"/about",label:"About"},{href:"/contact",label:"Contact"}];
export default function Header() {
  const [open,setOpen]=useState(false);
  return <header className="site-header"><div className="nav-wrap container">
    <Link href="/" className="brand" aria-label="Solensa Enterprise home"><span className="brand-mark">S</span><span>SOLENSA<span className="brand-light"> ENTERPRISE</span></span></Link>
    <nav className={open?"nav-links open":"nav-links"}>{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}<Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={16}/></Link></nav>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button>
  </div></header>;
}