import {useState,useEffect} from 'react';import {ChevronLeft,ChevronRight} from 'lucide-react';import {AnimatePresence,motion} from 'framer-motion';import {school} from '../data/schoolData';
export default function HeroSlider(){const S=school.slides,[i,setI]=useState(0),[p,setP]=useState(false);
const go=d=>setI(v=>(v+d+S.length)%S.length);
useEffect(()=>{if(p)return;const t=setInterval(()=>go(1),5500);return()=>clearInterval(t)},[p]);
const s=S[i];
return <section id="home" tabIndex={0} aria-roledescription="carousel" aria-label="Highlights" onMouseEnter={()=>setP(true)} onMouseLeave={()=>setP(false)}
onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)}} className="relative h-[480px] md:h-[560px] bg-teal-dark text-white overflow-hidden">
<AnimatePresence mode="wait"><motion.div key={i} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.5}} className="absolute inset-0">
<img src={s.img} alt="" className="absolute inset-0 w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-teal-dark via-teal-dark/80 to-teal-dark/20"/>
<div className="relative max-w-6xl mx-auto px-6 md:px-16 h-full flex flex-col justify-center"><h1 className="text-4xl md:text-6xl font-bold max-w-2xl">{s.t}</h1><p className="mt-4 max-w-xl text-lg text-white/90">{s.d}</p>
<a href={s.href} className={`mt-8 w-fit px-7 py-3 rounded-full font-bold ${s.primary?'bg-gold hover:bg-gold-hover text-teal-dark':'border-2 border-white hover:bg-white hover:text-teal'}`}>{s.cta}</a></div></motion.div></AnimatePresence>
{[-1,1].map(d=><button key={d} aria-label={d<0?'Previous slide':'Next slide'} onClick={()=>go(d)} className={`absolute top-1/2 -translate-y-1/2 ${d<0?'left-2':'right-2'} bg-white/20 hover:bg-white/40 rounded-full p-2`}>{d<0?<ChevronLeft/>:<ChevronRight/>}</button>)}
<div className="absolute bottom-5 inset-x-0 flex justify-center gap-2">{S.map((_,k)=><button key={k} aria-label={`Slide ${k+1}`} aria-current={k===i} onClick={()=>setI(k)} className={`h-2.5 rounded-full transition-all ${k===i?'w-8 bg-gold':'w-2.5 bg-white/60'}`}/>)}</div></section>}
