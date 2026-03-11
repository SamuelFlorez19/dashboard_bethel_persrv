import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  WashingMachine, Scissors, Shirt, Users, Clock, 
  CheckCircle2, BarChart3, Info, LayoutDashboard,
  ChevronRight, ArrowRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area as ReArea
} from 'recharts';
import { 
  LAUNDRY_DATA, PELUQUERIA_DATA, COSTURA_TASKS, COSTURA_PERSONNEL, COSTURA_DAILY_DATA, COLORS, Area as AreaType 
} from './constants';

// --- Components ---

const ConclusionBox = ({ conclusions }: { conclusions: string[] }) => (
  <div className="mt-8 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
    <h4 className="flex items-center gap-2 text-indigo-900 font-bold mb-4 uppercase tracking-wider text-sm">
      <CheckCircle2 className="w-5 h-5" />
      Conclusiones y Análisis
    </h4>
    <ul className="space-y-3">
      {conclusions.map((text, i) => (
        <li key={i} className="flex items-start gap-3 text-indigo-800 text-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
          {text}
        </li>
      ))}
    </ul>
  </div>
);

const Card = ({ children, title, icon: Icon, className = "" }: { children: React.ReactNode, title?: string, icon?: any, className?: string }) => (
  <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
    {title && (
      <div className="px-6 py-4 border-bottom border-slate-100 flex items-center gap-2 bg-slate-50/50">
        {Icon && <Icon className="w-5 h-5 text-indigo-600" />}
        <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-sm">{title}</h3>
      </div>
    )}
    <div className="p-6">
      {children}
    </div>
  </div>
);

