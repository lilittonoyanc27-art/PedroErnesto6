import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  XCircle, 
  CheckCircle2, 
  Target, 
  User, 
  Shield,
  Activity,
  Sword,
  Search
} from 'lucide-react';
import { FOOTBALL_DATA, FootballChallenge } from './footballData';

interface FootballPenaltyGameProps {
  onBack: () => void;
}

export default function FootballPenaltyGame({ onBack }: FootballPenaltyGameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [shotResult, setShotResult] = useState<'none' | 'goal' | 'miss'>('none');
  const [ballState, setBallState] = useState<'initial' | 'moving'>('initial');

  const currentChallenge = FOOTBALL_DATA[currentIdx];

  const handleStart = () => setGameState('playing');

  const handleChoice = (val: string, isCorrect: boolean) => {
    if (isSubmitted) return;
    setSelectedOption(val);
    setIsSubmitted(true);
    setBallState('moving');
    
    setTimeout(() => {
      if (isCorrect) {
        setShotResult('goal');
        setScore(s => s + 1);
      } else {
        setShotResult('miss');
      }
    }, 600);
  };

  const handleNext = () => {
    if (currentIdx < FOOTBALL_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setIsSubmitted(false);
      setSelectedOption(null);
      setShotResult('none');
      setBallState('initial');
    } else {
      setGameState('result');
    }
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setGameState('intro');
    setIsSubmitted(false);
    setSelectedOption(null);
    setShotResult('none');
    setBallState('initial');
  };

  return (
    <div className="min-h-screen bg-[#0a2a12] text-white selection:bg-emerald-500/30 overflow-x-hidden font-sans">
      {/* Stadium Lightning Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-12"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-6"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse" />
                <div className="relative p-6 bg-white/5 border border-white/10 rounded-full shadow-2xl">
                   <Target className="w-20 h-20 text-emerald-400 rotate-12" />
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-8xl font-black tracking-tighter uppercase italic bg-gradient-to-br from-white via-emerald-200 to-slate-500 bg-clip-text text-transparent leading-[0.9]">
                  Por vs Para<br/>
                  <span className="text-emerald-400 font-black">Պենալտի</span>
                </h1>
                <p className="text-emerald-300/60 font-bold tracking-[0.6em] uppercase text-[10px] sm:text-xs">
                  Pedro & Ernesto Football Challenge
                </p>
              </div>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-6 max-w-2xl w-full">
               <div className="flex-1 min-w-[200px] p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md text-left space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
                    <User className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-black uppercase italic">Պեդրո</h3>
                  <p className="text-xs text-slate-400 font-medium italic">Պեդրոն կհարցնի պատճառների և փոխանակումների մասին (Por):</p>
               </div>
               <div className="flex-1 min-w-[200px] p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md text-left space-y-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-2xl flex items-center justify-center">
                    <User className="text-amber-400" />
                  </div>
                  <h3 className="text-xl font-black uppercase italic">Էռնեստո</h3>
                  <p className="text-xs text-slate-400 font-medium italic">Էռնեստոն կհարցնի նպատակների և ժամկետների մասին (Para):</p>
               </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="px-16 py-8 bg-emerald-500 text-black font-black uppercase tracking-[0.2em] rounded-full shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:bg-white transition-colors"
            >
              Սկսել Խաղը
            </motion.button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:py-16 flex flex-col min-h-screen"
          >
            {/* HUD */}
            <div className="flex justify-between items-center mb-12">
               <div className="flex items-center gap-4">
                  <button onClick={onBack} className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                     <RotateCcw className="w-5 h-5 text-slate-400" />
                  </button>
                  <div>
                    <p className="text-emerald-400 font-black uppercase text-[10px] tracking-widest">Փուլ {currentIdx + 1} / {FOOTBALL_DATA.length}</p>
                    <p className="text-xl font-black italic uppercase">{currentChallenge.situation}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 text-center min-w-[100px]">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">ՀԱՇԻՎ</p>
                     <p className="text-2xl font-black leading-none">{score}</p>
                  </div>
               </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 flex-1 items-start">
               {/* 3D-ish Football Scene */}
               <div className="relative aspect-[4/3] bg-emerald-900/20 rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
                  {/* Grass Pattern */}
                  <div className="absolute inset-0 opacity-20" 
                       style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 80px)' }} />
                  
                  {/* Goal Post */}
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-4/5 h-1/2 border-4 border-white/40 border-b-0 rounded-t-xl">
                     <div className="absolute inset-0 bg-white/5" 
                          style={{ backgroundImage: 'linear-gradient(45deg, transparent 45%, white 45%, white 55%, transparent 55%)', backgroundSize: '10px 10px' }} />
                  </div>

                  {/* Character */}
                  <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                     <motion.div 
                        key={currentIdx}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative"
                     >
                        <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center border-4 ${currentChallenge.character === 'Pedro' ? 'bg-indigo-500 border-indigo-300 shadow-[0_0_40px_rgba(99,102,241,0.4)]' : 'bg-amber-500 border-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.4)]'}`}>
                           <User className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                        </div>
                        <div className="absolute -bottom-2 bg-white text-black px-4 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-xl">
                           {currentChallenge.character}
                        </div>
                     </motion.div>
                  </div>

                  {/* The Ball */}
                  <motion.div 
                    initial={false}
                    animate={ballState === 'initial' ? { x: 0, y: 150, scale: 1 } : { x: shotResult === 'miss' ? -100 : 0, y: -50, scale: 0.5 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl z-20"
                  >
                     <Activity className="w-10 h-10 text-emerald-900/40" />
                     <div className="absolute inset-0 border-2 border-black/10 rounded-full" />
                  </motion.div>

                  {/* Result Indicators */}
                  <AnimatePresence>
                    {shotResult === 'goal' && (
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center z-30"
                      >
                         <h2 className="text-8xl sm:text-[12rem] font-black italic uppercase tracking-tighter text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.5)] bg-black/40 backdrop-blur-sm w-full text-center">ԳՈՈՈԼ</h2>
                      </motion.div>
                    )}
                    {shotResult === 'miss' && (
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center z-30"
                      >
                         <h2 className="text-8xl sm:text-[12rem] font-black italic uppercase tracking-tighter text-rose-500 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)] bg-black/40 backdrop-blur-sm w-full text-center">ՍԽԱԼ</h2>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>

               {/* Interaction Panel */}
               <div className="flex flex-col h-full space-y-8">
                  <div className="space-y-4">
                     <p className="text-emerald-400 font-black uppercase text-[10px] tracking-widest flex items-center gap-2">
                        <User className="w-4 h-4" /> {currentChallenge.character}-ի հարցը
                     </p>
                     <h2 className="text-2xl sm:text-5xl font-black italic tracking-tight leading-none uppercase">
                        {currentChallenge.question}
                     </h2>
                     <p className="text-slate-400 font-bold italic text-sm sm:text-lg">
                        {currentChallenge.translation}
                     </p>
                  </div>

                  <div className="grid gap-4">
                     {currentChallenge.options.map((opt) => (
                       <motion.button
                         key={opt.value}
                         disabled={isSubmitted}
                         whileHover={!isSubmitted ? { scale: 1.02, x: 10 } : {}}
                         onClick={() => handleChoice(opt.value, opt.correct)}
                         className={`group relative p-8 sm:p-12 rounded-[2.5rem] border-2 text-left transition-all ${
                           isSubmitted
                             ? opt.correct
                               ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.2)]'
                               : opt.value === selectedOption
                               ? 'bg-rose-500/20 border-rose-500 text-rose-400 shadow-[0_0_40px_rgba(244,63,94,0.2)]'
                               : 'bg-white/5 border-white/5 text-slate-500 opacity-50'
                             : 'bg-white/5 border-white/10 hover:border-emerald-500 hover:bg-white/10'
                         }`}
                       >
                          <div className="relative z-10 flex justify-between items-center">
                             <span className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase">{opt.text}</span>
                             {isSubmitted && opt.correct && <CheckCircle2 className="w-8 h-8" />}
                             {isSubmitted && !opt.correct && opt.value === selectedOption && <XCircle className="w-8 h-8" />}
                          </div>
                          {!isSubmitted && (
                            <div className="absolute inset-y-0 left-0 w-2 bg-transparent group-hover:bg-emerald-500 transition-all rounded-full m-2" />
                          )}
                       </motion.button>
                     ))}
                  </div>

                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 sm:p-12 bg-white/5 border border-white/10 rounded-[3rem] space-y-6 backdrop-blur-xl"
                      >
                         <div className="space-y-2">
                            <p className="text-emerald-400 font-black uppercase text-[10px] tracking-widest">Մեկնաբանություն</p>
                            <p className="text-white font-medium italic text-lg sm:text-2xl leading-tight">
                              «{currentChallenge.explanation}»
                            </p>
                         </div>
                         <button 
                           onClick={handleNext}
                           className="w-full py-6 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl flex items-center justify-center gap-3"
                         >
                            Շարունակել <ChevronRight />
                         </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            </div>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 min-h-screen flex items-center justify-center p-6 text-center"
          >
            <div className="max-w-2xl w-full bg-slate-900/90 rounded-[4rem] p-12 sm:p-24 border border-white/10 space-y-12 shadow-2xl relative overflow-hidden backdrop-blur-3xl">
               <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
               <Trophy className="w-32 h-32 mx-auto text-amber-400 drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]" />
               <div className="space-y-4">
                  <h2 className="text-4xl sm:text-7xl font-black uppercase italic tracking-tighter">Չեմպիոնատն ավարտված է</h2>
                  <p className="text-emerald-400 font-bold uppercase tracking-[0.4em] text-xs">Պեդրոն և Էռնեստոն շնորհավորում են քեզ:</p>
               </div>
               
               <div className="bg-white/5 p-12 rounded-[3.5rem] border border-white/5">
                  <p className="text-emerald-400 font-black text-8xl sm:text-[10rem] leading-none">{score}/{FOOTBALL_DATA.length}</p>
                  <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.6em] mt-6">ՀԱՂԹԱԿԱՆ ԳՈԼԵՐ</p>
               </div>

               <div className="flex flex-col gap-4">
                  <button 
                    onClick={resetGame}
                    className="bg-emerald-500 text-black py-8 rounded-full font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-[0_20px_50px_rgba(16,185,129,0.3)] flex items-center justify-center gap-3"
                  >
                     <RotateCcw /> ՆՈՐԻՑ ԽԱՂԱԼ
                  </button>
                  <button 
                    onClick={onBack}
                    className="text-slate-500 font-black uppercase text-[10px] tracking-widest pt-6 hover:text-white transition-colors"
                  >
                    ՎԵՐԱԴԱՌՆԱԼ ՄԵՆՅՈՒ
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
