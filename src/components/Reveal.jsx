import {motion} from 'framer-motion';
export default function Reveal({children,className='',delay=0}){return <motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5,delay}}>{children}</motion.div>}
export const Heading=({title,sub})=><Reveal className="mb-10 max-w-2xl"><h2 className="text-3xl md:text-4xl font-bold text-teal">{title}</h2><div className="h-1 w-14 bg-gold mt-3"/>{sub&&<p className="mt-4 text-muted">{sub}</p>}</Reveal>;
