"use client";

const timeline = [
  {
    title:"Sistemas para Internet",
    inst:"Universidade Católica de Pernambuco — UNICAP",
    period:"2025 — presente",
    sub:"Programa Embarque Digital · 3º período",
    desc:"Graduação com foco em desenvolvimento Backend, banco de dados e arquitetura de sistemas. O Embarque Digital conecta estudantes ao mercado de tecnologia desde o início da formação.",
    tags:["Programação OO","Banco de Dados","Algoritmos","Eng. de Software","Dev Web"],
    highlight:true,
  },
  {
    title:"Engenharia de Software",
    inst:"CESAR School — Fast",
    period:"2025.2 - Concluido",
    sub:"Curso intensivo",
    desc:"Fundamentos de engenharia de software, metodologias ágeis e boas práticas de desenvolvimento.",
    tags:["Agile","Scrum","Boas Práticas"],
  },
  {
    title:"Lógica de Programação",
    inst:"DIO — Digital Innovation One",
    period:"Concluido",
    sub:"",
    desc:"Fundamentos de lógica, estruturas de dados e introdução ao desenvolvimento de software.",
    tags:["Algoritmos","Lógica","Programação"],
  },
  {
    title:"Inglês",
    inst:"PassaporteEDU",
    period:"2023 — presente",
    sub:"Nível intermediário",
    desc:"Inglês instrumental com foco em leitura técnica e comunicação profissional em tecnologia.",
    tags:["Inglês Técnico","Intermediário"],
  },
];

export default function Academica() {
  return (
    <div style={{minHeight:"100vh",background:"#100b2e",paddingTop:96,paddingBottom:80,position:"relative",overflow:"hidden"}}>
      <div className="grid-bg"/>
      <div style={{position:"absolute",top:-80,left:-60,width:380,height:380,background:"radial-gradient(circle,rgba(70,20,180,.2),transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px"}}>
        <div className="page-enter" style={{marginBottom:56}}>
          <div className="sec-label" style={{marginBottom:12}}>// 02 formação</div>
          <h1 className="page-title">Experiência <em>Acadêmica</em></h1>
          <div className="divider"/>
          <p style={{fontSize:"0.88rem",color:"rgba(200,180,255,.5)",maxWidth:480}}>Minha jornada de aprendizado contínuo em tecnologia e desenvolvimento de software.</p>
        </div>

        <div style={{position:"relative",paddingLeft:52}}>
          <div className="timeline-line"/>
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            {timeline.map((item,i)=>(
              <div key={i} className="page-enter" style={{position:"relative",animationDelay:`${i*0.1}s`}}>
                <div className="timeline-dot"/>
                <div className={item.highlight?"card-accent":"card"} style={{padding:24,borderRadius:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12,marginBottom:12}}>
                    <div>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",color:"white"}}>{item.title}</h3>
                        {item.highlight&&<span style={{padding:"2px 8px",borderRadius:999,background:"rgba(124,58,237,.2)",border:"1px solid rgba(124,58,237,.35)",color:"#a78bfa",fontSize:10,fontFamily:"'Space Mono',monospace"}}>Principal</span>}
                      </div>
                      <p style={{fontSize:12,color:"#9f7aea",marginBottom:2}}>{item.inst}</p>
                      {item.sub&&<p style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(159,122,234,.5)"}}>{item.sub}</p>}
                    </div>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#9f7aea",background:"rgba(124,58,237,.12)",padding:"4px 12px",borderRadius:999,whiteSpace:"nowrap"}}>{item.period}</span>
                  </div>
                  <p style={{fontSize:"0.85rem",color:"rgba(200,180,255,.7)",lineHeight:1.75,marginBottom:14}}>{item.desc}</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {item.tags.map(t=><span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
