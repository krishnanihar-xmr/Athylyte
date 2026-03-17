import { useState, useEffect, useRef } from "react";

/* ── inline SVG icons (replaces emojis) ──────────────────────────── */
const Icon=({children,size=16,color="currentColor",style={},...props})=>(<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"middle",flexShrink:0,...style}} {...props}>{children}</svg>);
const IconFlame=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></Icon>);
const IconZap=({size,color,style})=>(<Icon size={size} color={color} style={style}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></Icon>);
const IconTrendingUp=({size,color,style})=>(<Icon size={size} color={color} style={style}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></Icon>);
const IconTarget=({size,color,style})=>(<Icon size={size} color={color} style={style}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></Icon>);
const IconSearch=({size,color,style})=>(<Icon size={size} color={color} style={style}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Icon>);
const IconPenLine=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></Icon>);
const IconClipboardList=({size,color,style})=>(<Icon size={size} color={color} style={style}><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></Icon>);
const IconBarChart=({size,color,style})=>(<Icon size={size} color={color} style={style}><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></Icon>);
const IconTag=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2z"/><path d="M7 7h.01"/></Icon>);
const IconAlertTriangle=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></Icon>);
const IconTrophy=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></Icon>);
const IconFolders=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z"/><path d="M2 8v11a2 2 0 0 0 2 2h14"/></Icon>);
const IconClock=({size,color,style})=>(<Icon size={size} color={color} style={style}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></Icon>);
const IconShieldCheck=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></Icon>);
const IconUsers=({size,color,style})=>(<Icon size={size} color={color} style={style}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></Icon>);

/* ── design tokens ─────────────────────────────────────────────────── */
const C = {
  bg:"#F6F3EE",bgWarm:"#EDE8E0",bgCream:"#FAF8F5",bgDark:"#18171A",bgDarkAlt:"#222125",bgDarkWarm:"#1E1D20",
  text:"#1A1917",textMid:"#6B6560",textLight:"#9B9590",textFaint:"#C8C3BC",
  onDark:"#F6F3EE",onDarkMid:"#9B9590",
  gold:"#A8935F",goldLight:"#C4B48A",
  teal:"#5B8A7A",tealLight:"#7EAA9C",
  copper:"#C4855C",plum:"#8B7AAF",
  line:"rgba(26,25,23,0.07)",lineDark:"rgba(246,243,238,0.08)",
  // product UI colors (warm dark — matches narrative)
  pBg:"#1A1917",pBg2:"#222120",pBg3:"#2A2826",pBorder:"#3A3735",pAccent:"#A8935F",pTeal:"#5B8A7A",pOrange:"#C4855C",pRed:"#C46B5C",pText:"#F6F3EE",pTextMid:"#9B9590",pTextFaint:"#6B6560",
  // narrative builder (warm light — matches narrative)
  nBg:"#FAF8F5",nBg2:"#F0EDE7",nBorder:"#DDD8D0",nAccent:"#8B7AAF",nTeal:"#5B8A7A",nOrange:"#C4855C",nText:"#1A1917",nTextMid:"#6B6560",
};
const serif="'Georgia','Times New Roman',serif";
const sans="'Helvetica Neue',Helvetica,-apple-system,sans-serif";
const mono="'Georgia',serif";

/* ── hooks ─────────────────────────────────────────────────────────── */
function useReveal(thr=0.1){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:thr});obs.observe(el);return()=>obs.disconnect()},[thr]);return[ref,v]}
function R({children,d=0,y=50,x=0,s}){const[ref,v]=useReveal(0.08);return (<div ref={ref} style={{...s,opacity:v?1:0,transform:v?"translate(0,0)":`translate(${x}px,${y}px)`,transition:`all 1s cubic-bezier(0.16,1,0.3,1) ${d}s`}}>{children}</div>);}
function useScroll(){const[y,setY]=useState(0);const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el)return;const h=()=>setY(el.scrollTop);el.addEventListener("scroll",h,{passive:true});h();return()=>el.removeEventListener("scroll",h)},[]);return[ref,y]}
function useAnimNum(target,vis,dur=1800){const[val,setVal]=useState(0);useEffect(()=>{if(!vis)return;const s=performance.now();const tick=(now)=>{const p=Math.min((now-s)/dur,1);setVal(Math.round(target*(1-Math.pow(1-p,4))));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)},[vis,target,dur]);return val}
function useTypewriter(text,vis,speed=40,delay=500){const[d,setD]=useState("");useEffect(()=>{if(!vis){setD("");return}const t=setTimeout(()=>{let i=0;const iv=setInterval(()=>{i++;setD(text.slice(0,i));if(i>=text.length)clearInterval(iv)},speed);return()=>clearInterval(iv)},delay);return()=>clearTimeout(t)},[vis,text,speed,delay]);return d}

/* ── source URLs for verified stats ────────────────────────────────── */
const SOURCES = {
  ncaaMembership: "https://ncaaorg.s3.amazonaws.com/research/sportpart/2025-26RES_NCAAMembershipBreakdown.pdf",
  ncaaParticipation: "https://www.ncaa.org/news/2025/9/15/media-center-a-record-number-of-ncaa-student-athletes-participated-in-2024-25.aspx",
  cscMembers: "https://academicallamerica.com/sports/2017/12/3/AboutCSC.aspx?path=general",
  cnbcValuation: "https://www.cnbc.com/2025/12/19/cnbc-official-college-sports-valuations-2025-top-75-athletic-programs.html",
  nilMarket: "https://nilcertifications.cleankonnect.com/blog/opendorse-three-year-nil-report-takeaways",
  cfpDeal: "https://www.cbssports.com/college-football/news/college-football-playoff-espn-agree-to-six-year-extension-worth-1-3-billion-per-season-per-report/",
  revenueShare: "https://www.espn.com/college-sports/story/_/id/45467505/judge-grants-final-approval-house-v-ncaa-settlement",
  naMarketShare: "https://www.fortunebusinessinsights.com/sports-analytics-market-102217",
  analyticsGrowth: "https://www.skyquestt.com/report/sports-analytics-market",
  cosidaSurvey: "https://collegesportscommunicators.com/media/documents/2012/7/social_media_impact_2012_stoldt_study.pdf",
};
const SL=({href,children,style={}})=>(<a href={href} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",borderBottom:"1px dashed currentColor",cursor:"pointer",...style}}>{children}</a>);
const DemoBadge=({style={}})=>(<span style={{display:"inline-block",padding:"1px 6px",borderRadius:3,background:"#C4855C25",color:C.copper||"#C4855C",fontFamily:"'Helvetica Neue',sans-serif",fontSize:8,fontWeight:700,letterSpacing:"0.05em",textTransform:"uppercase",marginLeft:6,verticalAlign:"middle",...style}}>Demo Data</span>);

/* ── SVG charts (from existing) ────────────────────────────────────── */
function RadialChart({pct,size=120,stroke=6,color=C.gold,bg=C.line,label,sub,delay=0}){const[ref,vis]=useReveal(0.2);const r=(size-stroke)/2;const circ=2*Math.PI*r;return(<div ref={ref} style={{textAlign:"center"}}><svg width={size} height={size} style={{transform:"rotate(-90deg)"}}><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke}/><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={vis?circ*(1-pct):circ} strokeLinecap="round" style={{transition:`stroke-dashoffset 1.6s cubic-bezier(0.16,1,0.3,1) ${delay}s`}}/></svg><div style={{marginTop:-size,height:size,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><p style={{fontFamily:serif,fontSize:size*0.22,fontWeight:400,color,margin:0,lineHeight:1}}>{label}</p>{sub&&<p style={{fontFamily:sans,fontSize:10,color:C.textLight,marginTop:4}}>{sub}</p>}</div></div>)}
function BarChart({data,maxVal,height=180}){const[ref,vis]=useReveal(0.15);return(<div ref={ref} style={{display:"flex",alignItems:"flex-end",gap:6,height,padding:"0 4px"}}>{data.map((d,i)=>{const h=(d.value/maxVal)*height*0.85;return(<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}><p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:d.color||C.gold,opacity:vis?1:0,transition:`opacity 0.6s ease ${0.6+i*0.1}s`,margin:0}}>{d.label}</p><div style={{width:"100%",maxWidth:40,height:vis?h:0,background:`linear-gradient(to top, ${d.color||C.gold}, ${d.color||C.gold}88)`,borderRadius:"4px 4px 0 0",transition:`height 1.2s cubic-bezier(0.16,1,0.3,1) ${0.2+i*0.12}s`}}/><p style={{fontFamily:sans,fontSize:9,color:C.textLight,textAlign:"center",lineHeight:1.2,margin:0,whiteSpace:"pre-line"}}>{d.name}</p></div>)})}</div>)}
function GrowthLine({width=400,height=140}){const[ref,vis]=useReveal(0.15);const pts=[{x:0,y:130,label:"'25"},{x:57,y:115},{x:114,y:95},{x:171,y:72,label:"'29"},{x:228,y:50},{x:285,y:32},{x:342,y:18},{x:400,y:5,label:"'33"}];const path=pts.map((p,i)=>`${i===0?"M":"L"}${p.x},${p.y}`).join(" ");const areaPath=path+` L${width},${height} L0,${height} Z`;return(<div ref={ref} style={{position:"relative"}}><svg width="100%" viewBox={`0 0 ${width} ${height+20}`} style={{overflow:"visible"}}><defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.teal} stopOpacity="0.15"/><stop offset="100%" stopColor={C.teal} stopOpacity="0"/></linearGradient></defs><path d={areaPath} fill="url(#areaGrad)" style={{opacity:vis?1:0,transition:"opacity 1s ease 0.5s"}}/><path d={path} fill="none" stroke={C.teal} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={vis?0:800} style={{transition:"stroke-dashoffset 2s cubic-bezier(0.16,1,0.3,1) 0.3s"}}/>{pts.filter(p=>p.label).map((p,i)=>(<g key={i}><circle cx={p.x} cy={p.y} r="4" fill={C.teal} style={{opacity:vis?1:0,transition:`opacity 0.5s ease ${1+i*0.3}s`}}/><text x={p.x} y={height+16} textAnchor="middle" style={{fontFamily:sans,fontSize:10,fill:C.textLight,opacity:vis?1:0,transition:`opacity 0.5s ease ${1+i*0.3}s`}}>{p.label}</text></g>))}</svg><div style={{position:"absolute",top:-4,right:0,opacity:vis?1:0,transition:"opacity 0.6s ease 1.5s"}}><SL href={SOURCES.analyticsGrowth} style={{color:C.teal}}><p style={{fontFamily:serif,fontSize:24,color:C.teal,fontWeight:400,margin:0}}>$30B+</p></SL><p style={{fontFamily:sans,fontSize:10,color:C.textLight,margin:0}}>by 2033</p></div><div style={{position:"absolute",top:110,left:0,opacity:vis?1:0,transition:"opacity 0.6s ease 0.8s"}}><SL href={SOURCES.analyticsGrowth} style={{color:C.tealLight}}><p style={{fontFamily:serif,fontSize:18,color:C.tealLight,fontWeight:400,margin:0}}>$5.5B</p></SL><p style={{fontFamily:sans,fontSize:10,color:C.textLight,margin:0}}>2025</p></div></div>)}
function DotMatrix({data}){const[ref,vis]=useReveal(0.15);const headers=["Athlyte","StatMuse","Stats\nPerform","Game\nChanger","Sport\nradar"];return(<div ref={ref} style={{display:"grid",gridTemplateColumns:"140px repeat(5, 1fr)",gap:0}}><div style={{padding:"10px 0"}}/>{headers.map((h,i)=>(<div key={i} style={{padding:"10px 6px",textAlign:"center"}}><p style={{fontFamily:sans,fontSize:10,fontWeight:i===0?700:500,color:i===0?C.gold:C.textLight,lineHeight:1.3,whiteSpace:"pre-line",margin:0}}>{h}</p></div>))}{data.map((row,ri)=>(<div key={ri} style={{display:"contents"}}><div style={{padding:"9px 8px 9px 0",borderTop:`1px solid ${C.lineDark}`,display:"flex",alignItems:"center"}}><p style={{fontFamily:sans,fontSize:11.5,color:C.onDark,margin:0,fontWeight:500}}>{row.name}</p></div>{row.vals.map((v,ci)=>(<div key={ci} style={{padding:"9px 6px",borderTop:`1px solid ${C.lineDark}`,display:"flex",alignItems:"center",justifyContent:"center",background:ci===0?`${C.gold}06`:"transparent"}}>{v===true?(<div style={{width:10,height:10,borderRadius:"50%",background:ci===0?C.gold:C.teal,opacity:vis?1:0,transform:vis?"scale(1)":"scale(0)",transition:`all 0.5s cubic-bezier(0.16,1,0.3,1) ${0.3+ri*0.05+ci*0.05}s`}}/>):v===false?(<div style={{width:10,height:10,borderRadius:"50%",border:`1.5px solid ${C.lineDark}`,opacity:vis?0.4:0,transition:`opacity 0.5s ease ${0.3+ri*0.05+ci*0.05}s`}}/>):(<div style={{width:10,height:10,borderRadius:"50%",background:`${C.tealLight}60`,opacity:vis?1:0,transition:`opacity 0.5s ease ${0.3+ri*0.05+ci*0.05}s`}}/>)}</div>))}</div>))}</div>)}

