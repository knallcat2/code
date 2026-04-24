import { useState } from 'react';
import { Activity, Shield, Crosshair, Zap, Eye, Building2, User } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

import { ESPER_CLASSES, TOWER_STRUCTURE, PERSONNEL, MONSTER_GRADES } from './data';
import { cn } from './lib/utils';

export default function App() {
  const [selectedPersonnelId, setSelectedPersonnelId] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <div className="min-h-screen border-8 border-surface-500 bg-surface-900 overflow-x-hidden selection:bg-brand-500/30">
      {/* Dynamic Header */}
      <motion.header
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 right-0 z-50 bg-surface-800 border-b border-surface-300"
      >
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-brand-500 animate-pulse"></div>
            <span className="font-black text-2xl tracking-tighter uppercase">The Co:DE</span>
          </div>
          <nav className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-[0.2em] text-surface-400">
            <a href="#about" className="hover:text-white transition-colors">Mission</a>
            <a href="#classes" className="hover:text-white transition-colors">Classification</a>
            <a href="#tower" className="hover:text-white transition-colors">Facility</a>
            <a href="#personnel" className="hover:text-brand-400 transition-colors">Clearance</a>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px]"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-brand-900 bg-brand-950 text-brand-500 text-[10px] font-mono uppercase tracking-[0.2em] mb-8"
          >
            <div className="w-2 h-2 bg-brand-500 animate-pulse rounded-none"></div>
            <span>Global Security Protocol Active</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none mb-6 text-white"
          >
            Protecting the <span className="text-gradient">Future.</span><br />
            Innovating <span className="text-brand-gradient">Humanity.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg text-surface-400 font-mono tracking-widest max-w-2xl mx-auto mb-10"
          >
            코드 코퍼레이션(Code Corporation)은 에스퍼(Esper)의 위협으로부터 인류를 보호하고, 진화의 새로운 방향성을 제시합니다.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex justify-center gap-6"
          >
            <a href="#about" className="px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest border-2 border-white hover:bg-transparent hover:text-white transition-colors">
              Enter The Portal
            </a>
            <a href="#tower" className="px-8 py-4 border-2 border-surface-400 text-surface-400 font-black text-xs uppercase tracking-widest hover:border-white hover:text-white transition-colors">
              Explore Facilities
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 border-t border-surface-700/50 bg-gradient-to-b from-surface-900 to-surface-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 text-white leading-none">진화와 위협의 경계.<br />우리가 통제합니다.</h2>
              <div className="space-y-6 text-[#d4d4d8]">
                <p>
                  <strong className="text-white block font-black uppercase tracking-tighter mb-1">에스퍼 (Esper)</strong>
                  선천적인 잠재력이 특정한 '트리거'와 결합하여 발현되는 초능력자. 능력이 발현되는 순간부터 거대한 물리적, 정신적 변화를 겪게 됩니다. 발현 초기의 통제 실패나 능력의 잔해는 사회적 재난으로 직결됩니다.
                </p>
                <p>
                  <strong className="text-white block font-black uppercase tracking-tighter mb-1">가이드 (Guide)</strong>
                  에스퍼의 폭주를 막고 정신과 신체를 안정화시키는 희귀 인력. 전 세계적인 인력 부족 상태이며, 가이드의 발현 구조는 여전히 센터의 가장 깊은 기밀(연구 중)로 분류되어 있습니다.
                </p>
                <p>
                  <strong className="text-white block font-black uppercase tracking-tighter mb-1">정규 작전 (Incidents)</strong>
                  우리는 수많은 사태에 대응합니다. 능력이 붕괴되어 형성되는 '이상 공간', 형태를 잃고 변이된 '괴물', 그리고 최악의 상황, 바로 '에스퍼의 폭주'. 코드 코퍼레이션은 그 어떠한 상황에서도 질서를 유지합니다.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square border border-surface-400 bg-surface-800 p-8 flex items-center justify-center absolute inset-0 rotate-3 opacity-50"></div>
              <div className="aspect-square glass-panel p-8 relative flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-brand-900 border border-brand-500 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-brand-500" />
                  </div>
                  <span className="font-mono text-[10px] uppercase text-brand-500">RESTRICTED_ACCESS</span>
                </div>
                <div>
                  <h3 className="font-black uppercase tracking-tighter text-2xl mb-2 text-white">"공식적으로 발표하지 않는 것."</h3>
                  <p className="text-[#a1a1aa] text-sm font-mono tracking-wide leading-relaxed">에스퍼들이 폭주 끝에 결국 무엇으로 변이하는지, 괴물의 진정한 기원이 무엇인지. 센터 밖의 사람들은 알지 못합니다. 그리고, 알아서도 안 됩니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classification Section */}
      <section id="classes" className="py-24 border-t border-surface-500 bg-surface-900 relative">
         <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4 text-white">Esper Classification</h2>
            <p className="text-[#a1a1aa] max-w-2xl font-mono tracking-widest text-xs leading-relaxed">코드 코퍼레이션은 모든 발현자를 6개의 특수 계급으로 철저하게 분류하여 통제 및 운용합니다.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ESPER_CLASSES.map((cls, i) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn('p-6 border bg-[#111] relative overflow-hidden group', cls.borderColor)}
              >
                <div className={cn('absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500', cls.color)}></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-black uppercase tracking-tighter text-white">{cls.name}</h3>
                    <div className={cn('p-2 border', cls.borderColor, cls.iconColor)}>
                      <Zap className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-[#a1a1aa] font-mono tracking-wide text-[11px] mb-6 min-h-[60px] uppercase leading-relaxed">{cls.desc}</p>
                  <div className="space-y-4">
                    <div className="bg-black p-3 border border-surface-400">
                      <div className="text-[10px] text-surface-400 font-mono mb-1 uppercase">PRIMARY_ROLE</div>
                      <div className="text-xs text-white font-mono">{cls.role}</div>
                    </div>
                    <div className="bg-black p-3 border border-surface-400">
                      <div className="text-[10px] text-surface-400 font-mono mb-2 uppercase">SUB_CATEGORIES</div>
                      <ul className="space-y-3">
                        {cls.subtypes.map((sub, j) => (
                          <li key={j} className="text-sm flex flex-col gap-1">
                            <span className="text-brand-500 font-black uppercase text-xs">{sub.name}</span>
                            <span className="text-surface-400 font-mono text-[10px] leading-tight">{sub.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
         </div>
      </section>

      {/* Tower Section */}
      <section id="tower" className="py-24 border-t border-surface-700/50 bg-[#060608]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4 text-white">The Co:DE Tower</h2>
            <p className="text-[#a1a1aa] font-mono text-[11px] uppercase tracking-wider">지상 160층, 지하 20층. 높이 800m의 거대한 인류 최후의 요새이자 욕망의 탑.</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-surface-700 to-red-900/50"></div>
            
            {TOWER_STRUCTURE.map((layer, i) => (
              <motion.div
                key={layer.category}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className={cn(
                  "relative flex flex-col md:flex-row gap-8 items-start",
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                <div className="absolute left-8 md:left-1/2 w-3 h-3 bg-surface-900 border-2 border-brand-500 -translate-x-[5px] md:-translate-x-1.5 mt-6 z-10 box-content"></div>
                
                <div className={cn(
                  "flex-1 pl-16 md:pl-0 pt-4",
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                )}>
                  <div className="font-mono text-brand-400 font-bold tracking-widest text-sm mb-1">{layer.floors}</div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">{layer.category}</h3>
                  <p className="text-[#a1a1aa] font-mono text-[11px] mb-4 uppercase leading-relaxed tracking-wider">{layer.desc}</p>
                  <div className={cn(
                    "space-y-2",
                    i % 2 === 0 ? "md:ml-auto md:max-w-md" : "md:max-w-md"
                  )}>
                    {layer.details.map((detail, j) => (
                      <div key={j} className={cn(
                        "p-3 bg-surface-800 border border-surface-500 text-sm",
                        i % 2 === 0 ? "md:border-r-brand-500/30 md:border-r-2" : "md:border-l-brand-500/30 md:border-l-2"
                      )}>
                        <span className="font-bold text-white block mb-1">{detail.floor}</span>
                        <span className="text-[#d4d4d8] text-[11px] font-mono leading-relaxed">{detail.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personnel Section */}
      <section id="personnel" className="py-32 border-t border-surface-700/50 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 md:flex justify-between items-end">
            <div>
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-4 text-white leading-none">Executive Dossiers</h2>
              <p className="text-[#a1a1aa] font-mono text-[11px] uppercase tracking-wider leading-relaxed max-w-xl">
                RESTRICTED. Level 5 Clearance Required.<br />
                코드 코퍼레이션 최중요 자산 및 특별 보안 관찰 대상자 명단입니다.
              </p>
            </div>
            <div className="hidden md:flex gap-2 items-center text-red-500 border border-red-500/50 bg-red-500/10 px-4 py-2 font-mono text-xs mt-4 uppercase">
              <Crosshair className="w-4 h-4" /> HIGH RISK ASSETS
            </div>
          </div>

          {!selectedPersonnelId ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {PERSONNEL.map((person) => (
                <button
                  key={person.id}
                  onClick={() => setSelectedPersonnelId(person.id)}
                  className="bg-surface-900 border border-surface-500 flex flex-col relative group hover:border-white transition-colors text-left overflow-hidden items-center justify-center p-2 sm:p-0"
                >
                  <img src={person.cardImage} alt={person.name} className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <button
                onClick={() => setSelectedPersonnelId(null)}
                className="text-surface-400 font-mono text-xs uppercase tracking-widest hover:text-white flex items-center gap-2 mb-8 bg-[#111] border border-surface-500 hover:border-white px-4 py-2 transition-all w-fit group"
              >
                 <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Roster
              </button>
              
              {PERSONNEL.filter(p => p.id === selectedPersonnelId).map((person, i) => (
                <motion.div
                  key={person.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col lg:flex-row gap-8 bg-[#111] border border-surface-500 overflow-hidden group",
                  )}
                >
                  {/* Image Section */}
                  <div className="w-full lg:w-1/3 h-[400px] lg:h-auto relative overflow-hidden bg-surface-800">
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent z-10"></div>
                    <img src={person.detailImage} alt={person.name} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute bottom-4 left-4 z-20">
                      <div className="font-mono text-3xl font-bold text-white shadow-sm tracking-tighter">{person.code}</div>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className={cn("w-full lg:w-2/3 p-8 lg:py-12 lg:pr-12 relative flex flex-col justify-center", "border-l-4", person.theme)}>
                    <div className="absolute top-4 right-4 text-surface-700 font-display text-8xl font-black opacity-30 pointer-events-none select-none">
                      {person.code.split('-')[1]}
                    </div>
                    
                    <div className="mb-8 relative z-10">
                      <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-2 flex items-center gap-4">
                        {person.name}
                        <span className="text-[10px] font-mono px-3 py-1 bg-surface-800 border border-surface-500 text-surface-400 uppercase tracking-widest">
                          {person.class}
                        </span>
                      </h3>
                      <div className="text-brand-400 font-mono text-sm tracking-wide">{person.stats}</div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 relative z-10">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-[10px] text-[#888] font-mono mb-2 uppercase tracking-widest">Appearance</h4>
                          <p className="text-[#888] leading-relaxed text-sm font-mono tracking-wide">{person.appearance}</p>
                        </div>
                        <div>
                          <h4 className="text-[10px] text-[#888] font-mono mb-2 uppercase tracking-widest">Traits</h4>
                          <div className="flex flex-wrap gap-2">
                            {person.traits.map(t => (
                              <span key={t} className="text-[10px] px-2 py-1 bg-surface-800 border border-surface-400 text-[#888] uppercase tracking-widest">{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="bg-surface-800 p-4 border border-surface-400">
                          <h4 className="text-[10px] text-brand-400 font-mono mb-2 uppercase tracking-widest flex items-center gap-2">
                            <Zap className="w-3 h-3" /> Ability Profiling
                          </h4>
                          <p className="text-white text-[11px] leading-relaxed font-mono uppercase">{person.ability}</p>
                        </div>
                        
                        <div className="bg-red-900/10 p-4 border border-red-900/30">
                          <h4 className="text-[10px] text-red-400 font-mono mb-2 uppercase tracking-widest flex items-center gap-2">
                            <Activity className="w-3 h-3" /> Critical Notes
                          </h4>
                          <p className="text-red-200/70 text-[11px] font-mono leading-relaxed uppercase">{person.note}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Monster Threat Level Section */}
      <section id="threats" className="py-24 border-t border-surface-500 bg-surface-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 border border-red-900 bg-red-950/30 p-6 flex flex-col md:flex-row items-center gap-6 justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-10"></div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 flex items-center justify-center animate-pulse shrink-0">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter text-red-500 leading-none mb-1">Warning: Entity Threat Levels</h2>
                <p className="text-red-400/70 font-mono text-[10px] uppercase tracking-widest leading-relaxed">분류 규정에 따른 비인가자 열람 주의 / 발현 빈도 1:9:20:70 비율 유지 중</p>
              </div>
            </div>
            <div className="hidden md:block relative z-10 text-right">
              <div className="text-[10px] font-mono text-red-500/50 uppercase tracking-widest">Authorized By</div>
              <div className="text-sm font-bold font-mono text-red-500">Co:DE COMMAND</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {MONSTER_GRADES.map((monster) => (
              <div key={monster.id} className={cn("p-6 border bg-[#111] relative overflow-hidden group flex flex-col", monster.borderColor)}>
                <div className={cn("absolute inset-0 opacity-10 blur-[50px] transition-opacity duration-500 group-hover:opacity-20", monster.color)}></div>
                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="mb-6 relative aspect-video border border-surface-500 overflow-hidden bg-black flex items-center justify-center">
                     <img src={monster.image} alt={monster.grade} className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500 group-hover:scale-105 group-hover:opacity-100" />
                     <div className="absolute top-2 right-2 px-2 py-1 bg-black/80 backdrop-blur-sm border border-surface-500 text-[10px] font-mono font-bold text-white uppercase z-20">
                        RATIO: {monster.ratio}%
                     </div>
                  </div>
                  
                  <div className="flex items-end justify-between mb-2">
                    <h3 className={cn("text-3xl font-black uppercase tracking-tighter", monster.textColor)}>{monster.grade}</h3>
                    <span className="text-sm font-bold text-white mb-1">{monster.koreanName}</span>
                  </div>
                  
                  <div className="bg-black p-3 border border-surface-400 mt-auto">
                    <div className="text-[10px] text-[#a1a1aa] font-mono mb-2 uppercase border-b border-surface-500 pb-2">Appearance</div>
                    <div className="text-xs text-[#d4d4d8] font-mono mb-4 leading-relaxed">{monster.appearance}</div>
                    
                    <div className="text-[10px] text-[#a1a1aa] font-mono mb-2 uppercase border-b border-surface-500 pb-2">Combat Note</div>
                    <div className="text-[11px] text-[#d4d4d8] font-mono leading-relaxed">{monster.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t-8 border-surface-600 bg-surface-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <span className="font-black text-[20vw] leading-none whitespace-nowrap overflow-hidden text-surface-400">THE CODE</span>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col justify-center items-center gap-4">
          <div className="flex items-center gap-4 border border-surface-500 p-4 bg-surface-900 shadow-[0_0_15px_rgba(255,0,0,0.1)]">
            <Shield className="w-8 h-8 text-brand-500 animate-pulse" />
            <div className="text-left">
              <p className="text-[#888] font-mono text-[10px] uppercase tracking-widest leading-none mb-1">CODE CORPORATION © {new Date().getFullYear()}</p>
              <p className="text-brand-500 font-mono text-[10px] uppercase tracking-widest leading-none">Restricted Authorization Only</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
