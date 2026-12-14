import { useEffect, useMemo, useState } from 'react';
import type { PlannerState, Task } from '../types';
import { loadState, saveState, todayKey } from '../utils/storage';
export function usePlanner(){
 const [state,setState]=useState<PlannerState>(loadState);
 useEffect(()=>saveState(state),[state]);
 const todayTasks=useMemo(()=>state.tasks.filter(t=>t.dueDate===todayKey()),[state.tasks]);
 const toggleTask=(id:string)=>setState(s=>({...s,tasks:s.tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t)}));
 const toggleHabit=(habitId:string,date=todayKey())=>setState(s=>{const current=s.checkIns[date]||[];const next=current.includes(habitId)?current.filter(id=>id!==habitId):[...current,habitId];return {...s,checkIns:{...s.checkIns,[date]:next}}});
 const addTask=(task:Task)=>setState(s=>({...s,tasks:[task,...s.tasks]}));
 const updateTask=(task:Task)=>setState(s=>({...s,tasks:s.tasks.map(t=>t.id===task.id?task:t)}));
 const deleteTask=(id:string)=>setState(s=>({...s,tasks:s.tasks.filter(t=>t.id!==id)}));
 return {state,setState,todayTasks,toggleTask,toggleHabit,addTask,updateTask,deleteTask};
}