/* ════════════════════════════════════════════════════════════════════ */
/* NARRATIVE SECTIONS (compact — same content as v2)                   */
/* ════════════════════════════════════════════════════════════════════ */

function Hero({scrollY}){const off=scrollY*0.4;const opacity=Math.max(0,1-scrollY/600);return(<section style={{height:"100vh",position:"relative",overflow:"hidden",background:C.bgDark}}><div style={{position:"absolute",inset:0,opacity:0.025,backgroundImage:`radial-gradient(circle at 1px 1px, ${C.onDark} 1px, transparent 0)`,backgroundSize:"40px 40px",transform:`translateY(${scrollY*0.1}px)`}}/><div style={{position:"absolute",top:"15%",left:"8%",width:280,height:280,borderRadius:"50%",border:`1px solid ${C.gold}10`,transform:`translateY(${scrollY*0.15}px)`}}/><div style={{position:"absolute",top:"55%",right:"12%",width:180,height:180,borderRadius:"50%",border:`1px solid ${C.teal}10`,transform:`translateY(${scrollY*0.2}px)`}}/><div style={{position:"absolute",top:"30%",right:"25%",width:500,height:500,borderRadius:"50%",background:`radial-gradient(circle, ${C.gold}08, transparent 65%)`,filter:"blur(60px)",transform:`translateY(${scrollY*0.12}px)`}}/><svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.04,transform:`translateY(${scrollY*0.08}px)`}}><line x1="0" y1="100%" x2="40%" y2="0" stroke={C.gold} strokeWidth="1"/><line x1="60%" y1="100%" x2="100%" y2="0" stroke={C.teal} strokeWidth="1"/></svg><div style={{position:"relative",zIndex:1,height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"0 10%",transform:`translateY(${-off}px)`,opacity}}><R d={0.2} y={30}><p style={{fontFamily:sans,fontSize:11,letterSpacing:"0.3em",textTransform:"uppercase",color:C.goldLight,marginBottom:28,fontWeight:400}}>Ecosystem Research · Strategic Analysis</p></R><R d={0.4} y={40}><h1 style={{fontFamily:serif,fontSize:"clamp(4rem,8vw,7rem)",fontWeight:400,color:C.onDark,letterSpacing:"-0.04em",lineHeight:0.95,margin:0}}>Athlyte</h1></R><R d={0.6} y={30}><div style={{display:"flex",alignItems:"center",gap:20,marginTop:24}}><div style={{width:48,height:1,background:`linear-gradient(90deg, ${C.gold}, transparent)`}}/><p style={{fontFamily:serif,fontSize:"clamp(1.1rem,2vw,1.4rem)",fontWeight:300,color:C.textLight,letterSpacing:"0.02em"}}>Next-Generation Sports Communications</p></div></R><R d={0.9} y={20}><p style={{fontFamily:sans,fontSize:12,color:C.textLight,opacity:0.4,marginTop:56}}>Prepared by Divami Design Labs · March 2026</p></R></div><div style={{position:"absolute",bottom:40,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:10,opacity}}><p style={{fontFamily:sans,fontSize:9,letterSpacing:"0.2em",textTransform:"uppercase",color:C.textLight,opacity:0.3}}>Scroll</p><div style={{width:1,height:40,background:`linear-gradient(to bottom, ${C.gold}50, transparent)`,animation:"breathe 2.5s ease-in-out infinite"}}/></div></section>)}

function LandscapeSection({scrollY}){const[ref,vis]=useReveal(0.08);const n1=useAnimNum(1100,vis);const n2=useAnimNum(500,vis);const n3=useAnimNum(51,vis);const n4=useAnimNum(4700,vis);return(<section ref={ref} style={{minHeight:"100vh",position:"relative",overflow:"hidden",background:C.bg,padding:"140px 0"}}><div style={{position:"absolute",top:"10%",right:"-5%",width:500,height:500,borderRadius:"50%",border:`1px solid ${C.line}`,transform:`translateY(${(scrollY-800)*0.06}px)`}}/><div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}><div><R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.gold,marginBottom:16}}>The Landscape</p></R><R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.text,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 20px"}}>A massive,<br/>underserved<br/>ecosystem</h2></R><R d={0.2}><p style={{fontFamily:sans,fontSize:15,color:C.textMid,lineHeight:1.8}}>The NCAA represents one of the largest sports ecosystems in the world — yet its communications infrastructure remains fragmented and manual.</p></R><div style={{marginTop:40,display:"flex",flexDirection:"column",gap:10}}>{[{n:"I",s:"361 schools",a:"200K+ athletes",sub:"134 FBS · 125 FCS · 8–15 comms staff",c:C.copper,href:SOURCES.ncaaMembership},{n:"II",s:"292 schools",a:"130K+ athletes",sub:"Partial scholarship · smaller teams, same pressure",c:C.gold,href:SOURCES.ncaaMembership},{n:"III",s:"422 schools",a:"190K+ athletes",sub:"1–2 staff covering 15+ sports year-round",c:C.teal,href:SOURCES.ncaaMembership}].map((d,i)=>(<R key={i} d={0.3+i*0.1} y={20}><div style={{display:"flex",alignItems:"center",gap:16,padding:"16px 20px",borderRadius:10,background:"white",border:`1px solid ${C.line}`,transition:"box-shadow 0.4s",cursor:"default"}} onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 8px 30px ${d.c}12`} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}><div style={{width:36,height:36,borderRadius:8,background:d.c,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:serif,fontSize:16,color:"white"}}>{d.n}</div><div><p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.text,margin:0}}><SL href={d.href} style={{color:C.text}}>{d.s}</SL> · <SL href={SOURCES.ncaaParticipation} style={{color:C.text}}>{d.a}</SL></p><p style={{fontFamily:sans,fontSize:11,color:C.textLight,margin:"2px 0 0"}}>{d.sub}</p></div></div></R>))}</div></div><div style={{display:"flex",flexDirection:"column",gap:40,paddingLeft:20}}>{[{v:n1,s:"+",l:"NCAA Member Schools",sub:"Across three competitive divisions",c:C.text,href:SOURCES.ncaaMembership},{v:n2,s:"K+",l:"Student Athletes",sub:"Competing in varsity programs",c:C.gold,href:SOURCES.ncaaParticipation},{pre:"$",v:n3,s:".2B",l:"Top 75 Valuation",sub:"Aggregate athletic department valuation",c:C.copper,href:SOURCES.cnbcValuation},{v:n4,s:"+",l:"CSC Members",sub:"Direct warm distribution channel",c:C.teal,href:SOURCES.cscMembers}].map((item,i)=>(<R key={i} d={0.15+i*0.12} x={30} y={0}><div><SL href={item.href} style={{color:item.c}}><p style={{fontFamily:serif,fontSize:"clamp(2.4rem,5vw,3.5rem)",fontWeight:400,color:item.c,letterSpacing:"-0.04em",lineHeight:1,margin:0}}>{item.pre||""}{item.v.toLocaleString()}<span style={{fontSize:"0.5em",color:C.textLight}}>{item.s}</span></p></SL><p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.text,marginTop:6}}>{item.l}</p><p style={{fontFamily:sans,fontSize:12,color:C.textLight,marginTop:2}}>{item.sub}</p></div></R>))}</div></div>
    {/* TAM Callout */}
    <R d={0.6} y={30}><div style={{marginTop:56,padding:"20px 28px",borderRadius:14,background:"white",border:`1px solid ${C.line}`,display:"flex",gap:16,alignItems:"flex-start"}}><IconTarget size={20} color={C.gold} style={{flexShrink:0,marginTop:2}}/><p style={{fontFamily:sans,fontSize:13,color:C.textMid,lineHeight:1.7,margin:0}}><strong style={{color:C.text}}>Athlyte's TAM:</strong> Every school has at least one SID. D-III schools often have 1–2 staff covering 15+ sports. D-I departments manage 20+ sports with intense media obligations. <strong style={{color:C.text}}>The content velocity gap exists at every tier.</strong> Every game generates stories. Most go untold.</p></div></R>
  </div></section>)}

