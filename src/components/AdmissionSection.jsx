import {useState} from 'react';import {CheckCircle2} from 'lucide-react';import Reveal,{Heading} from './Reveal';import {school} from '../data/schoolData';
const req=['name','dob','cls','gender','parent','mobile','email'];
const rules={name:v=>v.trim()?'':'Enter the student’s full name.',dob:v=>v?'':'Select the date of birth.',cls:v=>v?'':'Choose a class.',gender:v=>v?'':'Select a gender.',parent:v=>v.trim()?'':'Enter the parent or guardian name.',
mobile:v=>/^[6-9]\d{9}$/.test(v)?'':'Enter a 10-digit Indian mobile number starting with 6–9.',email:v=>/^\S+@\S+\.\S+$/.test(v)?'':'Enter a valid email address.'};
const F=({id,label,err,children})=><div><label htmlFor={id} className="block text-sm font-semibold mb-1">{label}</label>{children}{err&&<p id={id+'-e'} className="text-sm text-brick mt-1" role="alert">{err}</p>}</div>;
export default function AdmissionSection(){
const [f,setF]=useState({}),[e,setE]=useState({}),[st,setSt]=useState('idle');
const set=(k,v)=>{setF(x=>({...x,[k]:v}));if(rules[k])setE(x=>({...x,[k]:rules[k](v)}))};
const inp=k=>({id:k,value:f[k]||'',onChange:x=>set(k,x.target.value),onBlur:x=>set(k,x.target.value),'aria-invalid':!!e[k],'aria-describedby':e[k]?k+'-e':undefined,className:`w-full border rounded-lg px-3 py-2 ${e[k]?'border-brick':'border-gray-300'}`});
const summary=`Admission enquiry - Patna Public School\nStudent: ${f.name}\nDOB: ${f.dob}\nClass: ${f.cls}\nGender: ${f.gender}\nParent: ${f.parent}\nMobile: ${f.mobile}\nEmail: ${f.email}\nPrevious school: ${f.prev||'-'}\nAddress: ${f.address||'-'}\nMessage: ${f.msg||'-'}`;
const submit=async ev=>{ev.preventDefault();const er={};req.forEach(k=>{const m=rules[k](f[k]||'');if(m)er[k]=m});setE(er);if(Object.keys(er).length)return;setSt('sending');
try{const r=await fetch(school.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...f,_subject:'New admission enquiry - Patna Public School',_template:'table',_captcha:'false'})});if(!r.ok)throw 0;setSt('done')}
catch{window.location.href=`mailto:${school.email}?subject=${encodeURIComponent('New admission enquiry - Patna Public School')}&body=${encodeURIComponent(summary)}`;setSt('done')}};
return <section id="admission" className="py-20 bg-tint"><div className="max-w-6xl mx-auto px-4"><Heading title="Admissions 2027–28"/><div className="grid lg:grid-cols-2 gap-10">
<div><Reveal><ol className="space-y-4">{school.steps.map((s,i)=><li key={s} className="flex items-center gap-4"><span className="h-10 w-10 rounded-full bg-teal text-gold font-bold grid place-items-center shrink-0">{i+1}</span><span className="font-semibold">{s}</span></li>)}</ol>
<div className="mt-8 bg-white rounded-xl p-6 shadow-md border-t-4 border-gold"><h3 className="font-bold text-teal mb-3">Documents needed</h3><ul className="list-disc pl-5 space-y-1 text-muted">{school.docs.map(d=><li key={d}>{d}</li>)}</ul></div></Reveal></div>
<Reveal><div className="bg-white rounded-xl p-6 shadow-md">{st==='done'?<div role="status" className="bg-green-50 border border-green-600 text-green-900 rounded-lg p-5"><CheckCircle2 className="mb-2"/><p className="font-bold">Thank you! Your enquiry has been received.</p><p>Our office will call you back within 2 working days.</p>
<div className="mt-4 flex flex-wrap gap-3"><a className="bg-green-700 text-white px-4 py-2 rounded-full font-semibold" href={`${school.whatsapp}?text=${encodeURIComponent(summary)}`}>Also send on WhatsApp</a><a className="border border-green-700 px-4 py-2 rounded-full font-semibold" href={`sms:${school.smsNumber}?body=${encodeURIComponent(summary)}`}>or send by SMS</a></div></div>:
<form onSubmit={submit} noValidate className="grid gap-4"><F id="name" label="Student’s full name *" err={e.name}><input {...inp('name')}/></F>
<div className="grid sm:grid-cols-2 gap-4"><F id="dob" label="Date of birth *" err={e.dob}><input type="date" {...inp('dob')}/></F>
<F id="cls" label="Class applying for *" err={e.cls}><select {...inp('cls')}><option value="">Select</option>{school.classes.map(c=><option key={c}>{c}</option>)}</select></F></div>
<F id="gender" label="Gender *" err={e.gender}><select {...inp('gender')}><option value="">Select</option><option>Girl</option><option>Boy</option><option>Other</option></select></F>
<F id="parent" label="Parent/guardian name *" err={e.parent}><input {...inp('parent')}/></F>
<div className="grid sm:grid-cols-2 gap-4"><F id="mobile" label="Mobile number *" err={e.mobile}><input inputMode="numeric" maxLength={10} {...inp('mobile')}/></F><F id="email" label="Email *" err={e.email}><input type="email" {...inp('email')}/></F></div>
<F id="prev" label="Previous school (optional)"><input {...inp('prev')}/></F><F id="address" label="Address"><textarea rows={2} {...inp('address')}/></F><F id="msg" label="Message (optional)"><textarea rows={2} {...inp('msg')}/></F>
<button disabled={st==='sending'} className="bg-gold hover:bg-gold-hover text-teal-dark font-bold py-3 rounded-full disabled:opacity-60">{st==='sending'?'Sending…':'Send enquiry'}</button></form>}</div></Reveal></div></div></section>}
