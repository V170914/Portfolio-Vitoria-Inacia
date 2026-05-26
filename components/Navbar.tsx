"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/",                         label: "Home" },
  { href: "/sobre",                    label: "Sobre" },
  { href: "/experiencia-academica",    label: "Acadêmica" },
  { href: "/experiencia-profissional", label: "Profissional" },
  { href: "/projetos",                 label: "Projetos" },
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:50,transition:"all .4s",
      padding: scrolled?"10px 0":"18px 0",
      background: scrolled?"rgba(16,11,46,0.93)":"transparent",
      backdropFilter: scrolled?"blur(16px)":"none",
      borderBottom: scrolled?"1px solid rgba(124,58,237,0.15)":"none",
    }}>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <Link href="/" style={{display:"flex",alignItems:"center",gap:8,textDecoration:"none"}}>
          <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#7c3aed,#a78bfa)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:14,color:"white"}}>V.</div>
          <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"#c4b5fd"}}>Vitória<span style={{color:"#7c3aed"}}>.</span></span>
        </Link>
        <div style={{display:"flex",gap:2}} className="hm">
          {links.map(l=>(
            <Link key={l.href} href={l.href} style={{
              padding:"6px 14px",borderRadius:8,fontSize:13,
              fontFamily:"'Space Grotesk',sans-serif",fontWeight:500,textDecoration:"none",transition:"all .2s",
              color:path===l.href?"white":"rgba(196,181,253,0.6)",
              background:path===l.href?"rgba(124,58,237,0.2)":"transparent",
            }}>{l.label}</Link>
          ))}
        </div>
        <a href="mailto:viandcode@gmail.com" className="hm" style={{
          padding:"7px 18px",borderRadius:999,fontSize:12,fontWeight:600,
          fontFamily:"'Space Grotesk',sans-serif",textDecoration:"none",
          background:"#7c3aed",color:"white",
        }}>Contato</a>
        <button onClick={()=>setOpen(!open)} className="sm" style={{background:"none",border:"none",color:"#a78bfa"}}>
          {open?<X size={22}/>:<Menu size={22}/>}
        </button>
      </div>
      {open&&(
        <div style={{margin:"8px 16px",background:"rgba(22,14,56,0.97)",border:"1px solid rgba(124,58,237,0.2)",borderRadius:14,padding:12,display:"flex",flexDirection:"column",gap:4}}>
          {links.map(l=>(
            <Link key={l.href} href={l.href} onClick={()=>setOpen(false)} style={{
              padding:"10px 14px",borderRadius:10,fontSize:13,
              fontFamily:"'Space Grotesk',sans-serif",textDecoration:"none",
              color:path===l.href?"white":"rgba(196,181,253,0.65)",
              background:path===l.href?"rgba(124,58,237,0.2)":"transparent",
            }}>{l.label}</Link>
          ))}
        </div>
      )}
      <style>{`
        @media(max-width:768px){.hm{display:none!important}.sm{display:flex!important}}
        @media(min-width:769px){.sm{display:none!important}.hm{display:flex!important}}
      `}</style>
    </nav>
  );
}