function ForcesSection({scrollY}){return(<section style={{minHeight:"100vh",position:"relative",overflow:"hidden",background:C.bgDark,padding:"140px 0"}}><div style={{position:"absolute",top:0,right:0,width:"45%",height:"100%",background:C.bgDarkAlt}}/><div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}><R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.goldLight,marginBottom:16}}>Market Forces</p></R><R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.onDark,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 20px"}}>Three forces creating<br/>unprecedented demand</h2></R><div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:64,marginTop:64,alignItems:"start"}}><div style={{display:"flex",flexDirection:"column",gap:28}}>{[{title:"NIL Market Explosion",stat:"$2.55B",sub:"projected by 2026",color:C.copper,text:"Athletes are now personal brands. Sponsorships demand constant content creation and storytelling.",href:SOURCES.nilMarket},{title:"Media Rights Boom",stat:"$1.3B",sub:"annual CFP deal",color:C.gold,text:"More broadcast partners multiply coverage obligations across every game and sport.",href:SOURCES.cfpDeal},{title:"Always-On Digital",stat:"24/7",sub:"content cycle",color:C.teal,text:"Fans expect real-time updates across every platform. Content must be instant and optimized.",href:null}].map((f,i)=>(<R key={i} d={0.2+i*0.15} y={30}><div style={{padding:"28px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`,position:"relative",overflow:"hidden",transition:"border-color 0.4s"}} onMouseEnter={e=>e.currentTarget.style.borderColor=`${f.color}30`} onMouseLeave={e=>e.currentTarget.style.borderColor=C.lineDark}><div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg, ${f.color}, transparent)`}}/><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}><p style={{fontFamily:sans,fontSize:14,fontWeight:600,color:C.onDark,margin:0}}>{f.title}</p><div style={{textAlign:"right"}}>{f.href?<SL href={f.href} style={{color:f.color}}><p style={{fontFamily:serif,fontSize:28,fontWeight:400,color:f.color,margin:0,lineHeight:1}}>{f.stat}</p></SL>:<p style={{fontFamily:serif,fontSize:28,fontWeight:400,color:f.color,margin:0,lineHeight:1}}>{f.stat}</p>}<p style={{fontFamily:sans,fontSize:10,color:C.onDarkMid,marginTop:2}}>{f.sub}</p></div></div><p style={{fontFamily:sans,fontSize:13,color:C.onDarkMid,lineHeight:1.7,margin:0}}>{f.text}</p></div></R>))}</div><div style={{position:"sticky",top:140}}><R d={0.4} y={30}><div style={{padding:"28px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`}}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.15em",textTransform:"uppercase",color:C.tealLight,marginBottom:20}}>Sports Analytics Market Growth</p><GrowthLine/><div style={{marginTop:24,padding:"14px 16px",borderRadius:8,background:`${C.teal}08`,borderLeft:`2px solid ${C.teal}30`}}><p style={{fontFamily:sans,fontSize:11,color:C.onDarkMid,lineHeight:1.6,margin:0}}>North America accounts for <SL href={SOURCES.naMarketShare} style={{color:C.tealLight,fontWeight:600}}>~40%</SL> of the global market.</p></div></div></R><R d={0.6} y={20}><div style={{marginTop:20,padding:"20px 24px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`}}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.15em",textTransform:"uppercase",color:C.goldLight,marginBottom:16}}>Revenue Breakdown</p><BarChart maxVal={12} data={[{name:"Top 75\nRevenue",value:11.84,label:"$11.84B",color:C.gold},{name:"CFP\nDeal/yr",value:1.3,label:"$1.3B",color:C.copper},{name:"NIL\nMarket",value:2.55,label:"$2.55B",color:C.teal},{name:"Revenue\nShare",value:0.82,label:"$20.5M*",color:C.plum}]}/></div></R></div></div></div></section>)}

