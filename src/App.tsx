/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, Users, MapPin, Phone, Instagram, Star, Gift, Coffee, ChefHat, ArrowRight, ChevronLeft } from "lucide-react";
import { useState } from "react";

type Page = "home" | "atelier";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [reservation, setReservation] = useState({
    date: "14 Juin 2024",
    time: "20:30",
    guests: 2
  });

  const [atelierRes, setAtelierRes] = useState({
    date: "15 Juin 2024",
    time: "19:30",
    guests: 2
  });

  const HomePage = () => (
    <div className="flex h-full w-full flex-col lg:flex-row">
      {/* Left Section: Hero & Visuals */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative hidden flex-1 flex-col justify-between border-r border-border p-10 lg:flex"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=1200') center/cover"
        }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="h-8 w-8 rounded-full bg-accent" 
          />
          <span className="text-2xl font-bold uppercase tracking-[0.2em]">Kaizō</span>
        </div>

        <div className="max-w-xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-2 block text-xs uppercase tracking-[0.3em] text-text-secondary"
          >
            Artisanat & Innovation
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-6 font-serif text-7xl font-normal leading-[1.1]"
          >
            Redéfinir le <span className="italic text-accent">Goût</span> du Japon Moderne
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="max-w-md leading-relaxed text-text-secondary"
          >
            Une expérience immersive où les traditions séculaires rencontrent les techniques d'avant-garde.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-5"
        >
          <div className="font-serif text-3xl">4.9</div>
          <div className="text-[11px] uppercase tracking-widest text-text-secondary">
            Note Michelin Guide<br />2024 Selection
          </div>
          <div className="flex gap-1 text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill="currentColor" />
            ))}
          </div>
        </motion.div>
        
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-10 rotate-90 whitespace-nowrap text-[10px] uppercase tracking-[0.4em] text-white/30">
          TOKYO — PARIS — KYOTO
        </div>
      </motion.section>

      {/* Right Section: UI Panels */}
      <aside className="flex w-full flex-col bg-surface lg:w-[450px]">
        <nav className="flex justify-end gap-6 p-8 text-[13px] uppercase tracking-widest">
          <button onClick={() => setCurrentPage("home")} className="text-text-primary transition-colors">Accueil</button>
          <button onClick={() => setCurrentPage("atelier")} className="text-text-secondary transition-colors hover:text-text-primary">L'Atelier</button>
          <a href="#" className="text-text-secondary transition-colors hover:text-text-primary">Menu</a>
        </nav>

        <div className="flex-1 overflow-y-auto px-8 pb-8 scrollbar-hide">
          {/* Gift Voucher Section - NEW */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 overflow-hidden rounded-sm border border-accent/30 bg-gradient-to-br from-[#1A1A1A] to-bg p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <Gift className="text-accent" size={24} />
              <span className="text-[10px] uppercase tracking-[0.2em] text-accent">Privilège</span>
            </div>
            <h3 className="mb-3 font-serif text-lg leading-tight">
              À la découverte d'un grand Maître sushi et de son savoir-faire
            </h3>
            <p className="mb-4 text-xs leading-relaxed text-text-secondary">
              Découvrez, observez et savourez les préparations dans un menu découverte et dégustation du jour. Une expérience unique dans un décor cosy avec cérémonie du thé.
            </p>
            <button className="flex w-full items-center justify-center gap-2 bg-accent py-3 text-[11px] font-bold uppercase tracking-widest text-white transition-all hover:opacity-90">
              Offrir ce Bon Cadeau <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* Menu Snippet */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 rounded-sm border border-border bg-bg p-8"
          >
            <h2 className="mb-6 flex items-center gap-3 font-serif text-xl">
              Signature
              <div className="h-px flex-1 bg-border" />
            </h2>
            <div className="space-y-6">
              <div className="group cursor-pointer">
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-medium transition-colors group-hover:text-accent">Toro Tataki</span>
                  <div className="mx-2 flex-1 border-b border-dotted border-border" />
                  <span className="font-semibold">32€</span>
                </div>
                <p className="mt-1 text-xs text-text-secondary">Thon gras, yuzu fumé, perles de wasabi frais.</p>
              </div>
              <div className="group cursor-pointer">
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-medium transition-colors group-hover:text-accent">Wagyu A5 Nigiri</span>
                  <div className="mx-2 flex-1 border-b border-dotted border-border" />
                  <span className="font-semibold">45€</span>
                </div>
                <p className="mt-1 text-xs text-text-secondary">Bœuf de Kagoshima flambé au binchotan.</p>
              </div>
            </div>
            <button className="mt-8 w-full border border-border p-3 text-[12px] font-semibold uppercase tracking-widest transition-all hover:bg-white hover:text-black">
              Explorer la carte
            </button>
          </motion.div>

          {/* Reservation Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-sm border border-accent bg-bg p-8"
          >
            <h2 className="mb-6 flex items-center gap-3 font-serif text-xl">
              Réservation
              <div className="h-px flex-1 bg-border" />
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-text-secondary">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                  <input 
                    type="text" 
                    className="w-full border border-border bg-[#1A1A1A] py-3 pl-10 pr-3 text-sm focus:border-accent focus:outline-none" 
                    value={reservation.date}
                    onChange={(e) => setReservation({...reservation, date: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-text-secondary">Heure</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                  <select 
                    className="w-full appearance-none border border-border bg-[#1A1A1A] py-3 pl-10 pr-3 text-sm focus:border-accent focus:outline-none"
                    value={reservation.time}
                    onChange={(e) => setReservation({...reservation, time: e.target.value})}
                  >
                    <option>20:30</option>
                    <option>21:00</option>
                    <option>21:30</option>
                  </select>
                </div>
              </div>
              <div className="col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-text-secondary">Convives</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                  <input 
                    type="number" 
                    className="w-full border border-border bg-[#1A1A1A] py-3 pl-10 pr-3 text-sm focus:border-accent focus:outline-none" 
                    value={reservation.guests}
                    onChange={(e) => setReservation({...reservation, guests: parseInt(e.target.value)})}
                  />
                </div>
              </div>
            </div>
            <button className="mt-8 w-full bg-accent p-4 text-[12px] font-bold uppercase tracking-widest text-white transition-all hover:opacity-90 active:scale-[0.98]">
              Confirmer la table
            </button>
          </motion.div>
        </div>

        <footer className="mt-auto flex justify-between border-t border-border p-8 text-[12px] text-text-secondary">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-white">
              <MapPin size={12} className="text-accent" /> 8 Rue de la Paix, 75002 Paris
            </p>
            <p className="flex items-center gap-2">
              <Clock size={12} /> 19:00 — 00:00 (Fermé le Lundi)
            </p>
          </div>
          <div className="space-y-1 text-right">
            <p className="flex items-center justify-end gap-2">
              <Instagram size={12} /> @kaizo_paris
            </p>
            <p className="flex items-center justify-end gap-2">
              <Phone size={12} /> +33 1 42 61 23 45
            </p>
          </div>
        </footer>
      </aside>
    </div>
  );

  const AtelierPage = () => (
    <div className="flex h-full w-full flex-col lg:flex-row">
      {/* Left Section: Immersive Kitchen View */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative hidden flex-1 flex-col justify-between border-r border-border p-10 lg:flex"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=1200') center/cover"
        }}
      >
        <button 
          onClick={() => setCurrentPage("home")}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-text-secondary transition-colors hover:text-white"
        >
          <ChevronLeft size={16} /> Retour à l'accueil
        </button>

        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-1 text-[10px] uppercase tracking-[0.2em] text-accent"
          >
            <ChefHat size={14} /> Expérience Exclusive
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 font-serif text-6xl font-normal leading-tight"
          >
            L'Atelier du <span className="italic text-accent">Maître</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8 max-w-lg text-lg leading-relaxed text-text-secondary"
          >
            Prenez place au comptoir pour une immersion totale. Observez chaque geste, chaque découpe, et savourez un menu dégustation unique préparé sous vos yeux.
          </motion.p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-accent">
                <Users size={18} />
                <span className="text-sm font-semibold uppercase tracking-widest">8 Places Maximum</span>
              </div>
              <p className="text-xs text-text-secondary">Une intimité préservée pour une interaction directe avec le Maître.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-accent">
                <Coffee size={18} />
                <span className="text-sm font-semibold uppercase tracking-widest">Cérémonie du Thé</span>
              </div>
              <p className="text-xs text-text-secondary">Chaque séance débute par un rituel traditionnel dans un décor cosy.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
          OBSERVER — SAVOURER — COMPRENDRE
        </div>
      </motion.section>

      {/* Right Section: Reservation & Details */}
      <aside className="flex w-full flex-col bg-surface lg:w-[450px]">
        <nav className="flex justify-end gap-6 p-8 text-[13px] uppercase tracking-widest">
          <button onClick={() => setCurrentPage("home")} className="text-text-secondary transition-colors hover:text-text-primary">Accueil</button>
          <button onClick={() => setCurrentPage("atelier")} className="text-text-primary transition-colors">L'Atelier</button>
          <a href="#" className="text-text-secondary transition-colors hover:text-text-primary">Menu</a>
        </nav>

        <div className="flex-1 overflow-y-auto px-8 pb-8 scrollbar-hide">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-sm border border-border bg-bg p-8"
          >
            <h2 className="mb-6 flex items-center gap-3 font-serif text-xl">
              Menu Dégustation
              <div className="h-px flex-1 bg-border" />
            </h2>
            <p className="mb-6 text-sm italic text-text-secondary">
              "Le menu du jour est une conversation entre les saisons et l'inspiration du Maître."
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Séquence de 12 Nigiris d'exception</span>
                <span className="text-accent">Inclus</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Entrées tièdes de saison</span>
                <span className="text-accent">Inclus</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Cérémonie du thé Matcha</span>
                <span className="text-accent">Inclus</span>
              </li>
              <li className="flex justify-between pt-2 font-bold">
                <span className="uppercase tracking-widest">Prix par personne</span>
                <span className="text-lg">145€</span>
              </li>
            </ul>
          </motion.div>

          {/* Special Reservation Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-sm border border-accent bg-bg p-8"
          >
            <div className="mb-6">
              <h2 className="mb-2 font-serif text-xl">Réserver votre Séance</h2>
              <p className="text-[10px] uppercase tracking-widest text-accent">Places très limitées (8 max)</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-text-secondary">Date de l'expérience</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                  <input 
                    type="text" 
                    className="w-full border border-border bg-[#1A1A1A] py-3 pl-10 pr-3 text-sm focus:border-accent focus:outline-none" 
                    value={atelierRes.date}
                    onChange={(e) => setAtelierRes({...atelierRes, date: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-text-secondary">Service</label>
                  <select 
                    className="w-full appearance-none border border-border bg-[#1A1A1A] py-3 px-3 text-sm focus:border-accent focus:outline-none"
                    value={atelierRes.time}
                    onChange={(e) => setAtelierRes({...atelierRes, time: e.target.value})}
                  >
                    <option>19:30</option>
                    <option>21:30</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-text-secondary">Invités (Max 8)</label>
                  <input 
                    type="number" 
                    max="8"
                    min="1"
                    className="w-full border border-border bg-[#1A1A1A] py-3 px-3 text-sm focus:border-accent focus:outline-none" 
                    value={atelierRes.guests}
                    onChange={(e) => setAtelierRes({...atelierRes, guests: Math.min(8, parseInt(e.target.value))})}
                  />
                </div>
              </div>
            </div>
            <button className="mt-8 w-full bg-accent p-4 text-[12px] font-bold uppercase tracking-widest text-white transition-all hover:opacity-90">
              Réserver l'Atelier
            </button>
          </motion.div>
        </div>

        <footer className="mt-auto border-t border-border p-8 text-center text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          Expérience exclusive KAIZŌ — Places limitées
        </footer>
      </aside>
    </div>
  );

  return (
    <div className="h-screen w-full overflow-hidden bg-bg selection:bg-accent selection:text-white">
      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <HomePage />
          </motion.div>
        ) : (
          <motion.div 
            key="atelier"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <AtelierPage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
