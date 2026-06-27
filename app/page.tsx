"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Search, Sun, Moon, Compass, ChevronDown
} from "lucide-react";
import TimelineCard, { TimelineItem } from "@/components/TimelineCard";
import timelineData from "@/public/timeline_mentah.json";

// List of 10 major historical eras in Teyvat history
const MAJOR_ERAS = [
  "Old World",
  "When the Doves Held Branches",
  "First Era",
  "War of Funerary Flame",
  "Interim Period",
  "Archon War",
  "Post-Archon War",
  "Cataclysm",
  "Post-Cataclysm",
  "Recent Past"
];

// Playable nations and Khaenri'ah for filtering
const MAIN_REGIONS = [
  { name: "All", value: "all" },
  { name: "Mondstadt", value: "Mondstadt" },
  { name: "Liyue", value: "Liyue" },
  { name: "Inazuma", value: "Inazuma" },
  { name: "Sumeru", value: "Sumeru" },
  { name: "Fontaine", value: "Fontaine" },
  { name: "Natlan", value: "Natlan" },
  { name: "Snezhnaya", value: "Snezhnaya" },
  { name: "Khaenri'ah", value: "Khaenri'ah" }
];

// UI Copy (English and Fan-Made)
const copy = {
  pubSeries: "Genshin Impact Fan Archives",
  title: "TEYVAT CHRONICLE",
  subtitle: "Welcome to Teyvat Chronicle! This is a simple fan-made timeline site documenting the history and main eras of Genshin Impact. Search and filter through the events to explore Teyvat's rich lore!",
  publishedBy: "Fan Project",
  updateVersion: "Genshin Lore Timeline",
  scrollDown: "Scroll Down",
  searchPlaceholder: "Search history, gods, nations, battles...",
  noResults: "Historical Archive Not Found",
  noResultsDesc: "No historical records match your search query or region filter.",
  resetBtn: "Reset Search & Filters",
  erasList: "Eras List",
  footerTitle: "About This Project",
  footerText: "Teyvat Chronicle is a casual, in-universe fan timeline built by players to keep track of Genshin Impact's lore. All information is gathered from game quests, items, and player theories.",
  integrityTitle: "General Info",
  integrityText: "Genshin Impact is an open-world action RPG developed by miHoYo (HoYoverse). This website is a fan project and is not affiliated with or endorsed by HoYoverse.",
  licensing: "Terms of Use",
  contactScribes: "Contact Scribes",
  globalChronicle: "Global Chronicle"
};

// Helper to determine the parent nation for sub-regions
function getParentRegion(regionName: string): string {
  const clean = regionName.toLowerCase();
  if (clean.includes("mondstadt") || clean.includes("vindagnyr") || clean.includes("dragonspine")) return "Mondstadt";
  if (clean.includes("liyue") || clean.includes("chasm") || clean.includes("chenyu")) return "Liyue";
  if (clean.includes("inazuma") || clean.includes("enkanomiya") || clean.includes("watatsumi") || clean.includes("yashiori") || clean.includes("tsurumi") || clean.includes("seirai") || clean.includes("narukami")) return "Inazuma";
  if (clean.includes("sumeru") || clean.includes("girdle") || clean.includes("deshret") || clean.includes("apep")) return "Sumeru";
  if (clean.includes("fontaine") || clean.includes("egeria")) return "Fontaine";
  if (clean.includes("natlan") || clean.includes("sacred city") || clean.includes("tollan")) return "Natlan";
  if (clean.includes("snezhnaya") || clean.includes("hyperborea") || clean.includes("nod-krai") || clean.includes("hiisi")) return "Snezhnaya";
  if (clean.includes("khaenri")) return "Khaenri'ah";
  return "Global";
}

interface GroupedRegion {
  regionName: string;
  items: TimelineItem[];
}

interface MajorEraGroup {
  eraId: string;
  eraName: string;
  regions: GroupedRegion[];
}

