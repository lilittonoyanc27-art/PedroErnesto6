import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Book, 
  Info, 
  ChevronRight, 
  Target,
  Trophy,
  User,
  ShieldCheck
} from 'lucide-react';
import FootballPenaltyGame from './FootballPenaltyGame';

export type AppScreen = 'menu' | 'rules' | 'game';

function MainMenu({ setScreen }: { setScreen: (s: AppScreen) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24 text-center space-y-20">
      <div className="space-y-6">
        <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex p-4 bg-emerald-500/10 rounded-3xl text-emerald-600 shadow-inner border border-emerald-500/20"
        >
           <Target className="w-12 h-12" />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-8xl font-black text-slate-900 tracking-tighter uppercase italic leading-[0.8]">
            Por vs Para: <br/><span className="text-emerald-600">Պենալտի</span>
          </h1>
          <p className="text-[10px] sm:text-xl font-bold text-slate-400 uppercase tracking-[0.2em] sm:tracking-[0.4em] pt-4">
            Pedro vs Ernesto • Football Cup
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <motion.button 
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('rules')}
          className="group bg-white p-6 sm:p-12 rounded-[48px] shadow-2xl border-2 border-slate-50 text-left space-y-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full translate-x-12 -translate-y-12 transition-transform group-hover:scale-150" />
          <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white shadow-xl rotate-3 group-hover:rotate-12 transition-all">
             <Book className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tighter text-slate-900 group-hover:text-emerald-600 transition-colors">Բայերի Կանոններ</h3>
            <p className="text-slate-400 font-bold italic leading-tight text-sm sm:text-base">Ինչպես տարբերել Por և Para բայերը:</p>
          </div>
          <div className="flex items-center gap-2 text-emerald-600 font-black uppercase text-[10px] tracking-widest pt-4">
             Սովորել <ChevronRight className="w-4 h-4" />
          </div>
        </motion.button>

        <motion.button 
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('game')}
          className="group bg-slate-900 p-6 sm:p-12 rounded-[48px] shadow-2xl text-left space-y-6 relative overflow-hidden text-white"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-12 -translate-y-12 transition-transform group-hover:scale-150" />
          <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center text-white shadow-xl rotate-3 group-hover:rotate-12 transition-all">
             <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tighter">Սկսել Խաղը</h3>
            <p className="text-white/60 font-bold italic leading-tight text-sm sm:text-base">Օգնիր հերոսներին հաղթել չեմպիոնատում: 15 փուլ:</p>
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-black uppercase text-xs tracking-widest pt-4">
             Մեկնարկ <ChevronRight className="w-4 h-4" />
          </div>
        </motion.button>
      </div>
    </div>
  );
}

function RulesView({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24 space-y-12">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition-colors font-black uppercase text-xs tracking-widest">
         <ArrowLeft className="w-4 h-4" /> ԵՏ
      </button>
      <div className="space-y-12">
        <h2 className="text-3xl sm:text-7xl font-black uppercase italic tracking-tighter">Por vs <span className="text-emerald-600">Para</span></h2>
        
        <div className="grid md:grid-cols-2 gap-8">
           <RuleCard 
            title="Por (Պատճառ / Միջոց)"
            icon={<User className="w-6 h-6 text-emerald-600" />}
            items={[
              { es: "Cause/Motive", hy: "Պատճառ կամ մոտիվ (նրա պատճառով):" },
              { es: "Duration", hy: "Տևողություն (երկու ժամով):" },
              { es: "Exchange", hy: "Փոխանակում կամ գին:" },
              { es: "Through/By", hy: "Տարածության միջով կամ միջոցով (հեռախոսով):" }
            ]}
           />
           <RuleCard 
            title="Para (Նպատակ / Ուղղություն)"
            icon={<ShieldCheck className="w-6 h-6 text-amber-600" />}
            items={[
              { es: "Goal/Purpose", hy: "Նպատակ (սովորելու համար):" },
              { es: "Recipient", hy: "Շահառու (քեզ համար):" },
              { es: "Deadline", hy: "Վերջնաժամկետ (մինչև վաղը):" },
              { es: "Destination", hy: "Ուղղություն կամ վերջնակետ:" }
            ]}
           />
        </div>
      </div>
    </div>
  );
}

function RuleCard({ title, items, icon }: { title: string, items: {es: string, hy: string}[], icon: any }) {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-xl border border-slate-50 space-y-6">
      <div className="flex items-center gap-3 border-b pb-4">
        {icon}
        <h3 className="text-xl sm:text-2xl font-black uppercase italic text-slate-900">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map(it => (
          <div key={it.es}>
             <span className="text-emerald-600 font-black text-lg sm:text-xl italic">{it.es}:</span>
             <p className="text-slate-500 font-bold text-sm sm:text-base">{it.hy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArrowLeft(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('menu');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {screen === 'menu' && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <MainMenu setScreen={setScreen} />
          </motion.div>
        )}
        
        {screen === 'rules' && (
          <motion.div key="rules" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <RulesView onBack={() => setScreen('menu')} />
          </motion.div>
        )}

        {screen === 'game' && (
          <motion.div key="game" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <FootballPenaltyGame onBack={() => setScreen('menu')} />
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-2xl border border-emerald-50 shadow-2xl rounded-full px-8 py-4 flex items-center gap-10">
        <NavButton active={screen === 'menu'} icon={<Home />} onClick={() => setScreen('menu')} label="Մենյու" />
        <NavButton active={screen === 'rules'} icon={<Book />} onClick={() => setScreen('rules')} label="Կանոններ" />
        <NavButton active={screen === 'game'} icon={<Trophy />} onClick={() => setScreen('game')} label="Խաղ" />
      </nav>

      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-50">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-50 rounded-full blur-[120px]" />
      </div>

      <footer className="py-20 text-center pb-32">
        <div className="flex items-center justify-center gap-2 text-slate-300 font-black uppercase text-[10px] tracking-[0.5em]">
           <Info className="w-4 h-4" /> PEDRO & ERNESTO • 2026
        </div>
      </footer>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 group relative transition-all ${active ? 'scale-110' : 'opacity-40 hover:opacity-100'}`}
    >
      <div className={`p-2.5 rounded-2xl transition-all ${active ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100' : 'text-slate-600'}`}>
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <span className={`text-[9px] font-black uppercase tracking-widest ${active ? 'text-emerald-600' : 'text-slate-400'}`}>
        {label}
      </span>
    </button>
  );
}