function ProblemSection(){
  const problems=[
    {icon:<IconFolders size={20} color={C.copper}/>,title:"Fragmented Data Sources",text:"SIDs must manually search across multiple systems, spreadsheets, and historical archives to find relevant statistics for every game, story, or press release.",color:C.copper},
    {icon:<IconClock size={20} color={C.gold}/>,title:"Increasing Content Pressure",text:"Social media has dramatically increased the demand for real-time storytelling — but team sizes haven't grown to match the pace.",color:C.gold},
    {icon:<IconShieldCheck size={20} color={C.teal}/>,title:"Verification Bottlenecks",text:"All statistics must be verified by SIDs before publication. This critical accuracy layer becomes a bottleneck that slows marketing teams from publishing time-sensitive content.",color:C.teal},
    {icon:<IconUsers size={20} color={C.plum}/>,title:"Limited Staff Resources",text:"Many schools operate with 1–2 people managing dozens of sports programs simultaneously across an entire season.",color:C.plum},
  ];
  return(
    <section style={{minHeight:"100vh",background:C.bgWarm,padding:"140px 0",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"20%",right:"-8%",width:400,height:400,borderRadius:"50%",border:`1px solid ${C.line}`}}/>
      <div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}>
        <R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.copper,marginBottom:16}}>The Problem</p></R>
        <R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.text,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 48px"}}>An industry worth billions.<br/>Workflows from the past decade.</h2></R>
        <R d={0.2} y={30}>
          <div style={{padding:"40px 48px",borderRadius:16,background:`linear-gradient(135deg, ${C.bgDark}, ${C.bgDarkWarm})`,position:"relative",overflow:"hidden",marginBottom:48}}>
            <div style={{position:"absolute",top:16,left:32,fontFamily:serif,fontSize:160,color:`${C.gold}08`,lineHeight:1,pointerEvents:"none"}}>"</div>
            <p style={{fontFamily:serif,fontSize:"clamp(1.2rem,2.5vw,1.6rem)",fontWeight:400,color:C.onDark,lineHeight:1.6,position:"relative",zIndex:1,maxWidth:700}}>
              "Every game produces stories worth telling. But the workflow to find, verify, and publish those stories is so broken — most of them never get told at all."
            </p>
          </div>
        </R>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          {problems.map((p,i)=>(
            <R key={i} d={0.25+i*0.1} y={30}>
              <div style={{padding:"24px 28px",borderRadius:14,background:"white",border:`1px solid ${C.line}`,display:"flex",gap:16,alignItems:"flex-start",position:"relative",overflow:"hidden",transition:"border-color 0.3s,transform 0.2s",cursor:"default"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=`${p.color}40`;e.currentTarget.style.transform="translateY(-2px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.line;e.currentTarget.style.transform="translateY(0)"}}>
                <div style={{position:"absolute",top:0,left:0,width:3,height:"100%",background:p.color,opacity:0,transition:"opacity 0.3s"}} ref={el=>{if(el){el.parentElement.addEventListener("mouseenter",()=>el.style.opacity=1);el.parentElement.addEventListener("mouseleave",()=>el.style.opacity=0)}}}/>
                <div style={{width:40,height:40,borderRadius:10,background:`${p.color}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{p.icon}</div>
                <div>
                  <p style={{fontFamily:sans,fontSize:14,fontWeight:600,color:C.text,margin:"0 0 6px"}}>{p.title}</p>
                  <p style={{fontFamily:sans,fontSize:13,color:C.textMid,lineHeight:1.6,margin:0}}>{p.text}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
    </section>
  )
}

function PullQuote({text,scrollY,offset=0}){return(<section style={{padding:"100px 0",background:C.bg,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:"50%",left:"50%",width:400,height:400,borderRadius:"50%",border:`1px solid ${C.line}`,transform:`translate(-50%,-50%) translateY(${(scrollY-offset)*0.06}px)`}}/><div style={{maxWidth:700,margin:"0 auto",padding:"0 48px",textAlign:"center",position:"relative",zIndex:1}}><R d={0.1}><div style={{width:32,height:2,background:C.gold,margin:"0 auto 32px"}}/><p style={{fontFamily:serif,fontSize:"clamp(1.4rem,3vw,2rem)",fontWeight:400,color:C.text,lineHeight:1.5,letterSpacing:"-0.01em"}}>{text}</p><div style={{width:32,height:2,background:C.gold,margin:"32px auto 0"}}/></R></div></section>)}

function PersonasSection(){
  const personas=[
    {tag:"The Gatekeeper",role:"Sports Information Director",badge:"Primary User",product:"Search Platform",prodColor:C.gold,
      tagline:"Official Source of Truth · Data Gatekeeper · Accuracy First",
      tags:["Accuracy-First","Conservative UI","CSC Member"],
      desc:"The official source of truth. Accuracy-obsessed professionals who operate in high-pressure, time-critical environments.",
      pains:["Manually searching historical records across fragmented databases for every game","Covering 15+ sports with 1–2 staff; real-time pressure at 11 PM after triple-overtime","Verifying AI-generated content for accuracy — reputation is on the line, zero tolerance","92% say social media forces faster crisis response, but resources haven't scaled"],
      metrics:[{val:"89%",label:"Say social media changed how they work (2012 CoSIDA study)",href:SOURCES.cosidaSurvey},{val:"92%",label:"Report faster crisis response needed (2012 CoSIDA study)",href:SOURCES.cosidaSurvey}]},
    {tag:"The Storyteller",role:"Marketing / Media Manager",badge:"Secondary User",product:"Narrative Builder",prodColor:C.plum,
      tagline:"Revenue Driver · Story Layer Specialist · Speed First",
      tags:["Brand Builder","Speed-First","Sponsor Focused"],
      desc:"Transforms validated data into revenue-generating content. Where raw stats become compelling narratives sponsors attach their brand to.",
      pains:["Creating sponsor-branded content at the speed social media demands across platforms","Coordinating with SID for stat verification before every post — creates major bottlenecks","Managing content across X/Twitter, Instagram, TikTok, web with different format needs","Measuring ROI on content to justify sponsorship renewals each season"],
      metrics:[{val:"$2.55B",label:"NIL market by 2026",href:SOURCES.nilMarket},{val:"3–5×",label:"Content volume increase in 5 years (est.)",href:null}]}
  ];
  const frictions=[
    {mmr:"MMR needs content NOW",sid:"SID needs to verify FIRST",level:"High",color:C.copper},
    {mmr:"MMR wants punchy social copy",sid:"SID thinks in structured data",level:"Medium",color:C.gold},
    {mmr:"MMR measures by engagement rate",sid:"SID measures by factual correctness",level:"Medium",color:C.gold},
    {mmr:"MMR pushes for high content volume",sid:"SID gates every piece for quality",level:"High",color:C.copper},
  ];
  return(
    <section style={{minHeight:"100vh",background:C.bgCream,padding:"140px 0"}}>
      <div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px"}}>
        <R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.gold,marginBottom:16}}>The People We Serve</p></R>
        <R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.text,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 16px"}}>Two roles. One broken workflow.<br/>One platform to fix it.</h2></R>
        <R d={0.15}><p style={{fontFamily:sans,fontSize:15,color:C.textMid,lineHeight:1.8,maxWidth:520,marginBottom:56}}>Every feature decision starts here. These are the people Athlyte exists to serve.</p></R>
        <div style={{display:"flex",flexDirection:"column",gap:32}}>
          {personas.map((p,pi)=>(
            <R key={pi} d={0.15+pi*0.15} y={40}>
              <div style={{background:"white",borderRadius:16,overflow:"hidden",border:`1px solid ${C.line}`,boxShadow:"0 2px 20px rgba(0,0,0,0.03)"}}>
                {/* Header */}
                <div style={{padding:"28px 36px 20px",background:`linear-gradient(135deg, ${p.prodColor}08, ${p.prodColor}03)`,borderBottom:`1px solid ${C.line}`}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <div style={{padding:"4px 12px",borderRadius:20,background:`${p.prodColor}12`,fontFamily:sans,fontSize:10,fontWeight:600,color:p.prodColor}}>{p.badge}</div>
                      <div style={{padding:"6px 16px",borderRadius:20,background:C.bgWarm,fontFamily:sans,fontSize:12,color:C.textMid}}>{p.product}</div>
                    </div>
                  </div>
                  <h3 style={{fontFamily:serif,fontSize:24,fontWeight:400,color:C.text,margin:"0 0 6px"}}>{p.role}</h3>
                  <p style={{fontFamily:sans,fontSize:12,color:C.textMid,margin:"0 0 12px"}}>{p.tagline}</p>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {p.tags.map((t,ti)=>(
                      <span key={ti} style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${p.prodColor}25`,fontFamily:sans,fontSize:10,fontWeight:500,color:p.prodColor}}>{t}</span>
                    ))}
                  </div>
                </div>
                {/* Body */}
                <div style={{padding:"28px 36px 32px"}}>
                  <div style={{marginBottom:24}}>
                    <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:C.copper,marginBottom:14}}>Core Pain Points</p>
                    {p.pains.map((r,ri)=>(
                      <div key={ri} style={{display:"flex",gap:10,marginBottom:10,alignItems:"baseline"}}>
                        <div style={{width:5,height:5,borderRadius:"50%",background:pi===0?C.copper:C.teal,flexShrink:0,marginTop:2}}/>
                        <p style={{fontFamily:sans,fontSize:13,color:C.textMid,lineHeight:1.5,margin:0}}>{r}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                    {p.metrics.map((m,mi)=>(
                      <div key={mi} style={{padding:"14px 16px",borderRadius:10,background:C.bgCream}}>
                        {m.href?<SL href={m.href} style={{color:p.prodColor}}><p style={{fontFamily:serif,fontSize:22,fontWeight:400,color:p.prodColor,margin:"0 0 4px"}}>{m.val}</p></SL>:<p style={{fontFamily:serif,fontSize:22,fontWeight:400,color:p.prodColor,margin:"0 0 4px"}}>{m.val}{!m.href&&<span style={{fontSize:9,color:C.textLight,fontFamily:sans,marginLeft:4}}>*unverified</span>}</p>}
                        <p style={{fontFamily:sans,fontSize:11,color:C.textMid,margin:0,lineHeight:1.4}}>{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </R>
          ))}
        </div>
        {/* Friction Map */}
        <R d={0.4} y={40}>
          <div style={{marginTop:48,padding:"32px 36px",borderRadius:16,background:"white",border:`1px solid ${C.line}`,boxShadow:"0 2px 20px rgba(0,0,0,0.03)"}}>
            <h3 style={{fontFamily:serif,fontSize:20,fontWeight:400,color:C.text,margin:"0 0 6px"}}>The SID ↔ MMR Collaboration Friction Map</h3>
            <p style={{fontFamily:sans,fontSize:13,color:C.textMid,margin:"0 0 24px",lineHeight:1.6}}>The handoff between these two roles is the #1 UX bottleneck Athlyte is designed to eliminate.</p>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {frictions.map((f,i)=>(
                <div key={i} style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:16,alignItems:"center",padding:"14px 20px",borderRadius:10,background:C.bgCream,border:`1px solid ${C.line}`}}>
                  <div style={{textAlign:"right"}}>
                    <p style={{fontFamily:sans,fontSize:13,color:C.plum,margin:0,fontWeight:500}} dangerouslySetInnerHTML={{__html:f.mmr.replace(/NOW|volume/g,s=>`<strong>${s}</strong>`)}}/>
                  </div>
                  <div style={{padding:"4px 12px",borderRadius:20,background:`${f.color}15`,fontFamily:sans,fontSize:10,fontWeight:700,color:f.color,textAlign:"center",whiteSpace:"nowrap"}}>
                    {f.level}
                  </div>
                  <div>
                    <p style={{fontFamily:sans,fontSize:13,color:C.gold,margin:0,fontWeight:500}} dangerouslySetInnerHTML={{__html:f.sid.replace(/FIRST|quality/g,s=>`<strong>${s}</strong>`)}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </R>
      </div>
    </section>
  )
}

function CompetitiveSection({scrollY}){
  const caps=[{name:"Sports stats database",vals:[true,true,true,true,true]},{name:"Natural language search",vals:[true,true,"p",false,false]},{name:"AI story generation",vals:[true,"p",false,true,false]},{name:"Collegiate focus",vals:[true,"p","p",false,"p"]},{name:"Sponsor storytelling",vals:[true,false,false,false,false]},{name:"SID/MMR workflows",vals:[true,false,false,false,false]},{name:"Approval gatekeeping",vals:[true,false,false,false,false]},{name:"Social publishing",vals:[true,false,false,false,false]},{name:"CSC partnership / distribution",vals:[true,false,false,false,false]}];
  const insights=[
    {icon:<IconSearch size={18} color={C.gold}/>,title:"Only Full Workflow Platform",text:"No competitor combines natural language search + AI narrative + approval gatekeeping + social publishing in a single collegiate-focused platform.",color:C.gold},
    {icon:<IconUsers size={18} color={C.teal}/>,title:"CSC = Structural Advantage",text:<>
<SL href={SOURCES.cscMembers} style={{color:C.onDarkMid}}>4,700+ CSC members</SL> represent a direct, warm distribution channel that no competitor currently accesses.</>,color:C.teal},
    {icon:<IconTag size={18} color={C.copper}/>,title:"Sponsor Integration is Unique",text:<>As NIL and sponsorship revenue grow toward <SL href={SOURCES.nilMarket} style={{color:C.onDarkMid}}>$2.55B by 2026</SL>, Athlyte's sponsor-aligned content tools serve needs no competitor addresses.</>,color:C.copper},
  ];
  return(<section style={{minHeight:"100vh",background:C.bgDark,padding:"140px 0",position:"relative",overflow:"hidden"}}><div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}><R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.goldLight,marginBottom:16}}>Competitive Landscape</p></R><R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.onDark,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 20px"}}>The market is crowded.<br/>But the gap is wide open.</h2></R><R d={0.2}><p style={{fontFamily:sans,fontSize:15,color:C.onDarkMid,lineHeight:1.8,maxWidth:520,marginBottom:56}}>While platforms like StatMuse and Sportradar provide sports data, none focus on the collegiate sports communications workflow — the exact space Athlyte was built for.</p></R>
    <div style={{display:"grid",gridTemplateColumns:"1fr 240px",gap:48,alignItems:"start"}}>
      <R d={0.25} y={30}><div style={{padding:"24px 28px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`}}><DotMatrix data={caps}/></div></R>
      <R d={0.4} y={30}><div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:20}}><RadialChart pct={1} size={160} stroke={8} color={C.gold} bg={C.lineDark} label="9/9" sub="capabilities" delay={0.5}/><p style={{fontFamily:sans,fontSize:12,color:C.onDarkMid,textAlign:"center",lineHeight:1.6}}>Athlyte covers <span style={{color:C.goldLight,fontWeight:600}}>every capability</span> — no competitor exceeds four.</p></div></R>
    </div>
    {/* Competitive Insights */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginTop:48}}>
      {insights.map((ins,i)=>(
        <R key={i} d={0.5+i*0.1} y={25}>
          <div style={{padding:"24px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`,transition:"border-color 0.3s",cursor:"default",height:"100%"}} onMouseEnter={e=>e.currentTarget.style.borderColor=`${ins.color}30`} onMouseLeave={e=>e.currentTarget.style.borderColor=C.lineDark}>
            <div style={{width:36,height:36,borderRadius:9,background:`${ins.color}12`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}>{ins.icon}</div>
            <p style={{fontFamily:sans,fontSize:14,fontWeight:600,color:C.onDark,margin:"0 0 8px"}}>{ins.title}</p>
            <p style={{fontFamily:sans,fontSize:12,color:C.onDarkMid,lineHeight:1.6,margin:0}}>{ins.text}</p>
          </div>
        </R>
      ))}
    </div>
  </div></section>)
}

function FindingsSection(){const sections=[{n:"01",title:"Search Platform",problem:"Cluttered dashboards overwhelm SIDs — data is buried, discovery is time-consuming.",current:["NLP converts query → overwhelming dashboard","Poor discoverability in visual clutter","SIDs waste time searching within dashboards"],ours:[{b:"Enhanced discoverability",t:" — data surfaces instantly"},{b:"Quick access",t:" — directly to what SIDs need"},{b:"Transparent hierarchy",t:" — clear structure"}],color:C.gold},{n:"02",title:"Narrative Builder",problem:"Creating multimedia content with sponsor integration is complex and time-consuming.",current:["Manual content creation takes hours","Multimedia management is complex","Sponsor integration is error-prone"],ours:[{b:"AI-assisted creation",t:" — posts ready to review"},{b:"Smart sponsor integration",t:" — auto-added"},{b:"Few clicks to publish",t:" — streamlined flow"}],color:C.plum}];return(<section style={{minHeight:"100vh",background:C.bg,padding:"140px 0"}}><div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px"}}><R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.gold,marginBottom:16}}>Research Findings</p></R><R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.text,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 56px"}}>What we discovered —<br/>and how we respond</h2></R>{sections.map((s,si)=>(<R key={si} d={0.15+si*0.1} y={40}><div style={{background:"white",borderRadius:16,overflow:"hidden",border:`1px solid ${C.line}`,display:"flex",marginBottom:40}}><div style={{width:4,background:s.color,flexShrink:0}}/><div style={{flex:1,padding:"32px 36px"}}><div style={{display:"flex",alignItems:"center",gap:14,marginBottom:20}}><span style={{fontFamily:serif,fontSize:32,fontWeight:400,color:C.textFaint}}>{s.n}</span><h3 style={{fontFamily:serif,fontSize:22,fontWeight:400,color:C.text,margin:0}}>{s.title}</h3></div><div style={{padding:"14px 18px",borderRadius:8,background:C.bgWarm,marginBottom:24}}><p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.text,lineHeight:1.5,margin:0}}>{s.problem}</p></div><div style={{display:"grid",gridTemplateColumns:"1fr 40px 1fr",alignItems:"start"}}><div><p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:C.textLight,marginBottom:16}}>Current</p>{s.current.map((c,ci)=>(<div key={ci} style={{display:"flex",gap:8,marginBottom:10}}><div style={{width:4,height:4,borderRadius:"50%",background:C.textLight,flexShrink:0,marginTop:6}}/><p style={{fontFamily:sans,fontSize:13,color:C.textMid,lineHeight:1.5,margin:0}}>{c}</p></div>))}</div><div style={{display:"flex",justifyContent:"center",paddingTop:24}}><svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 10h12M12 6l4 4-4 4" stroke={C.gold} strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg></div><div><p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:C.teal,marginBottom:16}}>Our Direction</p>{s.ours.map((o,oi)=>(<div key={oi} style={{display:"flex",gap:8,marginBottom:10}}><div style={{width:4,height:4,borderRadius:"50%",background:C.teal,flexShrink:0,marginTop:6}}/><p style={{fontFamily:sans,fontSize:13,color:C.textMid,lineHeight:1.5,margin:0}}><strong style={{color:C.text}}>{o.b}</strong>{o.t}</p></div>))}</div></div></div></div></R>))}</div></section>)}

