import { useState } from 'react';
import { X } from 'lucide-react';
import type { Category,Habit } from '../types';
import { categories } from '../data/seed';
import { makeId,todayKey } from '../utils/storage';
export default function HabitDialog({initial,onClose,onSave}:{initial?:Habit;onClose:()=>void;onSave:(h:Habit)=>void}){
 const [title,setTitle]=useState(initial?.title||'');const [category,setCategory]=useState<Category>(initial?.category||'Mindset');const [frequency,setFrequency]=useState(initial?.frequency||5);
 return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="dialog"><header><div><p className="eyebrow">A RITUAL, ON YOUR TERMS</p><h2>{initial?'Edit habit':'Add a habit'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18}/></button></header><label>Habit name<input autoFocus value={title} onChange={e=>setTitle(e.target.value)} placeholder="What would you like to make a little space for?"/></label><div className="form-row"><label>Category<select value={category} onChange={e=>setCategory(e.target.value as Category)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Weekly target<select value={frequency} onChange={e=>setFrequency(Number(e.target.value))}>{[1,2,3,4,5,6,7].map(n=><option value={n} key={n}>{n===7?'Every day':`${n} days / week`}</option>)}</select></label></div><footer><button className="btn-quiet" onClick={onClose}>Cancel</button><button className="btn-primary" disabled={!title.trim()} onClick={()=>title.trim()&&onSave({id:initial?.id||makeId(),title:title.trim(),category,frequency,createdAt:initial?.createdAt||todayKey()})}>Save habit</button></footer></section></div>;
}
