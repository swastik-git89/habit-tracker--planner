import type { PlannerState } from '../types';
import { initialState } from '../data/seed';
const KEY='solace-planner-v1';
export function loadState(): PlannerState { try { const raw=localStorage.getItem(KEY); if(!raw)return initialState; const parsed=JSON.parse(raw) as Partial<PlannerState>; return {habits:Array.isArray(parsed.habits)?parsed.habits:initialState.habits,tasks:Array.isArray(parsed.tasks)?parsed.tasks:[],monthlyGoal:parsed.monthlyGoal||initialState.monthlyGoal,checkIns:parsed.checkIns&&typeof parsed.checkIns==='object'?parsed.checkIns:{},dailyCheckins:parsed.dailyCheckins&&typeof parsed.dailyCheckins==='object'?parsed.dailyCheckins:{},challengeDates:Array.isArray(parsed.challengeDates)?parsed.challengeDates:[],challengeActive:parsed.challengeActive===true,zodiacSign:parsed.zodiacSign||'Scorpio'}; } catch { return initialState; } }
export function saveState(state: PlannerState) { try { localStorage.setItem(KEY,JSON.stringify(state)); } catch { /* Storage may be unavailable in private browsing. */ } }
const localKey=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const todayKey=()=>localKey(new Date());
export const dateOffset=(offset:number)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return localKey(d)};
export const makeId=()=>globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
