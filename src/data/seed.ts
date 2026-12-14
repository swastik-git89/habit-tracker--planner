import type { Habit, Category, PlannerState } from '../types';
export const categories: Category[] = ['Mindset','Fitness','Self-care','Finance','Productivity'];
export const categoryColors: Record<Category,string> = { Mindset:'#a484b9', Fitness:'#7a9e7e', 'Self-care':'#d97757', Finance:'#e5a93c', Productivity:'#71899c' };
const day = new Date().toISOString().slice(0,10);
export const starterHabits: Habit[] = [
  {id:'h-water',title:'Drink 2.5L water',category:'Fitness',frequency:7,createdAt:day},
  {id:'h-vitamins',title:'Take daily vitamins',category:'Fitness',frequency:7,createdAt:day},
  {id:'h-move',title:'Move your body for 30 min',category:'Fitness',frequency:5,createdAt:day},
  {id:'h-skin',title:'AM + PM skincare ritual',category:'Self-care',frequency:7,createdAt:day},
  {id:'h-read',title:'Read 15 pages',category:'Mindset',frequency:5,createdAt:day},
  {id:'h-money',title:'No-spend check-in',category:'Finance',frequency:3,createdAt:day},
  {id:'h-focus',title:'One deep-work session',category:'Productivity',frequency:5,createdAt:day},
];
export const initialState: PlannerState = {habits:starterHabits,tasks:[],monthlyGoal:'Build a softer, steadier routine',checkIns:{},dailyCheckins:{},challengeDates:[],challengeActive:false,zodiacSign:'Scorpio'};