// Sequence items into chronological eras and their sub-regions without duplicating era groups
function groupTimelineData(data: TimelineItem[]): MajorEraGroup[] {
  const groups: MajorEraGroup[] = [];
  let activeMajorEra = "Old World";
  
  data.forEach(item => {
    const cleanEra = item.era.replace(/\s*\[\s*\]$/, '').trim();
    const isMajor = MAJOR_ERAS.includes(cleanEra);
    
    if (isMajor) {
      activeMajorEra = cleanEra;
    }
    
    const eraId = activeMajorEra.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    let eraGroup = groups.find(g => g.eraId === eraId);
    
    if (!eraGroup) {
      eraGroup = {
        eraId,
        eraName: activeMajorEra,
        regions: []
      };
      groups.push(eraGroup);
    }
    
    const regionName = isMajor ? "Global" : cleanEra;
    
    let regionGroup = eraGroup.regions.find(r => r.regionName === regionName);
    if (!regionGroup) {
      regionGroup = {
        regionName,
        items: []
      };
      eraGroup.regions.push(regionGroup);
    }
    regionGroup.items.push(item);
  });
  
  return groups;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [activeEraId, setActiveEraId] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Filter raw data: remove Uncategorized and Navigation
  const filteredRawData = timelineData.filter(
    item => item.era !== "Uncategorized" && item.era !== "Navigation [ ]"
  );

  // Filter by search query
  const searchedData = filteredRawData.filter(item => {
    if (!searchQuery) return true;
    return (
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.era.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Group items by era
  const groupedData = groupTimelineData(searchedData);

  // Filter groups by selected region
  const finalGroupedData = groupedData.map(eraGroup => {
    const filteredRegions = eraGroup.regions.filter(reg => {
      if (selectedRegion === "all") return true;
      
      const parent = getParentRegion(reg.regionName);
      if (parent === selectedRegion) return true;
      
      // If parent is Global, keep it only if content references the region
      if (parent === "Global") {
        return reg.items.some(item => 
          item.content.toLowerCase().includes(selectedRegion.toLowerCase())
        );
      }
      
      return false;
    });
    
    return {
      ...eraGroup,
      regions: filteredRegions
    };
  }).filter(eraGroup => eraGroup.regions.length > 0);

  // Initialize Theme from localStorage or preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  // Scroll watcher to activate sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for tracking the active era section and highlighting nav dots
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -65% 0px", // Trigger when era section occupies the center reading zone
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveEraId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    // Observe all era elements
    MAJOR_ERAS.forEach(era => {
      const eraId = era.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const el = document.getElementById(eraId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [finalGroupedData]);

  // Translate Era Title to Roman Numeral kicker
  const getEraRomanNumeral = (eraName: string): string => {
    switch (eraName) {
      case "Old World": return "ERA I";
      case "When the Doves Held Branches": return "ERA II";
      case "First Era": return "ERA III";
      case "War of Funerary Flame": return "ERA IV";
      case "Interim Period": return "ERA V";
      case "Archon War": return "ERA VI";
      case "Post-Archon War": return "ERA VII";
      case "Cataclysm": return "ERA VIII";
      case "Post-Cataclysm": return "ERA IX";
      case "Recent Past": return "ERA X";
      default: return "CHRONICLE";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 relative flex flex-col">
      
      {/* 1. HERO SECTION (Cover style layout) */}
      <header className="min-h-screen flex flex-col justify-between items-center px-6 py-10 relative select-none">
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

        {/* Top Archival Header */}
        <div className="w-full max-w-[1280px] flex justify-between items-center border-b border-border pb-4 z-10">
          <div className="flex flex-col">
            <span className="kicker tracking-widest text-[9px]">{copy.pubSeries}</span>
            <span className="font-semibold text-xs tracking-wider uppercase font-display">Loremaster Archives</span>
          </div>
          
          <button 
            onClick={toggleDarkMode}
            className="w-8 h-8 border border-border flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label="Toggle theme mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Display Title Block */}
        <div className="text-center my-auto flex flex-col items-center gap-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="kicker text-[11px] tracking-[0.15em] font-medium">{copy.pubSeries}</span>
            <h1 className="text-black dark:text-zinc-50 font-display select-text leading-none max-w-4xl">
              {copy.title}
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground max-w-xl text-center font-sans tracking-normal select-text text-sm md:text-base border-t border-b border-border/80 py-4"
          >
            {copy.subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground flex items-center gap-2"
          >
            <span>{copy.publishedBy}</span>
            <span className="w-1.5 h-1.5 bg-primary" />
            <span>{copy.updateVersion}</span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col items-center gap-2 z-10 text-muted-foreground hover:text-primary transition-colors cursor-pointer select-none"
          onClick={() => {
            const contentSection = document.getElementById("timeline-section");
            if (contentSection) contentSection.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-[9px] tracking-[0.1em] font-semibold uppercase">{copy.scrollDown}</span>
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>
      </header>

      {/* 2. STICKY FILTER BAR */}
      <div 
        id="timeline-section" 
        className={`sticky top-0 bg-background/95 backdrop-blur-md border-b border-border z-40 transition-shadow select-none
          ${isScrolled ? 'shadow-sm border-primary/10' : ''}
        `}
      >
        <div className="max-w-[1280px] mx-auto px-5 py-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          
          {/* Search bar inputs */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={copy.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-border pl-10 pr-4 py-2 text-xs font-sans placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {/* Region selectors */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 xl:pb-0">
            {MAIN_REGIONS.map((region) => (
              <button
                key={region.value}
                onClick={() => setSelectedRegion(region.value)}
                className={`px-3 py-1.5 border font-display uppercase text-[10px] tracking-wider whitespace-nowrap cursor-pointer transition-all duration-200
                  ${selectedRegion === region.value 
                    ? 'border-primary text-primary bg-primary/[0.03] font-semibold' 
                    : 'border-border text-muted-foreground hover:border-muted hover:text-foreground'
                  }
                `}
              >
                {region.name}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* 3. MAIN TIMELINE CONTAINER */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-5 md:px-6 py-12 flex relative">
        
        {/* Core Timeline Stream (Without AnimatePresence absolute overlay bug) */}
        <section className="flex-1 flex flex-col gap-14">
          {finalGroupedData.length > 0 ? (
            finalGroupedData.map((eraGroup) => (
              <div 
                key={eraGroup.eraId} 
                id={eraGroup.eraId} 
                className="scroll-mt-24"
              >
                {/* Era Chapter Header: Elegant Vertical Editorial Layout */}
                <div className="border-b border-primary/10 pb-4 mb-6 select-none flex flex-col gap-1">
                  <span className="kicker text-[10px] tracking-[0.15em]">
                    {getEraRomanNumeral(eraGroup.eraName)}
                  </span>
                  <h2 className="text-foreground tracking-tight select-text inline-block font-display font-semibold">
                    {eraGroup.eraName}
                  </h2>
                </div>

                {/* Grouped Region timelines */}
                <div className="flex flex-col">
                  {eraGroup.regions.map((reg, idx) => (
                    <TimelineCard
                      key={`${eraGroup.eraId}-${reg.regionName}`}
                      regionName={reg.regionName}
                      items={reg.items}
                      index={idx}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 flex flex-col items-center justify-center gap-4 select-none">
              <div className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground">
                <Compass className="w-6 h-6 animate-spin duration-3000" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-sm">{copy.noResults}</p>
                <p className="text-xs text-muted-foreground max-w-xs">{copy.noResultsDesc}</p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRegion("all");
                }}
                className="mt-2 border border-primary text-primary px-4 py-2 font-display text-[10px] uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
              >
                {copy.resetBtn}
              </button>
            </div>
          )}
        </section>

        {/* 4. RHS NAVIGATION DOTS (Observer Tracker) */}
        <aside className="hidden xl:block w-[180px] pl-6 select-none">
          <div className="sticky top-[120px] self-start border-l border-border pl-6 py-2 flex flex-col gap-6">
            <span className="kicker text-[9px] tracking-wider block mb-1">{copy.erasList}</span>
            <nav className="flex flex-col gap-4">
              {MAJOR_ERAS.map((era) => {
                const eraId = era.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                
                // Check if this era exists in the currently visible grouped list
                const exists = finalGroupedData.some(g => g.eraId === eraId);
                const isActive = activeEraId === eraId;

                return (
                  <button
                    key={era}
                    onClick={() => {
                      const el = document.getElementById(eraId);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    disabled={!exists}
                    className={`flex items-center gap-3 text-left group transition-all cursor-pointer text-xs
                      ${!exists ? 'opacity-35 cursor-not-allowed' : ''}
                      ${isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}
                    `}
                  >
                    <div 
                      className={`w-1.5 h-1.5 transition-all
                        ${isActive ? 'bg-primary scale-125' : 'bg-muted-foreground/40 group-hover:bg-foreground'}
                      `}
                    />
                    <span className="truncate max-w-[130px] font-sans">
                      {era}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

      </main>

      {/* 5. EDITORIAL FOOTER */}
      <footer className="w-full border-t border-border bg-surface py-12 mt-12 select-none z-10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6 flex flex-col md:flex-row justify-between gap-8 text-xs text-muted-foreground">
          <div className="flex flex-col gap-3 max-w-md">
            <span className="kicker text-[10px] tracking-widest text-primary">{copy.footerTitle}</span>
            <p className="leading-relaxed select-text">
              {copy.footerText}
            </p>
            <span className="text-[10px]">© 2026 Loremaster Archives. All rights reserved.</span>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <span className="kicker text-[10px] tracking-widest text-primary">{copy.integrityTitle}</span>
            <p className="md:text-right leading-relaxed max-w-sm select-text">
              {copy.integrityText}
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-primary transition-colors hover:underline">{copy.licensing}</a>
              <span>•</span>
              <a href="#" className="hover:text-primary transition-colors hover:underline">{copy.contactScribes}</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
