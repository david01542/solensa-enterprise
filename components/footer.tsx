import Link from "next/link";
import { ArrowUpRight, Linkedin, Instagram } from "lucide-react";
export default function Footer(){return <footer className="footer"><div className="container footer-main">
  <div className="footer-brand"><Link href="/" className="brand"><span className="brand-mark">S</span><span>SOLENSA<span className="brand-light"> ENTERPRISE</span></span></Link><p>Building useful technology for a world that never stands still.</p><Link href="/contact" className="text-link">Start a conversation <ArrowUpRight size={15}/></Link></div>
  <div><p className="footer-label">Explore</p><Link href="/services">Services</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div>
  <div><p className="footer-label">Information</p><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link></div>
  <div><p className="footer-label">Get in touch</p><a href="mailto:hello@solensaenterprise.com">hello@solensaenterprise.com</a><span>Pakistan · Working worldwide</span></div>
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Solensa Enterprise. All rights reserved.</span><span>Ideas into impact.</span></div></footer>}