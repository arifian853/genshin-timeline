"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Crown
} from "lucide-react";

// Emblems hosted on Genshin Fandom Wiki CDN
const regionLogos: Record<string, string> = {
  "Mondstadt": "https://static.wikia.nocookie.net/gensin-impact/images/8/80/Emblem_Mondstadt.png",
  "Liyue": "https://static.wikia.nocookie.net/gensin-impact/images/f/f8/Emblem_Liyue.png",
  "Inazuma": "https://static.wikia.nocookie.net/gensin-impact/images/9/9e/Emblem_Inazuma.png",
  "Sumeru": "https://static.wikia.nocookie.net/gensin-impact/images/3/38/Emblem_Sumeru.png",
  "Fontaine": "https://static.wikia.nocookie.net/gensin-impact/images/4/49/Emblem_Fontaine.png",
  "Natlan": "https://static.wikia.nocookie.net/gensin-impact/images/c/c3/Emblem_Natlan.png",
  "Snezhnaya": "https://static.wikia.nocookie.net/gensin-impact/images/5/5a/Emblem_Snezhnaya.png",
  "Celestia": "https://static.wikia.nocookie.net/gensin-impact/images/9/96/Celestia_Icon.png",
  "Global": "https://static.wikia.nocookie.net/gensin-impact/images/9/96/Celestia_Icon.png"
};

// Render custom emblem from internet or fallback to placeholders
function RegionLogo({ regionName }: { regionName: string }) {
  const logoUrl = regionLogos[regionName];
  
  if (logoUrl) {
    return (
      <div className="flex items-center justify-center w-8 h-8 border border-border bg-background dark:border-zinc-800 overflow-hidden select-none p-1">
        <img 
          src={logoUrl} 
          alt={`${regionName} emblem`} 
          className="w-full h-full object-contain dark:brightness-110 dark:contrast-110"
        />
      </div>
    );
  }
  
  // Custom styled Crown for Khaenri'ah
  if (regionName === "Khaenri'ah") {
    return (
      <div className="flex items-center justify-center w-8 h-8 border border-border text-amber-600 bg-background dark:border-zinc-800 select-none">
        <Crown className="w-4.5 h-4.5" />
      </div>
    );
  }
  
  // For subregions beyond the main 7 and Celestia, render a question mark
  return (
    <div className="flex items-center justify-center w-8 h-8 border border-border text-muted-foreground bg-background dark:border-zinc-800 select-none font-semibold text-xs font-display">
      ?
    </div>
  );
}

// Hover description for note categories in English
const NOTE_DESCRIPTIONS = {
  default: "Explanatory note outlining deductions and reasoning used by historians.",
  assumption: "Editor's Assumption: Game developers often deliberately obscure information. Scribes make logical deductions based on available facts.",
  translation: "Translation Note: Used when the original Chinese text and official English localization do not match. Chinese text always takes priority.",
  discrepancy: "Lore Discrepancy: Occurs when in-game information is self-contradictory, retroactively changed, or contradicts outside media like the manga."
};

// Component for rendering interactive citations/notes
function InteractiveRef({ value }: { value: string }) {
  const [showTooltip, setShowTooltip] = useState(false);

  const isNumber = /^\d+$/.test(value);
  let type: 'number' | 'assumption' | 'translation' | 'discrepancy' | 'note' = 'note';
  let displayName = value;
  let desc = NOTE_DESCRIPTIONS.default;

  if (isNumber) {
    type = 'number';
    displayName = `${value}`;
  } else if (value.toLowerCase().startsWith('assumption')) {
    type = 'assumption';
    displayName = value;
    desc = NOTE_DESCRIPTIONS.assumption;
  } else if (value.toLowerCase().startsWith('translation')) {
    type = 'translation';
    displayName = 'Translation';
    desc = NOTE_DESCRIPTIONS.translation;
  } else if (value.toLowerCase().startsWith('lore discrepancy') || value.toLowerCase().startsWith('discrepancy')) {
    type = 'discrepancy';
    displayName = 'Discrepancy';
    desc = NOTE_DESCRIPTIONS.discrepancy;
  } else if (value.toLowerCase().startsWith('note')) {
    type = 'note';
    displayName = value;
    desc = NOTE_DESCRIPTIONS.default;
  }

  return (
    <span 
      className="relative inline-block select-none"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={() => setShowTooltip(!showTooltip)}
    >
      {type === 'number' ? (
        <span className="text-[10px] font-semibold text-primary align-super mx-0.5 cursor-pointer hover:underline font-display">
          [{displayName}]
        </span>
      ) : (
        <span className={`inline-flex items-center text-[9px] font-medium tracking-wide uppercase px-1 py-0.5 mx-1 cursor-pointer border select-none transition-colors
          ${type === 'assumption' ? 'border-primary/40 text-primary hover:bg-primary/5' : ''}
          ${type === 'translation' ? 'border-muted-foreground/30 text-muted-foreground hover:bg-muted/10' : ''}
          ${type === 'discrepancy' ? 'border-amber-600/40 text-amber-600 dark:text-amber-500 hover:bg-amber-500/5' : ''}
          ${type === 'note' ? 'border-primary/40 text-primary hover:bg-primary/5' : ''}
        `}>
          {displayName}
        </span>
      )}
      
      {showTooltip && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-card text-foreground text-xs p-3 border border-border shadow-xl z-50 animate-in fade-in slide-in-from-bottom-2 duration-150 rounded-none pointer-events-none text-left">
          <strong className="block text-[10px] uppercase tracking-wider text-primary mb-1 font-display">
            {isNumber ? `Reference #${value}` : value}
          </strong>
          {desc}
        </span>
      )}
    </span>
  );
}

