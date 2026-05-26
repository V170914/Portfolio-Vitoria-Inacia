"use client";
import { useEffect, useState } from "react";
import { Github, ExternalLink, Star, GitFork, RefreshCw } from "lucide-react";

interface Repo { id:number; name:string; description:string|null; html_url:string; language:string|null; stargazers_count:number; forks_count:number; fork:boolean; }

const langColor: Record<string,string> = { Java:"#f89820", TypeScript:"#3178c6", JavaScript:"#f7df1e", HTML:"#e34c26", CSS:"#563d7c" };

const featured = [
  { name:"MedPe+", icon:"🏥", desc:"Selecionado para o Coday na Porto Digital — ODS de Saúde e Bem-Estar com IA. Apresentado para a empresa Beyond como Residência Tecnológica.", tags:["IA","Frontend","ODS Saúde","Porto Digital"], event:"Coday · Porto Digital" },
  { name:"Caritas", icon:"💜", desc:"Demoday na Porto Digital com foco em ODS de Saúde e Bem-Estar. Prototipação do zero com Figma e Canva.", tags:["Figma","Prototipação","Canva","ODS Saúde"], event:"Demoday · Porto Digital" },
  { name:"API de Cadastro", icon:"☕", desc:"API RESTful de cadastro com Java e Spring Boot. Controllers, services, repositórios JPA e boas práticas de arquitetura backend.", tags:["Java","Spring Boot","REST API","JPA"], event:"Projeto próprio" },
];

export default function Projetos() {
  const [repos, setRepos]     = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string|null>(null);
  const [filter, setFilter]   = useState("Todos");

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const r = await fetch("https://api.github.com/users/V170914/repos?sort=updated&per_page=20");
      if (!r.ok) throw new Error();
      const d: Repo[] = await r.json();
      setRepos(d.filter(x=>!x.fork));
    } catch { setError("Não foi possível carregar os repositórios."); }
    finally { setLoading(false); }
  };

  useEffect(()=>{ load(); },[]);

  const langs = ["Todos",...Array.from(new Set(repos.map(r=>r.language).filter(Boolean) as string[]))];
  const filtered = filter==="Todos" ? repos : repos.filter(r=>r.language===filter);

  return (
    <div style={{minHeight:"100vh",background:"#100b2e",paddingTop:96,paddingBottom:80,position:"relative",overflow:"hidden"}}>
      <div className="grid-bg"/>
      <div style={{position:"absolute",top:-60,left:"50%",transform:"translateX(-50%)",width:500,height:250,background:"radial-gradient(ellipse,rgba(109,40,217,.12),transparent 70%)",filter:"blur(40px)",pointerEvents:"none"}}/>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px"}}>
        <div className="page-enter" style={{marginBottom:56}}>
          <div className="sec-label" style={{marginBottom:12}}>// 04 portfólio</div>
          <h1 className="page-title">Projetos <em>Desenvolvidos</em></h1>
          <div className="divider"/>
          <p style={{fontSize:"0.88rem",color:"rgba(200,180,255,.5)",maxWidth:480}}>Soluções construídas com dedicação, organizadas por tecnologia e propósito.</p>
        </div>

        <div style={{marginBottom:56}} className="page-enter">
          <div className="sec-label" style={{marginBottom:20}}>// destaques</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
            {featured.map((p,i)=>(
              <div key={i} className="card-accent" style={{padding:22,borderRadius:16}}>
                <div style={{fontSize:28,marginBottom:10}}>{p.icon}</div>
                <p style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"#7c3aed",letterSpacing:"0.1em",marginBottom:6}}>{p.event}</p>
                <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.05rem",color:"white",marginBottom:8}}>{p.name}</h3>
                <p style={{fontSize:"0.82rem",color:"rgba(200,180,255,.65)",lineHeight:1.75,marginBottom:14}}>{p.desc}</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{p.tags.map(t=><span key={t} className="chip">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="page-enter">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:16}}>
            <div className="sec-label">// repositórios github</div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"rgba(124,58,237,.7)",padding:"3px 10px",borderRadius:999,border:"1px solid rgba(124,58,237,.25)"}}>⚡ GitHub REST API</span>
              <button onClick={load} style={{display:"flex",alignItems:"center",gap:5,fontFamily:"'Space Mono',monospace",fontSize:10,color:"#a78bfa",background:"rgba(124,58,237,.1)",border:"1px solid rgba(124,58,237,.25)",borderRadius:999,padding:"5px 12px"}}>
                <RefreshCw size={11}/>Atualizar
              </button>
            </div>
          </div>

          {!loading&&!error&&(
            <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
              {langs.map(l=>(
                <button key={l} onClick={()=>setFilter(l)} className="chip" style={{
                  background:filter===l?"rgba(124,58,237,.3)":"rgba(124,58,237,.1)",
                  borderColor:filter===l?"rgba(167,139,250,.6)":"rgba(124,58,237,.28)",
                  color:filter===l?"white":"#c4b5fd",
                }}>{l}</button>
              ))}
            </div>
          )}

          {loading&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>{Array.from({length:6}).map((_,i)=><div key={i} style={{height:110,borderRadius:12,background:"rgba(124,58,237,.06)"}}/>)}</div>}
          {error&&<div className="card" style={{padding:24,textAlign:"center"}}><p style={{color:"rgba(200,180,255,.6)",fontSize:13,marginBottom:10}}>{error}</p><a href="https://github.com/V170914" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,color:"#a78bfa",textDecoration:"none",fontSize:13}}><Github size={14}/>Ver perfil no GitHub</a></div>}

          {!loading&&!error&&(
            <>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
                {filtered.map(r=>(
                  <div key={r.id} className="card" style={{padding:16,borderRadius:12,display:"flex",flexDirection:"column"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#c4b5fd",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flex:1}}>{r.name}</span>
                      <a href={r.html_url} target="_blank" rel="noopener noreferrer" style={{color:"rgba(159,122,234,.6)",marginLeft:8}}><Github size={14}/></a>
                    </div>
                    <p style={{fontSize:11,color:"rgba(200,180,255,.5)",lineHeight:1.6,flex:1,marginBottom:12}}>{r.description||"Sem descrição."}</p>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      {r.language&&<div style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:7,height:7,borderRadius:"50%",background:langColor[r.language]||"#a78bfa",display:"block"}}/><span style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"rgba(200,180,255,.45)"}}>{r.language}</span></div>}
                      <div style={{display:"flex",gap:8,color:"rgba(159,122,234,.4)",fontSize:10}}><span style={{display:"flex",alignItems:"center",gap:3}}><Star size={10}/>{r.stargazers_count}</span><span style={{display:"flex",alignItems:"center",gap:3}}><GitFork size={10}/>{r.forks_count}</span></div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{textAlign:"center",marginTop:24}}>
                <a href="https://github.com/V170914" target="_blank" rel="noopener noreferrer" className="btn-g" style={{textDecoration:"none",display:"inline-flex"}}><Github size={14}/> Ver todos no GitHub <ExternalLink size={12}/></a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
