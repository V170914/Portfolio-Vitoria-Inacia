"use client";
import { CheckCircle2, ArrowRight } from "lucide-react";

const experiences = [
  {
    role:"Estagiária de T.I",
    company:"DAPAC — UNICAP",
    full:"Divisão de Apoio e Processos Acadêmicos e Corporativos",
    period:"2026.1 — presente",
    status:"ativo",
    type:"Estágio",
    desc:"Atuação no departamento de TI da Universidade Católica de Pernambuco, com foco em suporte técnico, organização de processos tecnológicos e colaboração em projetos internos.",
    activities:["Suporte técnico a usuários internos da instituição","Organização e catalogação de processos tecnológicos","Colaboração com equipe de TI em projetos internos","Atendimento e resolução de chamados técnicos","Experiência prática em ambiente corporativo real"],
    tags:["Suporte Técnico","Processos Corporativos","Organização","Comunicação"],
  },
  {
    role:"Jovem Aprendiz — T.I e Jurídico",
    company:"LogPlace",
    full:"",
    period:"2025.1 — 2025.2",
    status:"concluído",
    type:"Jovem Aprendiz",
    desc:"Atuação nas áreas de Tecnologia da Informação e Jurídico, contribuindo para processos internos e desenvolvendo habilidades profissionais em ambiente corporativo.",
    activities:["Apoio em processos de TI e jurídico","Organização de documentos e fluxos de trabalho","Trabalho em equipe multidisciplinar","Desenvolvimento de habilidades organizacionais"],
    tags:["T.I","Jurídico","Organização","Trabalho em equipe"],
  },
];

const soft = [
  {i:"🗣️",n:"Comunicação efetiva"},
  {i:"🤝",n:"Trabalho em equipe"},
  {i:"👂",n:"Escuta ativa"},
  {i:"📋",n:"Organização"},
  {i:"🧠",n:"Pensamento crítico"},
  {i:"⚡",n:"Proatividade"},
  {i:"💡",n:"Criatividade"},
  {i:"🎯",n:"Liderança"},
];

export default function Profissional() {
  return (
    <div style={{minHeight:"100vh",background:"#100b2e",paddingTop:96,paddingBottom:80,position:"relative",overflow:"hidden"}}>
      <div className="grid-bg"/>
      <div style={{position:"absolute",top:-80,right:-60,width:380,height:380,background:"radial-gradient(circle,rgba(70,20,180,.2),transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px"}}>
        <div className="page-enter" style={{marginBottom:56}}>
          <div className="sec-label" style={{marginBottom:12}}>// 03 carreira</div>
          <h1 className="page-title">Experiência <em>Profissional</em></h1>
          <div className="divider"/>
          <p style={{fontSize:"0.88rem",color:"rgba(200,180,255,.5)",maxWidth:480}}>Trajetória construída com dedicação e vontade de crescer no mercado de tecnologia.</p>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:20,marginBottom:56}}>
          {experiences.map((exp,i)=>(
            <div key={i} className="page-enter card" style={{padding:28,animationDelay:`${i*0.1}s`}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start"}}>
                <div style={{width:48,height:48,borderRadius:12,background:"linear-gradient(135deg,#4c2a8a,#2d1a5c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🏛️</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:8}}>
                    <div>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",color:"white"}}>{exp.role}</h3>
                        <span style={{padding:"2px 8px",borderRadius:999,fontSize:10,fontFamily:"'Space Mono',monospace",
                          background:exp.status==="ativo"?"rgba(16,185,129,.1)":"rgba(124,58,237,.12)",
                          border:`1px solid ${exp.status==="ativo"?"rgba(16,185,129,.3)":"rgba(124,58,237,.25)"}`,
                          color:exp.status==="ativo"?"#34d399":"#a78bfa"}}>{exp.status==="ativo"?"● Ativo":"Concluído"}</span>
                        <span style={{padding:"2px 8px",borderRadius:999,fontSize:10,fontFamily:"'Space Mono',monospace",background:"rgba(124,58,237,.1)",border:"1px solid rgba(124,58,237,.2)",color:"#a78bfa"}}>{exp.type}</span>
                      </div>
                      <p style={{fontSize:12,color:"#9f7aea",marginBottom:2}}>{exp.company}</p>
                      {exp.full&&<p style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(159,122,234,.45)"}}>{exp.full}</p>}
                    </div>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#9f7aea",background:"rgba(124,58,237,.12)",padding:"4px 12px",borderRadius:999,whiteSpace:"nowrap"}}>{exp.period}</span>
                  </div>
                  <p style={{fontSize:"0.85rem",color:"rgba(200,180,255,.7)",lineHeight:1.75,marginBottom:14}}>{exp.desc}</p>
                  <ul style={{listStyle:"none",marginBottom:14,display:"flex",flexDirection:"column",gap:6}}>
                    {exp.activities.map((a,j)=>(
                      <li key={j} style={{display:"flex",alignItems:"flex-start",gap:8,fontSize:"0.82rem",color:"rgba(200,180,255,.65)"}}>
                        <CheckCircle2 size={13} style={{color:"#7c3aed",marginTop:2,flexShrink:0}}/>{a}
                      </li>
                    ))}
                  </ul>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {exp.tags.map(t=><span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="page-enter" style={{marginBottom:48}}>
          <div className="sec-label" style={{marginBottom:8}}>// soft skills</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",color:"white",marginBottom:24}}>Competências <em style={{color:"#a78bfa"}}>pessoais</em></h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
            {soft.map(s=>(
              <div key={s.n} className="card" style={{padding:"14px 16px",textAlign:"center"}}>
                <span style={{fontSize:22,display:"block",marginBottom:6}}>{s.i}</span>
                <p style={{fontSize:11,color:"#c4b5fd",fontFamily:"'Space Grotesk',sans-serif"}}>{s.n}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="card-accent page-enter" style={{padding:28,display:"flex",alignItems:"center",gap:16,borderRadius:16}}>
          <span style={{fontSize:28}}>💼</span>
          <div style={{flex:1}}>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",color:"white",marginBottom:6}}>Aberta a novas oportunidades</h3>
            <p style={{fontSize:"0.85rem",color:"rgba(200,180,255,.65)",lineHeight:1.7}}>
              Interessada em posições de <strong style={{color:"#c4b5fd",fontWeight:500}}>desenvolvimento Backend com Java</strong>, onde possa agregar valor técnico e continuar evoluindo.
            </p>
          </div>
          <a href="mailto:viandcode@gmail.com" style={{display:"flex",alignItems:"center",gap:6,color:"#a78bfa",fontSize:13,textDecoration:"none",whiteSpace:"nowrap",fontFamily:"'Space Grotesk',sans-serif"}}>
            Entrar em contato <ArrowRight size={14}/>
          </a>
        </div>
      </div>
    </div>
  );
}