const Stat = ({ label, value, subvalue, icon: Icon, color = "indigo" }: { label: string, value: string | number, subvalue?: string, icon: any, color?: string }) => (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
    <div className={`p-3 rounded-lg bg-${color}-100 text-${color}-600`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="flex items-baseline gap-2">
        <h4 className="text-2xl font-bold text-slate-900">{value}</h4>
        {subvalue && <span className="text-xs text-slate-400">{subvalue}</span>}
      </div>
    </div>
  </div>
);

const LaundryDashboard = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Stat label="Total Prendas Promedio" value="300" subvalue="por semana" icon={WashingMachine} color="blue" />
      <Stat label="Voluntarios Diarios" value="20" subvalue="10 AM / 10 PM" icon={Users} color="emerald" />
      <Stat label="Eficiencia" value="15.2" subvalue="prendas/vol/h" icon={BarChart3} color="amber" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card title="Carga Operativa por Día" icon={BarChart3}>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={LAUNDRY_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Bar name="Prendas Procesadas" dataKey="prendas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
          <p><strong>Glosario:</strong> <b>Prendas Procesadas</b> indica el volumen total de ropa lavada y secada por día.</p>
        </div>
      </Card>

      <Card title="Distribución de Voluntarios" icon={Users}>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={LAUNDRY_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Bar name="Mañana" dataKey="voluntarios_m" fill="#10b981" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar name="Tarde" dataKey="voluntarios_t" fill="#34d399" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-emerald-50 rounded-lg text-sm text-emerald-800">
          <p><strong>Glosario:</strong> <b>Mañana/Tarde</b> indica la cantidad de voluntarios asignados en cada jornada.</p>
        </div>
      </Card>
    </div>

    <Card title="Relación Carga vs Voluntarios" icon={Info}>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={LAUNDRY_DATA}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Legend verticalAlign="top" align="right" />
            <Line name="Prendas por Voluntario" type="monotone" dataKey="prendas_por_v" stroke="#f59e0b" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-4 text-sm text-slate-500 italic">
        * El lunes presenta la mayor presión operativa con 37.5 prendas por voluntario.
      </p>
    </Card>

    <ConclusionBox conclusions={[
      "La mayor presión operativa se concentra los lunes y miércoles, donde el volumen de prendas por voluntario alcanza sus valores máximos.",
      "El jueves representa el escenario más equilibrado entre carga de trabajo y recursos disponibles.",
      "El viernes muestra una disminución significativa del volumen, permitiendo una reducción de voluntarios en la tarde sin afectar el servicio.",
      "El indicador 'prendas por voluntario' es la métrica más representativa para evaluar la carga real del área."
    ]} />
  </div>
);

const PeluqueriaDashboard = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Stat label="Promedio Semanal" value="98" subvalue="personas atendidas" icon={Users} color="indigo" />
      <Stat label="Voluntarios Promedio" value="8.4" subvalue="4.4 Mañ. / 4.0 Tard." icon={Users} color="violet" />
    </div>

    <Card title="Operaciones Especiales" icon={Clock} className="bg-indigo-900 text-white border-none">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl bg-white/10 border border-white/20">
          <h4 className="font-bold text-indigo-200 mb-1">Martes</h4>
          <p className="text-sm">Aseo profundo de 8 am a 12 pm</p>
        </div>
        <div className="p-4 rounded-xl bg-white/10 border border-white/20">
          <h4 className="font-bold text-indigo-200 mb-1">Miércoles</h4>
          <p className="text-sm">Solo atención para mujeres</p>
        </div>
        <div className="p-4 rounded-xl bg-white/10 border border-white/20">
          <h4 className="font-bold text-indigo-200 mb-1">Viernes</h4>
          <p className="text-sm">Reducción de voluntarios en la tarde</p>
        </div>
      </div>
    </Card>

    <div className="grid grid-cols-1 gap-8">
      <Card title="Servicios por Día" icon={Scissors}>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PELUQUERIA_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Bar name="Corte Solo" dataKey="corte_solo" fill="#6366f1" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar name="Corte + Barba" dataKey="corte_barba" fill="#818cf8" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar name="Tinte Canas" dataKey="tinte_canas" fill="#ec4899" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar name="Tinte Mechas" dataKey="tinte_mechas" fill="#f472b6" stackId="a" radius={[0, 0, 0, 0]} />
              <Bar name="Tinte Especial" dataKey="tinte_especial" fill="#fb7185" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-800">
            <p className="font-bold mb-1">Glosario Servicios:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><b>Corte Solo:</b> Servicio básico (Hombres y Mujeres).</li>
              <li><b>Corte + Barba:</b> Arreglo facial (Solo Hombres).</li>
              <li><b>Tinte Canas:</b> Atención mujeres (cada 4 semanas).</li>
              <li><b>Tinte Mechas:</b> Incluye cepillado (cada 4 semanas).</li>
              <li><b>Tinte Especial:</b> Servicio cada 8 días (incluye cepillado).</li>
            </ul>
          </div>
          <div className="p-3 bg-pink-50 rounded-lg text-pink-800">
            <p className="font-bold mb-1">Detalle Miércoles (Mujeres):</p>
            <ul className="list-disc list-inside space-y-1">
              <li>74 Hermanas: Solo corte (cada 2 meses).</li>
              <li>20 Hermanas: Tinte Canas (cada 4 semanas).</li>
              <li>4 Hermanas: Tinte Mechas (cada 4 semanas).</li>
              <li>2 Hermanas: Tinte Especial (cada 8 días).</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>

    <ConclusionBox conclusions={[
      "El miércoles es el día de mayor volumen de atención debido a la jornada exclusiva para mujeres, atendiendo a 100 personas en total.",
      "Los servicios técnicos de tinte se concentran exclusivamente los miércoles, requiriendo mayor tiempo de atención y uso de equipos (secadores, planchas).",
      "Los lunes y jueves presentan la mayor carga de atención para hombres, con un promedio de 28 personas por día.",
      "La operación especial de los martes permite mantener los estándares de higiene sin afectar el flujo de atención principal."
    ]} />
  </div>
);

const CosturaDashboard = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Stat label="Personal Total" value="8" subvalue="2 Int. / 6 Ext." icon={Users} color="rose" />
      <Stat label="Flujo Diario" value="5" subvalue="prendas promedio" icon={Shirt} color="pink" />
      <Stat label="Personal Diario" value="4" subvalue="colaboradores" icon={Clock} color="orange" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card title="Relación Voluntarios vs Operación" icon={BarChart3}>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={COSTURA_DAILY_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Bar name="Prendas" dataKey="prendas" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              <Bar name="Personal" dataKey="voluntarios" fill="#fb7185" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-rose-50 rounded-lg text-sm text-rose-800">
          <p><strong>Glosario:</strong> <b>Prendas</b> indica el flujo diario de arreglos. <b>Personal</b> es la cantidad de colaboradores presentes por día.</p>
        </div>
      </Card>

      <Card title="Tiempos de Ejecución (Minutos)" icon={Clock}>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={COSTURA_TASKS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis type="number" axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} />
              <Tooltip />
              <Bar name="Minutos" dataKey="tiempo" fill="#f43f5e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card title="Distribución de Personal" icon={Users}>
        <div className="h-[250px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={COSTURA_PERSONNEL}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {COSTURA_PERSONNEL.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Proceso Operativo (Hub)" icon={LayoutDashboard}>
        <div className="space-y-4">
          {[
            { step: "01", title: "Ingreso", desc: "Recepción y registro en Hub." },
            { step: "02", title: "Etiquetado", desc: "Asignación de referencia." },
            { step: "03", title: "Ejecución", desc: "Realización del trabajo." },
            { step: "04", title: "Entrega", desc: "Control de calidad y salida." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-100">
              <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                {item.step}
              </div>
              <div>
                <h5 className="font-bold text-xs text-slate-900">{item.title}</h5>
                <p className="text-[10px] text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>

    <ConclusionBox conclusions={[
      "El área cuenta con una capacidad instalada de 8 personas, operando eficientemente con 4 colaboradores diarios para un flujo de 5 prendas.",
      "La relación de 1.25 prendas por colaborador permite dedicar el tiempo necesario a trabajos complejos como entalles (90 min) o cuellos (90 min).",
      "El sistema Hub garantiza la trazabilidad total, evitando pérdidas y asegurando el cumplimiento de los tiempos estimados.",
      "Los proyectos especiales (delantales, forros) se integran sin afectar el flujo diario gracias a la distribución de personal externo."
    ]} />
  </div>
);

export default function App() {
  const [activeArea, setActiveArea] = useState<AreaType>('lavanderia');

  const areas = [
    { id: 'lavanderia', name: 'Lavandería', icon: WashingMachine, color: 'blue' },
    { id: 'peluqueria', name: 'Peluquería', icon: Scissors, color: 'indigo' },
    { id: 'costura', name: 'Costura', icon: Shirt, color: 'rose' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900">PERSRV Bethel</h1>
              <p className="text-slate-500 font-medium flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                Modelo Operativo
              </p>
            </div>
            
            <nav className="flex p-1 bg-slate-100 rounded-xl">
              {areas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => setActiveArea(area.id as AreaType)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200
                    ${activeArea === area.id 
                      ? `bg-white text-${area.color}-600 shadow-sm` 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}
                  `}
                >
                  <area.icon className="w-4 h-4" />
                  {area.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                {areas.find(a => a.id === activeArea)?.name}
                <span className="px-2 py-1 bg-slate-200 text-slate-600 text-[10px] uppercase tracking-widest rounded-md">Dashboard</span>
              </h2>
              <div className="text-xs text-slate-400 font-mono">
                Actualizado: 04 de marzo de 2026
              </div>
            </div>

            {activeArea === 'lavanderia' && <LaundryDashboard />}
            {activeArea === 'peluqueria' && <PeluqueriaDashboard />}
            {activeArea === 'costura' && <CosturaDashboard />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            © 2026 PERSRV Bethel - Sistema de Gestión Operativa
          </p>
        </div>
      </footer>
    </div>
  );
}
