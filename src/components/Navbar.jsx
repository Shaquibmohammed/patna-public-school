import {useState} from 'react';import {Menu,X} from 'lucide-react';import {AnimatePresence,motion} from 'framer-motion';import {school} from '../data/schoolData';
const links=[['Home','#home'],['About Us','#about'],['Academics','#academics'],['Facilities','#facilities'],['Contact','#contact']];
export default function Navbar(){const [o,setO]=useState(false);
return <header className="sticky top-0 z-40 bg-white shadow-sm"><nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between" aria-label="Main">
<a href="#home" className="flex items-center gap-3"><span className="h-11 w-11 rounded-full bg-teal text-gold font-head font-bold text-xl grid place-items-center ring-2 ring-gold">P</span>
<span><span className="block font-head font-bold text-teal leading-tight">{school.name}</span><span className="block text-[11px] text-muted">{school.affiliation}</span></span></a>
<div className="hidden lg:flex items-center gap-6 font-semibold text-sm">{links.map(([l,h])=><a key={h} href={h} className="hover:text-teal">{l}</a>)}<a href="#admission" className="bg-gold hover:bg-gold-hover text-teal-dark px-5 py-2 rounded-full font-bold">Apply Now</a></div>
<button className="lg:hidden p-2" aria-label="Toggle menu" aria-expanded={o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></nav>
<AnimatePresence>{o&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="lg:hidden overflow-hidden border-t bg-white"><div className="px-4 py-3 flex flex-col gap-1">
{links.map(([l,h])=><a key={h} href={h} onClick={()=>setO(false)} className="py-3 font-semibold border-b border-tint">{l}</a>)}<a href="#admission" onClick={()=>setO(false)} className="mt-2 text-center bg-gold text-teal-dark py-3 rounded-full font-bold">Apply Now</a></div></motion.div>}</AnimatePresence></header>}
