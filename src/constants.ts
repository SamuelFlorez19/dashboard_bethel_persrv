import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { 
  WashingMachine, Scissors, Shirt, Users, Clock, 
  CheckCircle2, AlertCircle, BarChart3, Info
} from 'lucide-react';

// --- Types ---
export type Area = 'lavanderia' | 'peluqueria' | 'costura';

// --- Constants & Data ---

export const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export const LAUNDRY_DATA = [
  { name: 'Lunes', prendas: 375, voluntarios_m: 10, voluntarios_t: 10, prendas_por_v: 37.5 },
  { name: 'Martes', prendas: 329, voluntarios_m: 10, voluntarios_t: 10, prendas_por_v: 32.9 },
  { name: 'Miércoles', prendas: 357, voluntarios_m: 10, voluntarios_t: 10, prendas_por_v: 35.7 },
  { name: 'Jueves', prendas: 300, voluntarios_m: 10, voluntarios_t: 10, prendas_por_v: 30.0 },
  { name: 'Viernes', prendas: 127, voluntarios_m: 10, voluntarios_t: 5, prendas_por_v: 12.7 },
];

export const PELUQUERIA_DATA = [
  { name: 'Lunes', hombres: 28, mujeres: 0, corte_solo: 22, corte_barba: 8, corte_tinte: 0, tinte_canas: 0, tinte_mechas: 0, tinte_especial: 0 },
  { name: 'Martes', hombres: 12, mujeres: 0, corte_solo: 8, corte_barba: 4, corte_tinte: 0, tinte_canas: 0, tinte_mechas: 0, tinte_especial: 0 },
  { name: 'Miércoles', hombres: 0, mujeres: 100, corte_solo: 74, corte_barba: 0, corte_tinte: 0, tinte_canas: 20, tinte_mechas: 4, tinte_especial: 2 },
  { name: 'Jueves', hombres: 28, mujeres: 0, corte_solo: 22, corte_barba: 8, corte_tinte: 0, tinte_canas: 0, tinte_mechas: 0, tinte_especial: 0 },
  { name: 'Viernes', hombres: 15, mujeres: 0, corte_solo: 9, corte_barba: 6, corte_tinte: 0, tinte_canas: 0, tinte_mechas: 0, tinte_especial: 0 },
];

export const COSTURA_DAILY_DATA = [
  { name: 'Lunes', prendas: 5, voluntarios: 4, relacion: 1.25 },
  { name: 'Martes', prendas: 5, voluntarios: 4, relacion: 1.25 },
  { name: 'Miércoles', prendas: 5, voluntarios: 4, relacion: 1.25 },
  { name: 'Jueves', prendas: 5, voluntarios: 4, relacion: 1.25 },
  { name: 'Viernes', prendas: 5, voluntarios: 4, relacion: 1.25 },
];

export const COSTURA_TASKS = [
  { name: 'Dobladillos', tiempo: 45, icon: '🧵' },
  { name: 'Entubado Botas', tiempo: 60, icon: '👖' },
  { name: 'Entalles', tiempo: 90, icon: '👗' }, // 60-120 avg
  { name: 'Reforzamiento', tiempo: 45, icon: '💪' },
  { name: 'Reparación Desgaste', tiempo: 60, icon: '🩹' },
  { name: 'Botones', tiempo: 15, icon: '🔘' },
  { name: 'Cremalleras', tiempo: 45, icon: '🤐' }, // Estimated
  { name: 'Cuellos Camisa', tiempo: 90, icon: '👔' },
];

export const COSTURA_PERSONNEL = [
  { name: 'Internas', value: 2 },
  { name: 'Externas', value: 6 },
];