function ApproachSection({scrollY}){const items=[{title:"Insight-First Experience",desc:"Quick access to key information without initiating searches.",color:C.gold},{title:"Clearer Hierarchy",desc:"Prioritize important insights with effortless refinement.",color:C.teal},{title:"Data Transparency",desc:"Full visibility into data provenance and processing.",color:C.copper},{title:"AI-Powered Content",desc:"Smart narrative generation from validated data.",color:C.plum},{title:"Smart Guidance",desc:"Contextual suggestions for undiscovered insights.",color:C.gold},{title:"Approval Workflows",desc:"Built-in verification ensuring accuracy before publish.",color:C.teal}];return(<section style={{minHeight:"100vh",background:C.bgDark,padding:"140px 0",position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:"30%",left:"10%",width:500,height:500,borderRadius:"50%",background:`radial-gradient(circle, ${C.gold}05, transparent 60%)`,filter:"blur(80px)",transform:`translateY(${(scrollY-7000)*0.04}px)`}}/><div style={{maxWidth:1000,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}><R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.goldLight,marginBottom:16}}>Our Approach</p></R><R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.onDark,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 56px"}}>Six principles guiding<br/>the Athlyte experience</h2></R><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>{items.map((item,i)=>(<R key={i} d={0.15+i*0.08} y={30}><div style={{padding:"32px 24px",borderRadius:14,background:C.bgDarkWarm,border:`1px solid ${C.lineDark}`,height:"100%",position:"relative",overflow:"hidden",transition:"border-color 0.4s,transform 0.3s",cursor:"default"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=`${item.color}25`;e.currentTarget.style.transform="translateY(-3px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.lineDark;e.currentTarget.style.transform="translateY(0)"}}><div style={{position:"absolute",top:0,left:0,width:"100%",height:2,background:`linear-gradient(90deg, ${item.color}60, transparent)`}}/><div style={{width:28,height:28,borderRadius:7,background:`${item.color}15`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}><div style={{width:6,height:6,borderRadius:2,background:item.color,transform:"rotate(45deg)"}}/></div><p style={{fontFamily:sans,fontSize:15,fontWeight:600,color:C.onDark,margin:"0 0 8px"}}>{item.title}</p><p style={{fontFamily:sans,fontSize:13,color:C.onDarkMid,lineHeight:1.65,margin:0}}>{item.desc}</p></div></R>))}</div></div></section>)}

/* ════════════════════════════════════════════════════════════════════ */
/* ══ PRODUCT MOCKUPS ═══════════════════════════════════════════════ */
/* ════════════════════════════════════════════════════════════════════ */

/* ── SEARCH PLATFORM MOCKUPS (Dark UI — SID's trusted tool) ──────── */

