import {Phone,MessageCircle,FileText} from 'lucide-react';import {school as s} from '../data/schoolData';
export default function MobileQuickBar(){const b='flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-bold';
return <div className="md:hidden fixed bottom-0 inset-x-0 z-40 flex shadow-[0_-2px_10px_rgba(0,0,0,.2)]"><a href={s.phoneHref} className={`${b} bg-teal text-white`}><Phone size={18}/>Call Now</a><a href={s.whatsapp} className={`${b} bg-green-700 text-white`}><MessageCircle size={18}/>WhatsApp</a>
<a href="#admission" className={`${b} bg-gold text-teal-dark`}><FileText size={18}/>Apply Now</a></div>}