// Highlight entity texts
function EntityHighlighter({ text, entities }: { text: string; entities: string[] }) {
  if (!text) return null;

  const escapedEntities = entities.map(e => e.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  escapedEntities.sort((a, b) => b.length - a.length);
  
  const pattern = new RegExp(`\\b(${escapedEntities.join('|')})\\b`, 'g');
  
  const parts = [];
  let lastIndex = 0;
  let match;
  
  while ((match = pattern.exec(text)) !== null) {
    const before = text.substring(lastIndex, match.index);
    if (before) {
      parts.push(before);
    }
    parts.push(
      <strong key={`ent-${match.index}`} className="font-semibold text-foreground dark:text-zinc-150 font-sans">
        {match[0]}
      </strong>
    );
    lastIndex = pattern.lastIndex;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  return <>{parts.length > 0 ? parts : text}</>;
}

// Clean spacing and formatting
function parseParagraphContent(content: string) {
  let cleaned = content
    .replace(/\s+,\s*/g, ', ')
    .replace(/\s+\.\s*/g, '. ')
    .replace(/\s+;\s*/g, '; ')
    .replace(/\s+:\s*/g, ': ')
    .replace(/\s+\?\s*/g, '? ')
    .replace(/\s+!\s*/g, '! ')
    .replace(/\s*―\s*/g, ' — ') 
    .replace(/\s+/g, ' ')
    .trim();

  // Known entities to bold for editorial catalog feel
  const entities = [
    "Light Realm", "Vishap Realm", "Seven Sovereigns", "Nibelung", "Apep", 
    "Heavenly Principles", "Celestia", "Four Shades", "Istaroth", "Naberius", 
    "Ronova", "Asmoday", "First Era", "Sal Vindagnyr", "Vindagnyr", "Lang-Gan", 
    "The Chasm", "Enkanomiya", "Tsurumi Island", "Thunderbird", "Violet Court", 
    "Egeria", "Hydro Dragon Sovereign", "Hydro Dragon", "Pyro Dragon Sovereign", 
    "Natlantea", "Night Kingdom", "Hyperborea", "Frostmoon Scions", "Cecilia Garden", 
    "Decarabian", "Boreas", "Gunnhildr Clan", "Lawrence Clan", "Imunlaukr Clan", 
    "Barbatos", "Nameless Bard", "Amos", "Red-Haired Warrior", "Guili Assembly", 
    "Guizhong", "Morax", "Xiao", "Marchosius", "Millelith", "Mora", "Azdaha", 
    "Skybracer", "Havria", "Khaenri'ah", "Dainsleif", "Rhinedottir", "Gold", 
    "Five Sinners", "Cataclysm", "Alatus", "Rostam", "Rosalyne-Kruzchka Lohefalter", 
    "Arundolyn", "Crux", "Rex Lapis", "Raiden Shogun", "Makoto", "Ei", "Kitsune Saiguu", 
    "Yae Miko", "Chiyo", "Sasayuri", "Orobashi", "Watatsumi Island", "Kaeya", 
    "Diluc", "Pierro", "Tsaritsa", "Harbingers", "Fatui", "Abyss Order", "Irminsul"
  ];

  const bracketRegex = /\[\s*(.*?)\s*\]/g;
  const parts: Array<{ type: 'text' | 'ref', value: string }> = [];
  let lastIndex = 0;
  let match;

  while ((match = bracketRegex.exec(cleaned)) !== null) {
    const textBefore = cleaned.substring(lastIndex, match.index);
    if (textBefore) {
      parts.push({ type: 'text', value: textBefore });
    }
    parts.push({ type: 'ref', value: match[1].trim() });
    lastIndex = bracketRegex.lastIndex;
  }
  
  if (lastIndex < cleaned.length) {
    parts.push({ type: 'text', value: cleaned.substring(lastIndex) });
  }

  return parts.map((part, index) => {
    if (part.type === 'ref') {
      return (
        <InteractiveRef key={`ref-${index}`} value={part.value} />
      );
    }
    return <EntityHighlighter key={`text-${index}`} text={part.value} entities={entities} />;
  });
}

// Detect major events to activate .is-major crimson bullet
const isMajorEvent = (content: string) => {
  const c = content.trim().toLowerCase();
  return c.includes('nail descends') || 
         c.includes('cataclysm') || 
         c.includes('slain') || 
         c.includes('defeated') || 
         c.includes('war of funerary flame') ||
         c.includes('godhood') ||
         c.includes('unlimited abyssal power') ||
         c.includes('destroyed by a celestial nail') ||
         c.includes('celestial nail falls') ||
         c.includes('first cryo archon') ||
         c.startsWith('>6000 years ago') ||
         c.startsWith('~6000 years ago') ||
         c.startsWith('500 years ago') ||
         c.startsWith('>500 years ago') ||
         c.startsWith('~500 years ago') ||
         c.startsWith('2600 years ago') ||
         c.startsWith('>2600 years ago');
};

export interface TimelineItem {
  era: string;
  type: string;
  content: string;
}

interface TimelineCardProps {
  regionName: string;
  items: TimelineItem[];
  index: number;
}

export default function TimelineCard({ regionName, items, index }: TimelineCardProps) {
  const containsMajor = items.some(item => isMajorEvent(item.content));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.2), ease: "easeOut" }}
      className="relative flex flex-col md:flex-row border-b border-border py-8 md:py-10 last:border-b-0"
    >
      {/* 1. Region sidebar Column (on desktop) */}
      <div className="w-full md:w-[180px] md:pr-6 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 mb-4 md:mb-0 select-none">
        <div className="flex items-center md:items-end gap-2 md:flex-col">
          <span className="kicker tracking-widest text-[9px] md:text-right">Region</span>
          <h3 className="font-semibold tracking-tight text-foreground text-sm md:text-right mt-0 md:mt-1 font-display">
            {regionName === "Global" ? "Global Teyvat" : regionName}
          </h3>
        </div>
        <RegionLogo regionName={regionName} />
      </div>

      {/* 2. Timeline Gutter (contains vertical line and bullet) */}
      <div className="hidden md:flex flex-col items-center justify-start w-[40px] relative select-none">
        <div className="absolute top-0 bottom-0 left-[19px] w-[1px] bg-border dark:bg-zinc-850" />
        
        <div 
          className={`absolute top-2 w-[11px] h-[11px] border border-primary z-10 transition-colors duration-300
            ${containsMajor ? 'bg-primary is-major' : 'bg-background'}
          `}
          title={containsMajor ? "Major Event" : "Historical Record"}
        />
      </div>

      {/* Mobile line indicator */}
      <div className="flex md:hidden items-center gap-3 mb-3 select-none">
        <div className="flex items-center justify-start w-[20px] relative h-5">
          <div className="absolute top-0 bottom-0 left-[9px] w-[1px] bg-border dark:bg-zinc-800" />
          <div 
            className={`absolute top-1/2 -translate-y-1/2 left-[5px] w-[9px] h-[9px] border border-primary z-10
              ${containsMajor ? 'bg-primary is-major' : 'bg-background'}
            `}
          />
        </div>
        <span className="text-[10px] font-semibold text-primary uppercase tracking-wider font-display">
          {containsMajor ? "Major Peril" : "Chronicle"}
        </span>
      </div>

      {/* 3. Event contents Column */}
      <div className="flex-1 md:pl-6 flex flex-col gap-5">
        {items.map((item, itemIdx) => {
          const contentStr = item.content.trim();
          const isQuote = contentStr.startsWith('"') || contentStr.startsWith('“');
          
          if (isQuote) {
            const lastBracketIdx = contentStr.lastIndexOf('[');
            let quoteText = contentStr;
            let attribution = "";
            
            if (lastBracketIdx !== -1 && contentStr.endsWith(']')) {
              quoteText = contentStr.substring(0, lastBracketIdx).trim();
              attribution = contentStr.substring(lastBracketIdx);
            }
            
            let cleanedQuote = quoteText.replace(/^["“]/, '').replace(/["”]$/, '');
            
            return (
              <div key={itemIdx} className="tl-pullquote animate-fade-in">
                <p className="italic">
                  “{cleanedQuote}”
                </p>
                {attribution && (
                  <span className="attr">
                    Scribes Archive: {parseParagraphContent(attribution)}
                  </span>
                )}
              </div>
            );
          }

          const isMajor = isMajorEvent(contentStr);

          return (
            <div 
              key={itemIdx} 
              className={`tl-body text-foreground/90 transition-all duration-300
                ${isMajor ? 'font-medium border-l-2 border-primary/20 pl-3 py-0.5' : ''}
              `}
            >
              {parseParagraphContent(item.content)}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
