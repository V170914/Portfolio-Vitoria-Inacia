"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, Linkedin, Instagram, Mail, ArrowRight } from "lucide-react";

const stacks = [
  { id:"java",    label:"Java",       dot:"#f89820", level:80, lvlLabel:"Intermediário" },
  { id:"spring",  label:"Spring Boot",dot:"#6db33f", level:70, lvlLabel:"Em evolução" },
  { id:"api",     label:"APIs REST",  dot:"#a78bfa", level:72, lvlLabel:"Intermediário" },
  { id:"git",     label:"Git & GitHub",dot:"#f05033",level:75, lvlLabel:"Intermediário" },
  { id:"db",      label:"MariaDB",    dot:"#00758f", level:65, lvlLabel:"Básico-Inter." },
];

const ArrowSVG = () => (
  <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:6}} viewBox="0 0 340 380" fill="none">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M2 1L8 5L2 9" fill="none" stroke="#9f7aea" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </marker>
    </defs>
    <path d="M 52 80 Q 95 78 122 132" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="4 2.5" markerEnd="url(#arr)" opacity="0.8"/>
    <path d="M 52 192 Q 95 192 120 192" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="4 2.5" markerEnd="url(#arr)" opacity="0.8"/>
    <path d="M 52 295 Q 95 295 122 252" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="4 2.5" markerEnd="url(#arr)" opacity="0.8"/>
    <path d="M 288 80 Q 245 78 218 132" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="4 2.5" markerEnd="url(#arr)" opacity="0.8"/>
    <path d="M 288 295 Q 245 295 218 252" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="4 2.5" markerEnd="url(#arr)" opacity="0.8"/>
  </svg>
);

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [active, setActive]   = useState<string|null>(null);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const toggle = (id: string) => setActive(prev => prev === id ? null : id);

  const left3  = stacks.slice(0, 3);
  const right2 = stacks.slice(3, 5);

  const chipPos: Record<string,(n:number)=>{top:string,left?:string,right?:string,tipLeft?:string,tipRight?:string}> = {
    left:  (n) => ({ top:`${60 + n*110}px`, left:"0px",   tipLeft:"88px" }),
    right: (n) => ({ top:`${60 + n*210}px`, right:"0px",  tipRight:"88px" }),
  };

  return (
    <div style={{minHeight:"100vh",background:"#100b2e",display:"flex",flexDirection:"column",position:"relative",overflow:"hidden"}}>
      <div className="grid-bg"/>
      <div style={{position:"absolute",top:-120,left:-80,width:400,height:400,background:"radial-gradient(circle,rgba(70,20,180,.38),transparent 68%)",borderRadius:"50%",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-80,right:80,width:300,height:300,background:"radial-gradient(circle,rgba(100,50,200,.15),transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

      <section style={{flex:1,display:"flex",alignItems:"center",maxWidth:1100,margin:"0 auto",padding:"100px 28px 40px",width:"100%"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:40,alignItems:"center",width:"100%"}}>

          {/* TEXT */}
          <div style={{opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(24px)",transition:"opacity .7s ease, transform .7s ease"}}>
            <div className="sec-label" style={{marginBottom:20}}>Desenvolvedora Backend</div>

            <div style={{marginBottom:14}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(3rem,5.5vw,4.2rem)",fontWeight:400,color:"white",lineHeight:1,letterSpacing:"-1px"}}>Vitória</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(3rem,5.5vw,4.2rem)",fontWeight:700,fontStyle:"italic",color:"#a78bfa",lineHeight:1,letterSpacing:"-1px"}}>Inácia.</div>
            </div>

            <p style={{fontSize:"0.88rem",color:"rgba(200,180,255,.5)",lineHeight:1.85,maxWidth:340,marginBottom:24,fontFamily:"'Space Grotesk',sans-serif"}}>
              Construindo <span style={{color:"rgba(220,200,255,.9)",fontWeight:500}}>soluções estruturadas</span> para o seu negócio —<br/>
              APIs, sistemas e arquitetura backend com Java.
            </p>

            <div style={{display:"flex",gap:10,marginBottom:28}}>
              <Link href="/projetos" className="btn-p">Ver projetos <ArrowRight size={14}/></Link>
              <a href="mailto:viandcode@gmail.com" className="btn-g"><Mail size={13}/> Contato</a>
            </div>

            <div style={{display:"flex",gap:10}}>
              {[
                {icon:<Github size={16}/>,   href:"https://github.com/V170914"},
                {icon:<Linkedin size={16}/>, href:"https://www.linkedin.com/in/vitoria-inacia-0a1086250"},
                {icon:<Instagram size={16}/>,href:"https://instagram.com/viandcode"},
              ].map((s,i)=>(
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                  background:"rgba(255,255,255,.04)",border:"1px solid rgba(124,58,237,.25)",
                  color:"rgba(196,181,253,.6)",textDecoration:"none",transition:"all .2s",
                }}>{s.icon}</a>
              ))}
            </div>
          </div>

          {/* PHOTO + STACKS */}
          <div style={{position:"relative",height:380,opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(24px)",transition:"opacity .7s ease .15s, transform .7s ease .15s"}}>
            <ArrowSVG/>

            {/* Left chips */}
            {left3.map((s,i)=>{
              const pos = {top:`${60+i*110}px`,left:"0px"};
              return (
                <div key={s.id}>
                  <button onClick={()=>toggle(s.id)} style={{
                    position:"absolute",...pos,
                    display:"flex",alignItems:"center",gap:5,padding:"5px 10px",borderRadius:8,
                    background:active===s.id?"rgba(124,58,237,.3)":"rgba(12,7,38,.9)",
                    border:`1px solid ${active===s.id?"#a78bfa":"rgba(139,92,246,.4)"}`,
                    backdropFilter:"blur(8px)",zIndex:10,transition:"all .2s",whiteSpace:"nowrap",
                  }}>
                    <span style={{width:7,height:7,borderRadius:"50%",background:s.dot,flexShrink:0,display:"block"}}/>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"#c4b5fd"}}>{s.label}</span>
                  </button>
                  {active===s.id&&(
                    <div style={{
                      position:"absolute",top:`${38+i*110}px`,left:88,zIndex:20,
                      background:"#1a0d42",border:"1px solid rgba(139,92,246,.45)",
                      borderRadius:10,padding:"10px 14px",width:148,boxShadow:"0 8px 24px rgba(0,0,0,.4)",
                    }}>
                      <div style={{fontSize:11,fontWeight:600,color:"#e9d5ff",marginBottom:7,fontFamily:"'Space Grotesk',sans-serif"}}>{s.label}</div>
                      <div className="prog-track" style={{marginBottom:5}}><div className="prog-fill" style={{width:`${s.level}%`}}/></div>
                      <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Space Mono',monospace",fontSize:9,color:"#9f7aea"}}>
                        <span>{s.lvlLabel}</span><span>{s.level}%</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Photo */}
            <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:5}}>
              <div style={{position:"absolute",inset:-14,borderRadius:"50%",border:"1px solid rgba(124,58,237,.2)",animation:"spin 25s linear infinite"}}/>
              <div style={{position:"absolute",inset:-7,borderRadius:"50%",border:"1px dashed rgba(167,139,250,.13)",animation:"spin 18s linear infinite reverse"}}/>
              <div style={{width:180,height:180,borderRadius:"50%",overflow:"hidden",border:"2px solid rgba(124,58,237,.45)",boxShadow:"0 0 40px rgba(109,40,217,.35)",position:"relative",zIndex:1}}>
                <Image src="/vitoria.jpeg" alt="Vitória Inácia" width={180} height={180} style={{objectFit:"cover",objectPosition:"top center",width:"100%",height:"100%"}} priority/>
              </div>
            </div>

            {/* Right chips */}
            {right2.map((s,i)=>{
              const pos = {top:`${60+i*210}px`,right:"0px"};
              return (
                <div key={s.id}>
                  <button onClick={()=>toggle(s.id)} style={{
                    position:"absolute",...pos,
                    display:"flex",alignItems:"center",gap:5,padding:"5px 10px",borderRadius:8,
                    background:active===s.id?"rgba(124,58,237,.3)":"rgba(12,7,38,.9)",
                    border:`1px solid ${active===s.id?"#a78bfa":"rgba(139,92,246,.4)"}`,
                    backdropFilter:"blur(8px)",zIndex:10,transition:"all .2s",whiteSpace:"nowrap",
                  }}>
                    <span style={{width:7,height:7,borderRadius:"50%",background:s.dot,flexShrink:0,display:"block"}}/>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"#c4b5fd"}}>{s.label}</span>
                  </button>
                  {active===s.id&&(
                    <div style={{
                      position:"absolute",top:`${38+i*210}px`,right:88,zIndex:20,
                      background:"#1a0d42",border:"1px solid rgba(139,92,246,.45)",
                      borderRadius:10,padding:"10px 14px",width:148,boxShadow:"0 8px 24px rgba(0,0,0,.4)",
                    }}>
                      <div style={{fontSize:11,fontWeight:600,color:"#e9d5ff",marginBottom:7,fontFamily:"'Space Grotesk',sans-serif"}}>{s.label}</div>
                      <div className="prog-track" style={{marginBottom:5}}><div className="prog-fill" style={{width:`${s.level}%`}}/></div>
                      <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Space Mono',monospace",fontSize:9,color:"#9f7aea"}}>
                        <span>{s.lvlLabel}</span><span>{s.level}%</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{borderTop:"1px solid rgba(255,255,255,.04)",padding:"14px 28px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:32}}>
          {[
            {v:"20 anos",l:"Desenvolvedora"},
            {v:"Java",   l:"Stack principal"},
            {v:"UNICAP", l:"3º período"},
            {v:"2+",     l:"Experiências"},
            {v:"Porto Digital",l:"2 projetos apresentados"},
          ].map(s=>(
            <div key={s.l} style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:"#a78bfa"}}>{s.v}</span>
              <span style={{fontSize:11,color:"rgba(255,255,255,.22)",fontFamily:"'Space Grotesk',sans-serif"}}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
