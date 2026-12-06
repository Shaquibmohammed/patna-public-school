import {school} from '../data/schoolData';
export default function NoticeTicker(){const items=[...school.notices,...school.notices];
return <div className="tickwrap bg-brick text-white flex items-center overflow-hidden text-sm"><span className="bg-brick-dark px-4 py-2 font-bold z-10 shrink-0">Notices</span>
<div className="overflow-hidden flex-1"><div className="ticker flex w-max whitespace-nowrap">{items.map((n,i)=><span key={i} className="px-8 py-2" aria-hidden={i>=school.notices.length}>{n}</span>)}</div></div></div>}
