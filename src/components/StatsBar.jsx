import Reveal from './Reveal';import {school} from '../data/schoolData';
export default function StatsBar(){return <section className="bg-teal"><div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
{school.stats.map(([n,l],i)=><Reveal key={l} delay={i*.08}><div className="font-head text-4xl font-bold text-gold">{n}</div><div className="text-white/90 text-sm mt-1">{l}</div></Reveal>)}</div></section>}