function SearchInsightFirst(){
  const[ref,vis]=useReveal(0.1);
  const milestones=[
    {player:"Sarah Chen",team:"Florida State",stat:"47 yards from all-time program rushing record",sport:"Women's Soccer",urgency:"high",icon:<IconFlame size={14} color={C.pOrange}/>,demo:true},
    {player:"Marcus Williams",team:"Illinois",stat:"Needs 3 TDs to become all-time leader",sport:"Football",urgency:"high",icon:<IconZap size={14} color={C.pOrange}/>,demo:true},
    {player:"Jordan Rivera",team:"Arkansas",stat:"12-game hitting streak — longest in conference",sport:"Baseball",urgency:"medium",icon:<IconTrendingUp size={14} color={C.pAccent}/>,demo:true},
    {player:"Emma Kowalski",team:"Wisconsin",stat:"200th career assist milestone approaching",sport:"Volleyball",urgency:"medium",icon:<IconTarget size={14} color={C.pAccent}/>,demo:true},
  ];
  const trending=[
    {label:"Conference leaders updated",time:"2m ago"},{label:"Weekend recap stats ready",time:"14m ago"},{label:"3 new career highs detected",time:"1h ago"}
  ];
  return(
    <div ref={ref} style={{padding:"20px",borderRadius:14,background:C.pBg,border:`1px solid ${C.pBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.15)"}}>
      <div style={{overflow:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div>
            <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:C.pTextFaint,margin:"0 0 4px"}}>Welcome back</p>
            <p style={{fontFamily:serif,fontSize:16,fontWeight:400,color:C.pText,margin:0}}>Insight Dashboard</p>
          </div>
          <div style={{display:"flex",gap:8}}>
            {trending.map((t,i)=>(
              <div key={i} style={{padding:"6px 10px",borderRadius:6,background:C.pBg3,border:`1px solid ${C.pBorder}`,opacity:vis?1:0,transition:`opacity 0.5s ease ${0.8+i*0.15}s`}}>
                <p style={{fontFamily:sans,fontSize:10,color:C.pText,margin:0}}>{t.label}</p>
                <p style={{fontFamily:sans,fontSize:9,color:C.pTextFaint,margin:0}}>{t.time}</p>
              </div>
            ))}
          </div>
        </div>
        <p style={{fontFamily:sans,fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:C.pOrange,marginBottom:12}}><IconFlame size={12} color={C.pOrange} style={{marginRight:6}}/> Approaching Milestones</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {milestones.map((m,i)=>(
            <div key={i} style={{padding:"14px 16px",borderRadius:10,background:C.pBg2,border:`1px solid ${C.pBorder}`,cursor:"default",transition:"border-color 0.3s,transform 0.2s",opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(15px)",transitionDelay:`${0.3+i*0.12}s`}} onMouseEnter={e=>{e.currentTarget.style.borderColor=C.pAccent;e.currentTarget.style.transform="translateY(-2px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.pBorder;e.currentTarget.style.transform="translateY(0)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  {m.icon}
                  <p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.pText,margin:0}}>{m.player}{m.demo&&<DemoBadge/>}</p>
                </div>
                {m.urgency==="high"&&<div style={{padding:"2px 8px",borderRadius:4,background:`${C.pOrange}20`,fontFamily:sans,fontSize:9,fontWeight:600,color:C.pOrange}}>URGENT</div>}
              </div>
              <p style={{fontFamily:sans,fontSize:12,color:C.pTextMid,margin:"0 0 8px",lineHeight:1.4}}>{m.stat}</p>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <p style={{fontFamily:sans,fontSize:10,color:C.pTextFaint,margin:0}}>{m.team} · {m.sport}</p>
                <div style={{display:"flex",gap:4}}>
                  <div style={{padding:"3px 8px",borderRadius:4,background:`${C.pAccent}15`,fontFamily:sans,fontSize:9,fontWeight:600,color:C.pAccent,cursor:"pointer"}}>View</div>
                  <div style={{padding:"3px 8px",borderRadius:4,background:`${C.pTeal}15`,fontFamily:sans,fontSize:9,fontWeight:600,color:C.pTeal,cursor:"pointer"}}>Create Narrative →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SearchNLQuery(){
  const[ref,vis]=useReveal(0.1);
  const query="First quarterback to pass 3,000 yards in program history at Florida State";
  const typed=useTypewriter(query,vis,30,600);
  const showResults=typed.length>=query.length;
  return(
    <div ref={ref} style={{padding:"24px",borderRadius:14,background:C.pBg,border:`1px solid ${C.pBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.15)"}}>
      <div style={{overflow:"auto"}}>
        {/* Search bar */}
        <div style={{padding:"12px 16px",borderRadius:10,background:C.pBg2,border:`1px solid ${vis?C.pAccent:C.pBorder}`,marginBottom:24,transition:"border-color 0.3s",display:"flex",alignItems:"center",gap:10}}>
          <IconSearch size={14} color={C.pTextFaint}/>
          <p style={{fontFamily:sans,fontSize:14,color:C.pText,margin:0,flex:1,minHeight:20}}>{typed}<span style={{display:"inline-block",width:2,height:16,background:C.pAccent,marginLeft:1,animation:"blink 1s step-end infinite",verticalAlign:"middle"}}/></p>
        </div>
        {/* Results */}
        {showResults&&(
          <div style={{opacity:showResults?1:0,transition:"opacity 0.6s ease"}}>
            {/* Hero answer */}
            <div style={{padding:"20px",borderRadius:12,background:`linear-gradient(135deg, ${C.pAccent}10, ${C.pBg2})`,border:`1px solid ${C.pAccent}30`,marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:C.pTeal}}/><p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pTeal,margin:0}}>VERIFIED ANSWER</p>
              </div>
              <p style={{fontFamily:serif,fontSize:18,fontWeight:400,color:C.pText,margin:"0 0 6px"}}>DJ Thompson — Season 2024<DemoBadge/></p>
              <p style={{fontFamily:sans,fontSize:13,color:C.pTextMid,margin:"0 0 12px",lineHeight:1.5}}>First QB in Florida State program history to surpass 3,000 passing yards in a single season. Achieved on Nov 18, 2024 vs. Miami. <span style={{fontSize:10,color:C.pOrange,fontStyle:"italic"}}>(Note: Chris Weinke passed 3,103 yds in 1999 — this is demo data)</span></p>
              <div style={{display:"flex",gap:20}}>
                {[{l:"Passing Yards",v:"3,247"},{l:"Touchdowns",v:"28"},{l:"Completion %",v:"67.4%"},{l:"Games",v:"12"}].map((s,i)=>(
                  <div key={i}><p style={{fontFamily:mono,fontSize:18,fontWeight:700,color:C.pAccent,margin:0}}>{s.v}</p><p style={{fontFamily:sans,fontSize:10,color:C.pTextFaint,margin:0}}>{s.l}</p></div>
                ))}
              </div>
            </div>
            {/* Context */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div style={{padding:"14px",borderRadius:8,background:C.pBg2,border:`1px solid ${C.pBorder}`}}>
                <p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pTextFaint,margin:"0 0 8px"}}>ALL-TIME PROGRAM LEADERS</p>
                {[{n:"DJ Thompson",y:"2024",v:"3,247",h:true,demo:true},{n:"Chris Weinke",y:"2000",v:"4,167"},{n:"Jameis Winston",y:"2013",v:"4,057"}].map((r,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:i<2?`1px solid ${C.pBorder}`:"none"}}>
                    <span style={{fontFamily:sans,fontSize:12,color:r.h?C.pAccent:C.pTextMid,fontWeight:r.h?600:400}}>{i+1}. {r.n} ({r.y}){r.demo&&<DemoBadge/>}</span>
                    <span style={{fontFamily:mono,fontSize:12,color:r.h?C.pAccent:C.pText}}>{r.v}</span>
                  </div>
                ))}
              </div>
              <div style={{padding:"14px",borderRadius:8,background:C.pBg2,border:`1px solid ${C.pBorder}`}}>
                <p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pTextFaint,margin:"0 0 8px"}}>ACTIONS</p>
                {[{icon:<IconPenLine size={14}/>,label:"Create Narrative",desc:"Hand off to Narrative Builder",color:C.pTeal},{icon:<IconClipboardList size={14}/>,label:"Add to Media Notes",desc:"Export to press kit",color:C.pAccent},{icon:<IconBarChart size={14}/>,label:"Full Profile",desc:"View DJ Thompson's complete stats",color:C.pOrange}].map((a,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px",borderRadius:6,cursor:"pointer",transition:"background 0.2s",marginBottom:4}} onMouseEnter={e=>e.currentTarget.style.background=C.pBg3} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <span style={{color:a.color}}>{a.icon}</span>
                    <div><p style={{fontFamily:sans,fontSize:12,fontWeight:600,color:a.color,margin:0}}>{a.label}</p><p style={{fontFamily:sans,fontSize:10,color:C.pTextFaint,margin:0}}>{a.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SearchDataTransparency(){
  const[ref,vis]=useReveal(0.1);
  const[expanded,setExpanded]=useState(false);
  return(
    <div ref={ref} style={{padding:"24px",borderRadius:14,background:C.pBg,border:`1px solid ${C.pBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.15)"}}>
      <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:C.pTextFaint,marginBottom:16}}>Data Transparency · Stat Detail View</p>
      <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:20}}>
        {/* Stat card */}
        <div style={{padding:"20px",borderRadius:12,background:C.pBg2,border:`1px solid ${C.pBorder}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
            <div><p style={{fontFamily:serif,fontSize:18,fontWeight:400,color:C.pText,margin:0}}>3,247 Passing Yards<DemoBadge/></p><p style={{fontFamily:sans,fontSize:12,color:C.pTextMid,margin:"2px 0 0"}}>DJ Thompson · Florida State · 2024 Season</p></div>
            <div style={{display:"flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:6,background:`${C.pTeal}15`}}><div style={{width:6,height:6,borderRadius:"50%",background:C.pTeal}}/><span style={{fontFamily:sans,fontSize:11,fontWeight:600,color:C.pTeal}}>Verified</span></div>
          </div>
          {/* Source chain */}
          <p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pTextFaint,margin:"0 0 10px"}}>VERIFICATION CHAIN</p>
          {[{step:"Raw Data",source:"Genius Sports LiveStats",time:"Real-time feed",status:"✓"},{step:"Processing",source:"Athlyte Data Platform",time:"Auto-aggregated",status:"✓"},{step:"Validation",source:"Cross-referenced with NCAA records",time:"< 1 min",status:"✓"},{step:"Historical Context",source:"Program record book (1947–present)",time:"Auto-matched",status:"✓"}].map((s,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 12px",borderRadius:6,background:i%2===0?C.pBg3:"transparent",marginBottom:2,opacity:vis?1:0,transform:vis?"translateX(0)":"translateX(-10px)",transition:`all 0.5s ease ${0.5+i*0.15}s`}}>
              <div style={{width:20,height:20,borderRadius:4,background:`${C.pTeal}15`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:10,color:C.pTeal,flexShrink:0}}>{s.status}</div>
              <div style={{flex:1}}><p style={{fontFamily:sans,fontSize:11,fontWeight:600,color:C.pText,margin:0}}>{s.step}</p><p style={{fontFamily:sans,fontSize:10,color:C.pTextFaint,margin:0}}>{s.source}</p></div>
              <span style={{fontFamily:sans,fontSize:10,color:C.pTextFaint}}>{s.time}</span>
            </div>
          ))}
        </div>
        {/* Metadata panel */}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{padding:"16px",borderRadius:10,background:C.pBg2,border:`1px solid ${C.pBorder}`}}>
            <p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pTextFaint,margin:"0 0 10px"}}>DATA SOURCE</p>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}><div style={{width:28,height:28,borderRadius:6,background:`${C.pTeal}15`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:10,fontWeight:700,color:C.pTeal}}>GS</div><div><p style={{fontFamily:sans,fontSize:12,fontWeight:600,color:C.pText,margin:0}}>Genius Sports</p><p style={{fontFamily:sans,fontSize:10,color:C.pTextFaint,margin:0}}>Official NCAA data partner</p></div></div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:10}}>
              {[{l:"Feed Type",v:"LiveStats"},{l:"Latency",v:"< 2 sec"},{l:"Last Updated",v:"Mar 15, 2026"},{l:"Confidence",v:"99.8%"}].map((m,i)=>(
                <div key={i} style={{padding:"8px",borderRadius:4,background:C.pBg3}}><p style={{fontFamily:sans,fontSize:9,color:C.pTextFaint,margin:0}}>{m.l}</p><p style={{fontFamily:sans,fontSize:11,fontWeight:600,color:C.pText,margin:0}}>{m.v}</p></div>
              ))}
            </div>
          </div>
          <div style={{padding:"16px",borderRadius:10,background:C.pBg2,border:`1px solid ${C.pAccent}30`}}>
            <p style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.pAccent,margin:"0 0 8px"}}>WHY THIS MATTERS FOR SIDs</p>
            <p style={{fontFamily:sans,fontSize:12,color:C.pTextMid,lineHeight:1.6,margin:0}}>Every stat is traceable to its original source. Zero tolerance for inaccuracy — one wrong number erodes years of trust. This chain gives SIDs the confidence to publish.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── NARRATIVE BUILDER MOCKUPS (Light UI — MMR's creative tool) ───── */

function NarrativeAIContent(){
  const[ref,vis]=useReveal(0.1);
  const[tab,setTab]=useState("x");
  const copy={x:"🏈 HISTORY MADE! DJ Thompson becomes the FIRST QB in @FSUFootball history to throw for 3,000+ yards in a single season! 🔥\n\n📊 3,247 yards | 28 TDs | 67.4% completion\n\nWhat a season. What a legacy. #GoNoles #FSU",ig:"[Stat card visual]\n\nFirst. Ever. 🏈\n\nDJ Thompson just made Florida State history — the first QB to reach 3,000 passing yards in a single season.\n\n3,247 yards. 28 touchdowns.\nA season for the record books.\n\n#GoNoles #FSUFootball #CollegeFootball"};
  return(
    <div ref={ref} style={{display:"flex",borderRadius:14,overflow:"hidden",background:C.nBg,border:`1px solid ${C.nBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.06)"}}>
      {/* Left: Editor */}
      <div style={{flex:1,padding:"20px 24px",borderRight:`1px solid ${C.nBorder}`,overflow:"auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:6,height:6,borderRadius:2,background:C.nAccent,transform:"rotate(45deg)"}}/><p style={{fontFamily:serif,fontSize:16,fontWeight:400,color:C.nText,margin:0}}>AI-Generated Post<DemoBadge/></p></div>
          <div style={{padding:"4px 10px",borderRadius:4,background:`${C.nTeal}15`,fontFamily:sans,fontSize:10,fontWeight:600,color:C.nTeal}}>Auto-generated from Search insight</div>
        </div>
        {/* Source insight */}
        <div style={{padding:"10px 14px",borderRadius:8,background:C.nBg2,border:`1px dashed ${C.nBorder}`,marginBottom:16}}>
          <p style={{fontFamily:sans,fontSize:10,color:C.nTextMid,margin:"0 0 4px"}}>Source Insight (via SID Search)</p>
          <p style={{fontFamily:sans,fontSize:12,fontWeight:600,color:C.nText,margin:0}}>DJ Thompson — First QB to pass 3,000 yards in FSU history</p>
        </div>
        {/* Tab selector */}
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {[{id:"x",label:"𝕏 / Twitter"},{id:"ig",label:"Instagram"}].map(t=>(
            <div key={t.id} onClick={()=>setTab(t.id)} style={{padding:"6px 14px",borderRadius:6,background:tab===t.id?C.nAccent:"transparent",border:`1px solid ${tab===t.id?C.nAccent:C.nBorder}`,fontFamily:sans,fontSize:11,fontWeight:600,color:tab===t.id?"white":C.nTextMid,cursor:"pointer",transition:"all 0.2s"}}>{t.label}</div>
          ))}
        </div>
        {/* Content area */}
        <div style={{padding:"14px",borderRadius:8,background:"white",border:`1px solid ${C.nBorder}`,minHeight:140,fontFamily:sans,fontSize:13,color:C.nText,lineHeight:1.6,whiteSpace:"pre-wrap"}}>{copy[tab]}</div>
        {/* Sponsor */}
        <div style={{marginTop:12,padding:"10px 14px",borderRadius:8,background:`${C.nOrange}15`,border:`1px solid ${C.nOrange}40`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}><IconTag size={14} color={C.nOrange}/><div><p style={{fontFamily:sans,fontSize:11,fontWeight:600,color:C.nText,margin:0}}>Sponsor Tag: State Farm</p><p style={{fontFamily:sans,fontSize:10,color:C.nTextMid,margin:0}}>Auto-attached per partnership agreement</p></div></div>
          <div style={{padding:"4px 10px",borderRadius:4,background:C.nTeal,fontFamily:sans,fontSize:10,fontWeight:600,color:"white",cursor:"pointer"}}>✓ Active</div>
        </div>
      </div>
      {/* Right: Preview */}
      <div style={{width:260,padding:"20px",background:C.nBg2,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:C.nTextMid,marginBottom:12}}>Live Preview</p>
        <div style={{width:"100%",padding:"16px",borderRadius:12,background:"white",border:`1px solid ${C.nBorder}`,boxShadow:"0 2px 8px rgba(0,0,0,0.04)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><div style={{width:32,height:32,borderRadius:"50%",background:"#782F40",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:10,fontWeight:700,color:"white"}}>FSU</div><div><p style={{fontFamily:sans,fontSize:11,fontWeight:700,color:C.nText,margin:0}}>FSU Football</p><p style={{fontFamily:sans,fontSize:10,color:C.nTextMid,margin:0}}>@FSUFootball</p></div></div>
          <p style={{fontFamily:sans,fontSize:12,color:C.nText,lineHeight:1.5,margin:"0 0 10px",whiteSpace:"pre-wrap"}}>{copy[tab].slice(0,120)}...</p>
          <div style={{height:100,borderRadius:8,background:"linear-gradient(135deg, #782F40, #CEB888)",display:"flex",alignItems:"center",justifyContent:"center"}}><p style={{fontFamily:serif,fontSize:22,fontWeight:400,color:"white",textAlign:"center"}}>3,247<br/><span style={{fontSize:10,fontWeight:400,letterSpacing:"0.1em"}}>PASSING YARDS</span></p></div>
        </div>
        <div style={{marginTop:16,display:"flex",gap:8,width:"100%"}}>
          <div style={{flex:1,padding:"8px",borderRadius:6,background:C.nAccent,fontFamily:sans,fontSize:11,fontWeight:600,color:"white",textAlign:"center",cursor:"pointer"}}>Submit for Review →</div>
        </div>
      </div>
    </div>
  )
}

function NarrativeSmartGuidance(){
  const[ref,vis]=useReveal(0.1);
  const suggestions=[
    {type:"Milestone Alert",title:"Sarah Chen rushing record attempt — Saturday",desc:"Milestone graphics posted within 10 min of achievement get 3.2× avg engagement",engagement:"3.2×",action:"Prepare Template",color:C.nAccent,icon:<IconFlame size={18} color={C.nAccent}/>,demo:true},
    {type:"Trending Format",title:"Carousel posts outperforming single images",desc:"Multi-slide carousels for stat recaps saw 47% higher saves this month",engagement:"+47%",action:"Try Carousel",color:C.nTeal,icon:<IconBarChart size={18} color={C.nTeal}/>,demo:true},
    {type:"Sponsor Opportunity",title:"State Farm — mid-season recap window",desc:"Sponsor activation deadline in 3 days. Season recap content aligns with brand brief.",engagement:"$$$",action:"Create Recap",color:C.gold,icon:<IconTag size={18} color={C.gold}/>,demo:true},
    {type:"Content Gap",title:"No volleyball content this week",desc:"Wisconsin volleyball is 12-0 — your audience expects coverage. Last post was 8 days ago.",engagement:"Gap",action:"Draft Post",color:C.copper,icon:<IconAlertTriangle size={18} color={C.copper}/>,demo:true},
  ];
  return(
    <div ref={ref} style={{padding:"20px 24px",borderRadius:14,background:C.nBg,border:`1px solid ${C.nBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.06)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div><p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:C.nTextMid,margin:"0 0 4px"}}>Smart Content Guidance</p><p style={{fontFamily:serif,fontSize:18,fontWeight:400,color:C.nText,margin:0}}>What to create next</p></div>
        <div style={{padding:"6px 12px",borderRadius:6,background:C.nBg2,fontFamily:sans,fontSize:11,color:C.nTextMid}}>This week · All sports</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {suggestions.map((s,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:16,padding:"16px",borderRadius:10,background:"white",border:`1px solid ${C.nBorder}`,cursor:"default",transition:"border-color 0.3s,transform 0.2s",opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(12px)",transitionDelay:`${0.3+i*0.12}s`}} onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color;e.currentTarget.style.transform="translateY(-1px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor=C.nBorder;e.currentTarget.style.transform="translateY(0)"}}>
            <div style={{width:40,height:40,borderRadius:10,background:`${s.color}12`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.icon}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}><span style={{fontFamily:sans,fontSize:9,fontWeight:600,letterSpacing:"0.05em",textTransform:"uppercase",color:s.color}}>{s.type}</span></div>
              <p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.nText,margin:"0 0 2px"}}>{s.title}{s.demo&&<DemoBadge/>}</p>
              <p style={{fontFamily:sans,fontSize:11,color:C.nTextMid,margin:0,lineHeight:1.4}}>{s.desc}</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,flexShrink:0}}>
              <div style={{padding:"3px 10px",borderRadius:4,background:`${s.color}12`,fontFamily:sans,fontSize:11,fontWeight:700,color:s.color}}>{s.engagement}</div>
              <div style={{padding:"5px 12px",borderRadius:6,background:s.color,fontFamily:sans,fontSize:10,fontWeight:600,color:"white",cursor:"pointer",whiteSpace:"nowrap"}}>{s.action}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NarrativeApproval(){
  const[ref,vis]=useReveal(0.1);
  const[approved,setApproved]=useState({});
  const queue=[
    {id:1,from:"Jamie L. (MMR)",post:"DJ Thompson 3,000-yard milestone graphic",platform:"𝕏 Twitter",stat:"3,247 passing yards",status:"pending",time:"2 min ago",demo:true},
    {id:2,from:"Alex K. (MMR)",post:"Weekend volleyball recap carousel",platform:"Instagram",stat:"12-0 season record",status:"pending",time:"15 min ago",demo:true},
    {id:3,from:"Jamie L. (MMR)",post:"Sarah Chen rushing yard tracker",platform:"𝕏 Twitter",stat:"1,153 rushing yards",status:"pending",time:"1 hr ago",demo:true},
  ];
  return(
    <div ref={ref} style={{padding:"20px 24px",borderRadius:14,background:C.nBg,border:`1px solid ${C.nBorder}`,boxShadow:"0 12px 40px rgba(26,25,23,0.06)"}}>
      {/* SID Review Queue */}
      <div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
          <div style={{width:28,height:28,borderRadius:7,background:C.bgWarm,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:12,fontWeight:700,color:C.gold}}>S</div>
          <div><p style={{fontFamily:serif,fontSize:16,fontWeight:400,color:C.nText,margin:0}}>SID Review Queue</p><p style={{fontFamily:sans,fontSize:10,color:C.nTextMid,margin:0}}>Approval gatekeeping — verify before publish</p></div>
          <div style={{marginLeft:"auto",padding:"4px 10px",borderRadius:12,background:`${C.copper}15`,fontFamily:sans,fontSize:11,fontWeight:600,color:C.copper}}>{queue.filter(q=>!approved[q.id]).length} pending</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {queue.map((q,i)=>(
            <div key={q.id} style={{padding:"14px 16px",borderRadius:10,background:"white",border:`1px solid ${approved[q.id]?`${C.nTeal}40`:C.nBorder}`,opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(10px)",transition:`all 0.5s ease ${0.3+i*0.1}s`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div>
                  <p style={{fontFamily:sans,fontSize:13,fontWeight:600,color:C.nText,margin:"0 0 2px"}}>{q.post}{q.demo&&<DemoBadge/>}</p>
                  <p style={{fontFamily:sans,fontSize:10,color:C.nTextMid,margin:0}}>{q.from} · {q.platform} · {q.time}</p>
                </div>
                {approved[q.id]?(<div style={{padding:"4px 12px",borderRadius:6,background:`${C.nTeal}15`,fontFamily:sans,fontSize:11,fontWeight:600,color:C.nTeal}}>✓ Approved</div>):null}
              </div>
              {/* Stat highlight */}
              <div style={{padding:"8px 12px",borderRadius:6,background:C.nBg2,marginBottom:10,display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontFamily:sans,fontSize:10,fontWeight:600,color:C.nTextMid}}>Stat to verify:</span>
                <span style={{fontFamily:mono,fontSize:12,fontWeight:600,color:C.nAccent}}>{q.stat}</span>
                <div style={{width:6,height:6,borderRadius:"50%",background:C.pTeal,marginLeft:4}}/><span style={{fontFamily:sans,fontSize:10,color:C.pTeal}}>Genius Sports verified</span>
              </div>
              {!approved[q.id]&&(
                <div style={{display:"flex",gap:8}}>
                  <div onClick={()=>setApproved(p=>({...p,[q.id]:true}))} style={{padding:"6px 16px",borderRadius:6,background:C.nTeal,fontFamily:sans,fontSize:11,fontWeight:600,color:"white",cursor:"pointer",transition:"transform 0.2s"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>✓ Approve & Publish</div>
                  <div style={{padding:"6px 16px",borderRadius:6,background:"transparent",border:`1px solid ${C.nBorder}`,fontFamily:sans,fontSize:11,fontWeight:600,color:C.nTextMid,cursor:"pointer"}}>⚑ Flag for Review</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Product showcase sections ─────────────────────────────────────── */

function SearchPlatformShowcase({scrollY}){
  const TextBlock = ({n,title,desc,dark}) => (
    <div style={{display:"flex",flexDirection:"column",justifyContent:"center",height:"100%"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
        <div style={{width:32,height:32,borderRadius:8,background:dark?`${C.gold}15`:C.bgWarm,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:13,fontWeight:700,color:dark?C.goldLight:C.gold}}>{n}</div>
        <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:dark?C.goldLight:C.gold,margin:0}}>Search Platform</p>
      </div>
      <h3 style={{fontFamily:serif,fontSize:24,fontWeight:400,color:dark?C.onDark:C.text,letterSpacing:"-0.02em",lineHeight:1.2,margin:"0 0 12px"}}>{title}</h3>
      <p style={{fontFamily:sans,fontSize:14,color:dark?C.onDarkMid:C.textMid,lineHeight:1.7,margin:0}}>{desc}</p>
    </div>
  );
  return(
    <section style={{background:C.bg,padding:"140px 0",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"20%",right:"-10%",width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle, ${C.gold}06, transparent 60%)`,filter:"blur(60px)",transform:`translateY(${(scrollY-8000)*0.03}px)`}}/>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}>
        <R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.gold,marginBottom:16}}>Search Platform · SID Experience</p></R>
        <R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.text,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 16px"}}>The SID's trusted<br/>command center</h2></R>
        <R d={0.2}><p style={{fontFamily:sans,fontSize:15,color:C.textMid,lineHeight:1.8,maxWidth:520,marginBottom:80}}>Built for accuracy-first professionals in high-pressure environments. Dense, navigable, fast — a natural extension of the SID's workflow.</p></R>

        {/* Mockup 1: text LEFT, component RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:48,alignItems:"center",marginBottom:100}}>
          <R d={0.1} y={30}><TextBlock n="1" title="Insight-First Dashboard" desc="Milestones, approaching records, and notable stats surface proactively — before the SID even searches. Contextual action triggers let them hand off to Narrative Builder instantly."/></R>
          <R d={0.25} y={40} x={30}><SearchInsightFirst/></R>
        </div>

        {/* Mockup 2: component LEFT, text RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:48,alignItems:"center",marginBottom:100}}>
          <R d={0.1} y={40} x={-30}><SearchNLQuery/></R>
          <R d={0.25} y={30}><TextBlock n="2" title="Natural Language Search" desc="Type a question in plain English. Get a verified hero answer, supporting data, historical context, and one-click actions — all structured for instant comprehension."/></R>
        </div>

        {/* Mockup 3: text LEFT, component RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:48,alignItems:"center"}}>
          <R d={0.1} y={30}><TextBlock n="3" title="Data Transparency & Provenance" desc="Every stat is traceable to its original Genius Sports feed. Verification chain, source metadata, confidence scores, and last-updated timestamps build unshakeable SID trust."/></R>
          <R d={0.25} y={40} x={30}><SearchDataTransparency/></R>
        </div>
      </div>
    </section>
  )
}

function NarrativeBuilderShowcase({scrollY}){
  const TextBlock = ({n,title,desc}) => (
    <div style={{display:"flex",flexDirection:"column",justifyContent:"center",height:"100%"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
        <div style={{width:32,height:32,borderRadius:8,background:`${C.plum}15`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:sans,fontSize:13,fontWeight:700,color:C.plum}}>{n}</div>
        <p style={{fontFamily:sans,fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:C.plum,margin:0}}>Narrative Builder</p>
      </div>
      <h3 style={{fontFamily:serif,fontSize:24,fontWeight:400,color:C.onDark,letterSpacing:"-0.02em",lineHeight:1.2,margin:"0 0 12px"}}>{title}</h3>
      <p style={{fontFamily:sans,fontSize:14,color:C.onDarkMid,lineHeight:1.7,margin:0}}>{desc}</p>
    </div>
  );
  return(
    <section style={{background:C.bgDark,padding:"140px 0",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",bottom:"15%",left:"-5%",width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle, ${C.plum}06, transparent 60%)`,filter:"blur(60px)",transform:`translateY(${(scrollY-10000)*0.03}px)`}}/>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 48px",position:"relative",zIndex:1}}>
        <R d={0}><p style={{fontFamily:sans,fontSize:11,fontWeight:500,letterSpacing:"0.2em",textTransform:"uppercase",color:C.plum,marginBottom:16}}>Narrative Builder · MMR Experience</p></R>
        <R d={0.1}><h2 style={{fontFamily:serif,fontSize:"clamp(2.2rem,4vw,3.2rem)",fontWeight:400,color:C.onDark,letterSpacing:"-0.025em",lineHeight:1.1,margin:"0 0 16px"}}>Where data becomes<br/>stories fans love</h2></R>
        <R d={0.2}><p style={{fontFamily:sans,fontSize:15,color:C.onDarkMid,lineHeight:1.8,maxWidth:520,marginBottom:80}}>Purpose-built for storytellers who need speed, sponsor integration, and multi-platform publishing — powered by AI and validated by the SID approval gate.</p></R>

        {/* Mockup 4: component LEFT, text RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:48,alignItems:"center",marginBottom:100}}>
          <R d={0.1} y={40} x={-30}><NarrativeAIContent/></R>
          <R d={0.25} y={30}><TextBlock n="4" title="AI-Assisted Content Creation" desc="Insights from Search are handed off and the AI generates platform-specific posts with sponsor branding pre-attached. MMRs simply review, tweak, and submit."/></R>
        </div>

        {/* Mockup 5: text LEFT, component RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:48,alignItems:"center",marginBottom:100}}>
          <R d={0.1} y={30}><TextBlock n="5" title="Smart Content Guidance" desc="AI doesn't just create — it suggests what to create. Engagement predictions, content gap alerts, and sponsor activation windows keep MMRs ahead of the content cycle."/></R>
          <R d={0.25} y={40} x={30}><NarrativeSmartGuidance/></R>
        </div>

        {/* Mockup 6: component LEFT, text RIGHT */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:48,alignItems:"center"}}>
          <R d={0.1} y={40} x={-30}><NarrativeApproval/></R>
          <R d={0.25} y={30}><TextBlock n="6" title="Streamlined Approval Workflow" desc="The SID↔MMR handoff — redesigned. MMR submits content, SID sees a queue with stats pre-verified via Genius Sports. One click to approve, publish, and track."/></R>
        </div>
      </div>
    </section>
  )
}

function ClosingSection({scrollY}){
  return(<section style={{height:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:C.bg,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:"50%",left:"50%",width:600,height:600,borderRadius:"50%",border:`1px solid ${C.line}`,transform:`translate(-50%,-50%) translateY(${(scrollY-12000)*0.04}px)`}}/><div style={{position:"absolute",top:"50%",left:"50%",width:300,height:300,borderRadius:"50%",background:`radial-gradient(circle, ${C.gold}08, transparent 60%)`,transform:"translate(-50%,-50%)",filter:"blur(40px)"}}/><div style={{position:"relative",zIndex:1,textAlign:"center"}}><R d={0.1}><div style={{width:40,height:1,background:C.gold,margin:"0 auto 48px"}}/></R><R d={0.25}><h2 style={{fontFamily:serif,fontSize:"clamp(3rem,6vw,5rem)",fontWeight:400,color:C.text,letterSpacing:"-0.04em",margin:0,lineHeight:1}}>Thank You</h2></R><R d={0.4}><p style={{fontFamily:serif,fontSize:"clamp(1.1rem,2vw,1.4rem)",fontWeight:300,color:C.textLight,marginTop:20,letterSpacing:"0.02em"}}>Divami Design Labs × Athlyte</p></R><R d={0.55}><div style={{width:40,height:1,background:C.gold,margin:"48px auto 0"}}/></R></div></section>)
}

/* ════════════════════════════════════════════════════════════════════ */
/* ══ MAIN APP ═══════════════════════════════════════════════════════ */
/* ════════════════════════════════════════════════════════════════════ */

export default function AthlyteNarrative(){
  const[scrollRef,scrollY]=useScroll();
  const[progress,setProgress]=useState(0);
  useEffect(()=>{const el=scrollRef.current;if(!el)return;const h=()=>setProgress(el.scrollTop/(el.scrollHeight-el.clientHeight)||0);el.addEventListener("scroll",h,{passive:true});return()=>el.removeEventListener("scroll",h)},[]);
  return(
    <div style={{height:"100vh",width:"100%",position:"relative",background:C.bgDark}}>
      <div style={{position:"fixed",top:0,left:0,right:0,height:2,zIndex:100}}><div style={{height:"100%",background:`linear-gradient(90deg, ${C.gold}, ${C.teal})`,width:`${progress*100}%`,transition:"width 0.08s linear"}}/></div>
      <div ref={scrollRef} data-scroller style={{height:"100%",overflowY:"auto",overflowX:"hidden"}}>
        <style>{`
          @keyframes breathe{0%,100%{opacity:0.3;transform:scaleY(1)}50%{opacity:0.7;transform:scaleY(1.1)}}
          @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
          *{box-sizing:border-box}
          ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${C.textLight}30;border-radius:3px}
          ::selection{background:${C.gold}30}
        `}</style>
        <Hero scrollY={scrollY}/>
        <LandscapeSection scrollY={scrollY}/>
        <PullQuote text="Despite being a multi-billion dollar industry, collegiate sports communications workflows remain fragmented, manual, and under-resourced." scrollY={scrollY} offset={2400}/>
        <ForcesSection scrollY={scrollY}/>
        <ProblemSection/>
        <PersonasSection/>
        <PullQuote text="SIDs and MMRs are stretched thin — covering dozens of sports with tiny teams, while content demands grow exponentially." scrollY={scrollY} offset={5500}/>
        <CompetitiveSection scrollY={scrollY}/>
        <FindingsSection/>
        <ApproachSection scrollY={scrollY}/>
        <PullQuote text="Principles are only as good as the product they shape. Here's what the Athlyte experience actually looks like." scrollY={scrollY} offset={8000}/>
        <SearchPlatformShowcase scrollY={scrollY}/>
        <NarrativeBuilderShowcase scrollY={scrollY}/>
        <ClosingSection scrollY={scrollY}/>
      </div>
    </div>
  )
}
