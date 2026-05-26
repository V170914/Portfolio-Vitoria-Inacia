"use client";
import Image from "next/image";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const skills = [
  { cat:"Linguagens",     icon:"💻", items:[{n:"Java",p:80},{n:"HTML/CSS",p:70},{n:"SQL/MariaDB",p:65},{n:"TypeScript",p:45}] },
  { cat:"Frameworks",     icon:"⚙️", items:[{n:"Spring Boot",p:70},{n:"Next.js",p:55},{n:"React",p:55},{n:"Tailwind",p:60}] },
  { cat:"Ferramentas",    icon:"🛠️", items:[{n:"Git & GitHub",p:75},{n:"Postman",p:68},{n:"Claude AI",p:80},{n:"Salesforce",p:55}] },
];

const portfolioStack = [
  {n:"Next.js 14",d:"App Router"},
  {n:"TypeScript",d:"Tipagem estática"},
  {n:"Tailwind CSS",d:"Estilização"},
  {n:"GitHub API",d:"Integração pública"},
  {n:"Lucide React",d:"Ícones"},
  {n:"Vercel",d:"Deploy"},
  {n:"Playfair Display",d:"Fonte display"},
  {n:"Space Grotesk",d:"Fonte corpo"},
];

export default function Sobre() {
  return (
    <div style={{minHeight:"100vh",background:"#100b2e",paddingTop:96,paddingBottom:80,position:"relative",overflow:"hidden"}}>
      <div className="grid-bg"/>
      <div style={{position:"absolute",top:-100,right:-80,width:420,height:420,background:"radial-gradient(circle,rgba(70,20,180,.2),transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px"}}>

        <div className="page-enter" style={{marginBottom:48}}>
          <div className="sec-label" style={{marginBottom:12}}>// 01 sobre</div>
          <h1 className="page-title">Quem sou <em>eu?</em></h1>
          <div className="divider"/>
        </div>

        {/* Bio + photo */}
        <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:48,marginBottom:64,alignItems:"start"}} className="page-enter">
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:20}}>
            <div style={{width:200,height:200,borderRadius:16,overflow:"hidden",border:"1px solid rgba(124,58,237,.35)",boxShadow:"0 0 32px rgba(109,40,217,.25)"}}>
              <Image src="/vitoria.jpeg" alt="Vitória Inácia" width={200} height={200} style={{objectFit:"cover",objectPosition:"top",width:"100%",height:"100%"}}/>
            </div>
            <div className="card" style={{padding:"16px 20px",width:"100%",maxWidth:200}}>
              <p className="sec-label" style={{marginBottom:12}}>Contato</p>
              <a href="mailto:viandcode@gmail.com" style={{display:"flex",alignItems:"center",gap:6,color:"#c4b5fd",fontSize:11,textDecoration:"none",marginBottom:12}}>
                <Mail size={13} style={{color:"#7c3aed"}}/> viandcode@gmail.com
              </a>
              <div style={{display:"flex",gap:8}}>
                {[
                  {icon:<Github size={14}/>,href:"https://github.com/V170914"},
                  {icon:<Linkedin size={14}/>,href:"https://www.linkedin.com/in/vitoria-inacia-0a1086250"},
                  {icon:<Instagram size={14}/>,href:"https://instagram.com/viandcode"},
                ].map((s,i)=>(
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                    width:30,height:30,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                    background:"rgba(255,255,255,.04)",border:"1px solid rgba(124,58,237,.25)",
                    color:"rgba(196,181,253,.6)",textDecoration:"none",
                  }}>{s.icon}</a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p style={{fontSize:"0.9rem",color:"rgba(200,180,255,.75)",lineHeight:1.9,marginBottom:16}}>
              Me chamo <span style={{color:"white",fontWeight:500}}>Vitória Inácia Batista do Nascimento</span>, tenho 20 anos e sou
              Desenvolvedora Backend com foco em <span style={{color:"#c4b5fd",fontWeight:500}}>Java e Spring Boot</span>.
            </p>
            <p style={{fontSize:"0.9rem",color:"rgba(200,180,255,.75)",lineHeight:1.9,marginBottom:16}}>
              Atualmente curso o <span style={{color:"white",fontWeight:500}}>terceiro período de Sistemas para Internet</span> na
              Universidade Católica de Pernambuco (UNICAP) pelo programa <span style={{color:"#c4b5fd",fontWeight:500}}>Embarque Digital</span>,
              com foco em desenvolvimento Backend, banco de dados e arquitetura de sistemas.
            </p>
            <p style={{fontSize:"0.9rem",color:"rgba(200,180,255,.75)",lineHeight:1.9,marginBottom:16}}>
              Tenho experiência como <span style={{color:"white",fontWeight:500}}>estagiária de T.I na DAPAC-UNICAP</span> e como
              <span style={{color:"white",fontWeight:500}}> Jovem Aprendiz na LogPlace</span>. Participei de dois projetos apresentados na
              <span style={{color:"#c4b5fd",fontWeight:500}}> Porto Digital</span> e um projeto para a empresa
              <span style={{color:"#c4b5fd",fontWeight:500}}> Beyond</span>.
            </p>
            <p style={{fontSize:"0.9rem",color:"rgba(200,180,255,.75)",lineHeight:1.9}}>
              Estou aprofundando conhecimentos em <span style={{color:"white",fontWeight:500}}>arquitetura backend</span> e
              <span style={{color:"white",fontWeight:500}}> TypeScript</span>, sempre buscando escrever código organizado,
              eficiente e bem estruturado.
            </p>
          </div>
        </div>

        {/* Skills */}
        <div style={{marginBottom:64}} className="page-enter">
          <div className="sec-label" style={{marginBottom:8}}>// habilidades</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",color:"white",marginBottom:28}}>Stack <em style={{color:"#a78bfa"}}>técnica</em></h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {skills.map(g=>(
              <div key={g.cat} className="card" style={{padding:20}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:18}}>
                  <span style={{fontSize:18}}>{g.icon}</span>
                  <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"white"}}>{g.cat}</span>
                </div>
                {g.items.map(item=>(
                  <div key={item.n} style={{marginBottom:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#c4b5fd"}}>{item.n}</span>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(159,122,234,.6)"}}>{item.p}%</span>
                    </div>
                    <div className="prog-track"><div className="prog-fill" style={{width:`${item.p}%`}}/></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Stack do portfólio */}
        <div className="page-enter">
          <div className="sec-label" style={{marginBottom:8}}>// stack deste portfólio</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",color:"white",marginBottom:28}}>Como este site foi <em style={{color:"#a78bfa"}}>construído</em></h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
            {portfolioStack.map(t=>(
              <div key={t.n} className="card" style={{padding:"14px 16px"}}>
                <p style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"#c4b5fd",marginBottom:4}}>{t.n}</p>
                <p style={{fontSize:11,color:"rgba(159,122,234,.55)"}}>{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
