/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Gamepad2, Trophy, Clock, X, Maximize2, ExternalLink, Flame, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './games.json';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-void-bg text-void-slate overflow-hidden p-0 md:p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex flex-col gap-6 p-4 md:p-0">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-void-indigo rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-void-indigo/20">
            Ω
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">VOID ARCADE</h1>
        </div>

        <nav className="flex flex-col gap-1 overflow-y-auto no-scrollbar">
          <div className="text-[10px] font-bold text-slate-500 mb-2 px-2 uppercase tracking-[0.2em]">Categories</div>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium border transition-all text-sm ${
                selectedCategory === cat
                  ? 'bg-void-indigo/10 text-void-indigo border-void-indigo/20'
                  : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-300'
              }`}
            >
              <span className="opacity-50">{cat === 'All' ? '🔥' : '🕹️'}</span>
              {cat}
            </button>
          ))}
        </nav>

        <div className="mt-auto glass-panel p-4 hidden md:block">
          <div className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Server Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-white">Operational</span>
          </div>
          <div className="mt-3 text-[10px] text-slate-500">14,202 players online</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col gap-6 overflow-hidden p-4 md:p-0">
        <header className="flex justify-between items-center gap-4">
          <div className="relative w-full max-w-md group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-void-indigo transition-colors" />
            <input
              type="text"
              placeholder="Search 500+ unblocked games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-11 pr-4 focus:outline-none focus:border-void-indigo/50 text-sm transition-all focus:bg-white/[0.08]"
            />
          </div>
          <div className="flex items-center gap-4 text-sm shrink-0">
            <button className="text-slate-400 hover:text-white transition-colors hidden sm:block">Settings</button>
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-void-slate">
              JD
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-6 pb-6">
          {/* Featured Section */}
          {!searchTerm && selectedCategory === 'All' && (
            <section className="glass-panel p-8 relative overflow-hidden accent-glow shrink-0">
              <div className="relative z-10 flex flex-col gap-2 max-w-md">
                <div className="text-void-indigo text-[10px] font-bold uppercase tracking-[0.2em]">Featured Release</div>
                <h2 className="text-4xl font-black text-white leading-tight">VECTOR STRIKE 2</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Experience high-octane neon combat in this latest unblocked arcade shooter. Full low-latency performance.
                </p>
                <button className="mt-6 bg-void-indigo hover:bg-void-indigo/90 text-white font-bold py-3 px-8 rounded-xl w-fit text-sm shadow-lg shadow-void-indigo/20 transition-all active:scale-95">
                  PLAY NOW
                </button>
              </div>
              <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-void-indigo/20 to-transparent flex items-center justify-center pointer-events-none">
                <span className="text-[12rem] opacity-[0.03] select-none">🕹️</span>
              </div>
            </section>
          )}

          {/* Game Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game, index) => (
                <motion.div
                  key={game.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => setSelectedGame(game)}
                  className="game-card glass-panel p-3 cursor-pointer flex flex-col group"
                >
                  <div className="aspect-video bg-slate-900 rounded-lg mb-3 overflow-hidden relative">
                    <img
                      src={game.thumbnail}
                      alt={game.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-2 right-2 px-2 py-1 bg-void-indigo/20 backdrop-blur-md rounded text-[9px] font-bold text-void-indigo opacity-0 group-hover:opacity-100 transition-opacity">
                      {game.category}
                    </div>
                  </div>
                  <div className="font-bold text-sm text-white group-hover:text-void-indigo transition-colors">{game.title}</div>
                  <div className="text-[10px] text-slate-500 mt-1 font-medium">{game.category}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredGames.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-slate-500 gap-4">
              <Search className="w-12 h-12 opacity-20" />
              <p>No games found matching your search.</p>
            </div>
          )}
        </div>
      </main>

      {/* Game Modal / Player Overlay */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-12"
          >
            <div className="absolute inset-0 bg-void-bg/95 backdrop-blur-xl" onClick={() => setSelectedGame(null)} />
            
            <motion.div
              layoutId={selectedGame.id}
              className="relative w-full h-full max-w-6xl glass-panel overflow-hidden flex flex-col accent-glow border-white/20"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 md:px-6 md:py-4 border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden hidden sm:block border border-white/10">
                    <img src={selectedGame.thumbnail} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{selectedGame.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Trophy className="w-3 h-3 text-void-indigo" /> Professional</span>
                      <span>•</span>
                      <span>{selectedGame.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => window.open(selectedGame.url, '_blank')}
                    className="p-2.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all sm:flex items-center gap-2 text-xs font-bold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="hidden sm:inline">EXTERNAL</span>
                  </button>
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="p-2.5 bg-void-indigo/10 hover:bg-void-indigo text-void-indigo hover:text-white rounded-lg transition-all border border-void-indigo/20 hover:border-void-indigo"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Game Viewport */}
              <div className="flex-1 bg-black relative">
                <iframe
                  src={selectedGame.url}
                  className="w-full h-full border-none"
                  title={selectedGame.title}
                  allowFullScreen
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Status Bar */}
              <div className="px-6 py-3 bg-void-bg border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-[9px] text-slate-500 font-bold uppercase tracking-[0.25em]">
                  <span className="flex items-center gap-2 text-emerald-500/80"><div className="w-1 h-1 bg-emerald-500 rounded-full" /> Connection Stable</span>
                </div>
                <div className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
                  Encryption Active • Low Latency
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
