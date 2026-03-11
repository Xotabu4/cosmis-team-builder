import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Users, 
  Sparkles, 
  Trash2, 
  Calendar, 
  Clock, 
  Briefcase, 
  ChevronRight,
  Info,
  Star
} from 'lucide-react';
import { type Colleague, type Role, type Team } from './types';
import { ROLES } from './constants';
import { getZodiacSigns, calculateTeamCompatibility, calculateCompatibility } from './utils';

export default function App() {
  const [colleagues, setColleagues] = useState<Colleague[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newColleague, setNewColleague] = useState({
    name: '',
    birthDate: '',
    birthTime: '12:00',
    role: 'Developer' as Role
  });

  const handleAddColleague = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColleague.name || !newColleague.birthDate) return;

    const { primary, secondary } = getZodiacSigns(newColleague.birthDate);
    
    const colleague: Colleague = {
      id: crypto.randomUUID(),
      name: newColleague.name,
      birthDate: newColleague.birthDate,
      birthTime: newColleague.birthTime,
      role: newColleague.role,
      primarySign: primary,
      secondarySign: secondary
    };

    setColleagues([...colleagues, colleague]);
    setNewColleague({ name: '', birthDate: '', birthTime: '12:00', role: 'Developer' });
    setShowAddForm(false);
  };

  const removeColleague = (id: string) => {
    setColleagues(colleagues.filter(c => c.id !== id));
  };

  // Simple team suggestion logic: try to group people for max compatibility
  // For this demo, we'll just show the overall compatibility of the current group
  const overallCompatibility = useMemo(() => {
    return calculateTeamCompatibility(colleagues);
  }, [colleagues]);

  return (
    <div className="relative min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      <div className="nebula-bg" />
      
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-2"
          >
            <Sparkles className="text-purple-400 w-6 h-6" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400/80">Cosmic Team Builder</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-light tracking-tight text-glow"
          >
            Nebula <span className="font-serif italic">Sync</span>
          </motion.h1>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 flex items-center gap-6"
        >
          <div className="text-center">
            <div className="text-3xl font-light mb-1">{colleagues.length}</div>
            <div className="text-[10px] uppercase tracking-widest opacity-50">Colleagues</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className={`text-3xl font-light mb-1 ${overallCompatibility > 80 ? 'text-emerald-400' : overallCompatibility > 60 ? 'text-yellow-400' : 'text-purple-400'}`}>
              {colleagues.length > 1 ? Math.round(overallCompatibility) : '--'}%
            </div>
            <div className="text-[10px] uppercase tracking-widest opacity-50">Alignment</div>
          </div>
        </motion.div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form & Stats */}
        <div className="lg:col-span-4 space-y-8">
          <section>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full nebula-button flex items-center justify-center gap-2 py-4"
            >
              <Plus className="w-5 h-5" />
              Add Colleague
            </button>

            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-4"
                >
                  <form onSubmit={handleAddColleague} className="glass-card p-6 space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Alex Smith"
                        className="w-full glass-input"
                        value={newColleague.name}
                        onChange={e => setNewColleague({...newColleague, name: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Birth Date</label>
                        <input 
                          type="date" 
                          required
                          className="w-full glass-input"
                          value={newColleague.birthDate}
                          onChange={e => setNewColleague({...newColleague, birthDate: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Birth Time</label>
                        <input 
                          type="time" 
                          className="w-full glass-input"
                          value={newColleague.birthTime}
                          onChange={e => setNewColleague({...newColleague, birthTime: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Role</label>
                      <select 
                        className="w-full glass-input appearance-none"
                        value={newColleague.role}
                        onChange={e => setNewColleague({...newColleague, role: e.target.value as Role})}
                      >
                        {ROLES.map(role => (
                          <option key={role} value={role} className="bg-[#1a1a1a]">{role}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl transition-all text-sm font-medium">
                      Confirm Alignment
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <section className="glass-card p-8">
            <h3 className="text-sm font-medium mb-6 flex items-center gap-2">
              <Info className="w-4 h-4 text-purple-400" />
              Cosmic Insights
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Star className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1">Cusp Sensitivity</h4>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Our algorithm accounts for transitional birth dates, blending energies for more accurate compatibility.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1">Team Synergy</h4>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Managers and Designers often find harmony in shared creative visions, while Developers and Testers align on precision.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: List of Colleagues */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-light flex items-center gap-3">
              <Users className="w-5 h-5 text-purple-400" />
              Colleagues
            </h2>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {colleagues.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card p-12 text-center border-dashed"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 opacity-20" />
                  </div>
                  <p className="text-white/40">No colleagues added yet. Start by adding your team members.</p>
                </motion.div>
              ) : (
                colleagues.map((colleague, index) => (
                  <motion.div
                    key={colleague.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-2xl">
                        {getZodiacEmoji(colleague.primarySign)}
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-1">{colleague.name}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-widest opacity-50">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3" />
                            {colleague.role}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {colleague.birthDate}
                          </span>
                          {colleague.secondarySign && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-purple-400">Cusp: {colleague.primarySign}/{colleague.secondarySign}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right hidden md:block">
                        <div className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-1">{colleague.primarySign}</div>
                        <div className="text-[10px] opacity-40">Primary Sign</div>
                      </div>
                      <button 
                        onClick={() => removeColleague(colleague.id)}
                        className="p-3 rounded-xl hover:bg-red-500/20 text-white/20 hover:text-red-400 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {colleagues.length > 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 glass-card p-8 border-purple-500/30 bg-purple-500/5"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-light mb-2">Team Alignment Report</h2>
                  <p className="text-sm text-white/60">Based on the current group of {colleagues.length} colleagues.</p>
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-purple-500/30 flex items-center justify-center text-xl font-light">
                  {Math.round(overallCompatibility)}%
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-purple-400">Strongest Pairings</h4>
                  <div className="space-y-3">
                    {getTopPairings(colleagues).map((pair, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-white/80">{pair.names}</span>
                        <span className="text-emerald-400 font-mono">{pair.score}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-pink-400">Synergy Analysis</h4>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {overallCompatibility > 80 
                      ? "This team is in exceptional cosmic alignment. Communication will flow naturally and creative sparks are highly likely."
                      : overallCompatibility > 60
                      ? "The team has a solid foundation. Some minor friction may occur between contrasting signs, but it can be channeled into productive debate."
                      : "The celestial energies are diverse. This team requires conscious effort in communication to bridge the elemental gaps."}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <footer className="mt-24 pb-12 text-center">
        <div className="w-12 h-px bg-white/10 mx-auto mb-6" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
          Powered by Nebula Cosmic Engine &bull; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

function getZodiacEmoji(sign: string): string {
  const emojis: Record<string, string> = {
    Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
    Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
    Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
  };
  return emojis[sign] || '✨';
}

function getTopPairings(colleagues: Colleague[]) {
  const pairings: { names: string, score: number }[] = [];

  for (let i = 0; i < colleagues.length; i++) {
    for (let j = i + 1; j < colleagues.length; j++) {
      pairings.push({
        names: `${colleagues[i].name} + ${colleagues[j].name}`,
        score: Math.round(calculateCompatibility(colleagues[i], colleagues[j]))
      });
    }
  }

  return pairings.sort((a, b) => b.score - a.score).slice(0, 3);
}
