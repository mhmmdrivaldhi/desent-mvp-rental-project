'use client';

import { useState } from 'react';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { Sun, Moon, Info } from 'lucide-react';

export default function WorkspacePreview() {
  const {
    selectedDesk,
    selectedChair,
    selectedMonitor,
    selectedLighting,
    selectedAccessories,
    selectedDeskColor,
    selectedChairColor,
  } = useWorkspaceStore();
  const [isNightMode, setIsNightMode] = useState(false);
  const hasAccessory = (id: string) => {
    return selectedAccessories.some((acc) => acc.id === id);
  };

  return (
    <div className="relative w-full aspect-[4/3] max-w-2xl mx-auto rounded-3xl overflow-hidden premium-shadow-lg border border-[#efebdf] bg-[#faf8f5] flex flex-col justify-between p-4 sm:p-6 select-none group">
      <div className={`absolute inset-0 transition-colors duration-1000 ${
        isNightMode ? 'bg-[#14211a]' : 'bg-[#faf8f5]'
      }`} />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="leaf-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40 0 C50 20 70 30 80 40 C60 50 50 70 40 80 C30 60 10 50 0 40 C20 30 30 20 40 0 Z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#leaf-pattern)" className={isNightMode ? 'text-[#faf8f5]' : 'text-forest-green'} />
        </svg>
      </div>
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5 glassmorphism px-3 py-1.5 rounded-full text-xs font-semibold text-forest-green border border-forest-green/10">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse" />
          <span>Interactive 2D Preview</span>
        </div>
        <button
          onClick={() => setIsNightMode(!isNightMode)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm border transition-all duration-500 cursor-pointer ${
            isNightMode 
              ? 'bg-forest-green text-soft-cream border-secondary-green hover:bg-secondary-green' 
              : 'bg-white text-forest-green border-[#efebdf] hover:border-forest-green/20 hover:bg-soft-cream'
          }`}
        >
          {isNightMode ? (
            <>
              <Moon className="w-3.5 h-3.5 text-amber-300" />
              <span>Night Ambient</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>Daylight</span>
            </>
          )}
        </button>
      </div>
      <div className="relative w-full flex-grow flex items-center justify-center -mt-2">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-full max-h-[420px]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bali-sunrise" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffb07c" />
              <stop offset="40%" stopColor="#ff7c7c" />
              <stop offset="100%" stopColor="#372635" />
            </linearGradient>
            <linearGradient id="bali-night" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0a1215" />
              <stop offset="60%" stopColor="#14211a" />
              <stop offset="100%" stopColor="#2b3b33" />
            </linearGradient>
            <linearGradient id="wall-day" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#faf8f5" />
              <stop offset="100%" stopColor="#f3eee3" />
            </linearGradient>
            <linearGradient id="wall-night" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#14211a" />
              <stop offset="100%" stopColor="#0b130f" />
            </linearGradient>
            <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe680" stopOpacity="0.8" />
              <stop offset="25%" stopColor="#ffd11a" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#ffb833" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffb833" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bar-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fffae6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#fffae6" stopOpacity="0" />
            </linearGradient>
            <pattern id="wood-lines" width="100" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0,5 Q 50,7 100,5 M 0,15 Q 50,13 100,15" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <path
            d="M 220, 310 L 220, 160 A 180,180 0 0 1 580, 160 L 580, 310 Z"
            fill={isNightMode ? '#0d1612' : '#ebdcc5'}
            className="transition-colors duration-1000"
          />
          <path
            d="M 230, 310 L 230, 160 A 170,170 0 0 1 570, 160 L 570, 310 Z"
            fill={isNightMode ? 'url(#bali-night)' : 'url(#bali-sunrise)'}
            className="transition-all duration-1000"
          />

          <g opacity={isNightMode ? '0.4' : '0.7'} className="transition-opacity duration-1000">
            <polygon points="300,310 400,230 480,310" fill={isNightMode ? '#1e3027' : '#9c7379'} className="transition-colors duration-1000" />
            {isNightMode ? (
              <circle cx="340" cy="180" r="15" fill="#fcfbf9" opacity="0.9" />
            ) : (
              <circle cx="350" cy="200" r="28" fill="#ffdcb3" opacity="0.65" />
            )}
            <path
              d="M 520,310 Q 500,240 450,210 Q 480,210 500,225 Q 490,195 460,195 Q 490,180 520,205 Q 545,185 530,220 Z"
              fill={isNightMode ? '#070b09' : '#573d4c'}
              className="transition-colors duration-1000"
            />
            <path
              d="M 260,310 Q 280,250 320,230 Q 300,220 290,240 Q 295,210 325,215 Q 310,200 290,210 Q 315,190 335,215 Z"
              fill={isNightMode ? '#070b09' : '#573d4c'}
              className="transition-colors duration-1000"
            />
          </g>
          <path
            d="M 400, 75 L 400, 310 M 230, 210 L 570, 210 M 245, 140 L 555, 140"
            stroke={isNightMode ? '#14211a' : '#faf8f5'}
            strokeWidth="3"
            opacity="0.3"
            className="transition-colors duration-1000"
          />
          <rect
            x="50"
            y="350"
            width="700"
            height="10"
            fill={isNightMode ? '#18271f' : '#efebdf'}
            className="transition-colors duration-1000"
          />
          <rect
            x="50"
            y="360"
            width="700"
            height="70"
            fill={isNightMode ? '#0b110e' : '#f0e6d6'}
            className="transition-colors duration-1000"
          />
          <path
            d="M 120, 360 L 90, 430 M 240, 360 L 210, 430 M 380, 360 L 360, 430 M 520, 360 L 510, 430 M 660, 360 L 670, 430"
            stroke={isNightMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)'}
            strokeWidth="1.5"
            className="transition-colors duration-1000"
          />
          {hasAccessory('acc-plant-monstera') && (
            <g className="animate-float" style={{ animationDelay: '0.5s' }}>
              <path d="M 115, 340 L 145, 340 L 140, 395 L 120, 395 Z" fill="#d37e5c" />
              <ellipse cx="130" cy="340" rx="15" ry="3" fill="#b96443" />
              <ellipse cx="130" cy="395" rx="10" ry="2" fill="#9c4a2b" />
              <path d="M 130,340 Q 120,290 90,265" fill="none" stroke="#2e5539" strokeWidth="2.5" />
              <path d="M 130,340 Q 135,275 145,230" fill="none" stroke="#2e5539" strokeWidth="2.5" />
              <path d="M 130,340 Q 140,305 170,285" fill="none" stroke="#2e5539" strokeWidth="2" />
              <path d="M 130,340 Q 115,310 100,315" fill="none" stroke="#2e5539" strokeWidth="1.5" />
              <path
                d="M 90,265 C 75,250 60,255 55,270 C 50,285 70,300 90,265 Z M 70,258 L 50,262 M 65,272 L 45,280 M 72,285 L 55,300"
                fill="#274830"
                stroke="#2e5539"
                strokeWidth="1"
              />
              <path
                d="M 145,230 C 135,210 150,185 165,190 C 180,195 170,225 145,230 Z M 142,212 L 125,205 M 155,205 L 150,180 M 165,215 L 180,205"
                fill="#315b3e"
                stroke="#3c6c4c"
                strokeWidth="1.5"
              />
              <path
                d="M 170,285 C 185,275 195,290 190,305 C 185,320 165,305 170,285 Z M 180,290 L 198,285 M 185,300 L 202,305"
                fill="#1f3b27"
                stroke="#274830"
                strokeWidth="1"
              />
              <path d="M 100,315 C 90,305 95,290 105,295 C 115,300 110,315 100,315 Z" fill="#2d5237" />
            </g>
          )}
          <g className="transition-all duration-500">
            <path
              d="M 330, 395 L 430, 395 M 380, 340 L 380, 395 M 345, 395 L 345, 403 M 415, 395 L 415, 403"
              stroke="#2c2c2c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="345" cy="405" r="5" fill="#121212" />
            <circle cx="415" cy="405" r="5" fill="#121212" />
            <circle cx="380" cy="398" r="4" fill="#121212" />
            <rect x="374" y="335" width="12" height="40" rx="2" fill="#404040" />
            <path
              d="M 320, 335 L 440, 335 Q 440, 315 380, 315 Q 320, 315 320, 335 Z"
              fill={selectedChairColor}
              style={{ transition: 'fill 0.8s ease' }}
              className="premium-shadow"
            />
            <path d="M 320, 330 Q 380, 322 440, 330" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none" />
            {selectedChair.id === 'chair-kuta-mesh' ? (
              <g>
                <path d="M 380, 315 Q 380, 240 375, 205" fill="none" stroke="#737373" strokeWidth="6" strokeLinecap="round" />
                <path
                  d="M 325, 205 C 320, 255 330, 305 340, 315 L 420, 315 C 430, 305 440, 255 435, 205 C 430, 185 330, 185 325, 205 Z"
                  fill="none"
                  stroke={selectedChairColor}
                  strokeWidth="8"
                  style={{ transition: 'stroke 0.8s ease' }}
                />
                <path
                  d="M 332, 205 C 330, 240 338, 280 345, 310 M 345, 200 C 342, 240 350, 280 357, 310 M 360, 195 C 358, 240 362, 280 370, 310 M 375, 195 C 375, 240 375, 280 380, 310 M 390, 195 C 392, 240 388, 280 390, 310 M 405, 200 C 408, 240 400, 280 403, 310 M 418, 205 C 420, 240 412, 280 415, 310"
                  fill="none"
                  stroke={selectedChairColor}
                  strokeWidth="1.5"
                  opacity="0.4"
                  style={{ transition: 'stroke 0.8s ease' }}
                />
                <path
                  d="M 350, 175 Q 380, 168 410, 175 Q 405, 190 380, 190 Q 355, 190 350, 175 Z"
                  fill={selectedChairColor}
                  stroke="#525252"
                  strokeWidth="1.5"
                  style={{ transition: 'fill 0.8s ease' }}
                />
                <path d="M 380, 190 L 380, 200" stroke="#737373" strokeWidth="4" />
              </g>
            ) : selectedChair.id === 'chair-uluwatu-leather' ? (
              <g>
                <path
                  d="M 320, 205 C 315, 245 325, 295 335, 310 L 425, 310 C 435, 295 445, 245 440, 205 C 430, 185 330, 185 320, 205 Z"
                  fill="#4a2f1b"
                  stroke="#382111"
                  strokeWidth="2"
                />
                <path
                  d="M 328, 210 C 324, 245 332, 288 342, 302 L 418, 302 C 428, 288 436, 245 432, 210 C 425, 192 335, 192 328, 210 Z"
                  fill={selectedChairColor}
                  style={{ transition: 'fill 0.8s ease' }}
                />
                <circle cx="360" cy="225" r="2.5" fill="rgba(0,0,0,0.5)" />
                <circle cx="400" cy="225" r="2.5" fill="rgba(0,0,0,0.5)" />
                <circle cx="362" cy="265" r="2.5" fill="rgba(0,0,0,0.5)" />
                <circle cx="398" cy="265" r="2.5" fill="rgba(0,0,0,0.5)" />
                <path d="M 360, 225 Q 380, 220 400, 225 M 362, 265 Q 380, 260 398, 265 M 360, 225 L 362, 265 M 400, 225 L 398, 265" stroke="rgba(0,0,0,0.2)" strokeWidth="1" fill="none" />
              </g>
            ) : (
              <g>
                <path
                  d="M 330, 200 C 315, 230 325, 310 335, 315 L 425, 315 C 435, 310 445, 230 430, 200 C 415, 180 345, 180 330, 200 Z"
                  fill={selectedChairColor}
                  style={{ transition: 'fill 0.8s ease' }}
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="2"
                />
                <path
                  d="M 336, 204 C 324, 230 332, 298 340, 308 L 420, 308 C 428, 298 436, 230 424, 204"
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />
              </g>
            )}
            <path d="M 315, 275 L 305, 275 L 305, 310 L 325, 310" stroke="#333333" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 445, 275 L 455, 275 L 455, 310 L 435, 310" stroke="#333333" strokeWidth="4" strokeLinecap="round" fill="none" />
            <rect x="300" y="270" width="12" height="6" rx="2" fill="#121212" />
            <rect x="448" y="270" width="12" height="6" rx="2" fill="#121212" />
          </g>

          <g className="transition-all duration-500">
            {selectedDesk.id === 'desk-ubud-teak' ? (
              <g>
                <polygon points="190,300 230,300 215,360 175,360" fill="#262626" />
                <polygon points="192,302 215,302 205,358 182,358" fill="#404040" />
                <polygon points="570,300 610,300 625,360 585,360" fill="#262626" />
                <polygon points="585,302 608,302 598,358 575,358" fill="#404040" />
                <rect x="220" y="298" width="360" height="10" fill="#262626" />
              </g>
            ) : selectedDesk.id === 'desk-canggu-bamboo' ? (
              <g>
                <rect x="195" y="298" width="16" height="62" fill="#e5e5e5" />
                <rect x="199" y="298" width="8" height="62" fill="#fafafa" />
                <ellipse cx="203" cy="360" rx="20" ry="4" fill="#d4d4d4" />
                <ellipse cx="203" cy="360" rx="16" ry="2" fill="#fafafa" />
                <rect x="589" y="298" width="16" height="62" fill="#e5e5e5" />
                <rect x="593" y="298" width="8" height="62" fill="#fafafa" />
                <ellipse cx="597" cy="360" rx="20" ry="4" fill="#d4d4d4" />
                <ellipse cx="597" cy="360" rx="16" ry="2" fill="#fafafa" />
              </g>
            ) : (
              <g>
                <rect x="198" y="298" width="22" height="60" rx="1" fill="#171717" />
                <rect x="204" y="298" width="10" height="60" fill="#262626" />
                <path d="M 160,358 L 260,358 L 255,364 L 165,364 Z" fill="#171717" />
                <circle cx="170" cy="362" r="2.5" fill="#0a0a0a" />
                <circle cx="250" cy="362" r="2.5" fill="#0a0a0a" />
                <rect x="580" y="298" width="22" height="60" rx="1" fill="#171717" />
                <rect x="586" y="298" width="10" height="60" fill="#262626" />
                <path d="M 540,358 L 640,358 L 635,364 L 545,364 Z" fill="#171717" />
                <circle cx="550" cy="362" r="2.5" fill="#0a0a0a" />
                <circle cx="630" cy="362" r="2.5" fill="#0a0a0a" />
                <rect x="360" y="298" width="80" height="15" fill="#121212" />
                <circle cx="430" cy="305" r="2" fill="#10b981" /> 
              </g>
            )}
            <path
              d="M 155, 296 L 645, 296 L 640, 304 L 160, 304 Z"
              fill={selectedDeskColor}
              style={{ transition: 'fill 0.8s ease', filter: 'brightness(0.7)' }}
            />
            <path
              d="M 170, 280 L 630, 280 L 645, 296 L 155, 296 Z"
              fill={selectedDeskColor}
              style={{ transition: 'fill 0.8s ease' }}
              className="premium-shadow"
            />
            <path
              d="M 170, 280 L 630, 280 L 645, 296 L 155, 296 Z"
              fill="url(#wood-lines)"
              pointerEvents="none"
              opacity={selectedDesk.id === 'desk-seminyak-carbon' ? '0.1' : '0.4'}
            />
            <path
              d="M 170, 280 L 630, 280 L 645, 296 L 155, 296 Z"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
              fill="none"
              pointerEvents="none"
            />
          </g>
          {hasAccessory('acc-sayan-mat') && (
            <g>
              <path
                d="M 285, 294 L 515, 294 L 512, 296 L 288, 296 Z"
                fill="#2c3e35"
                opacity="0.9"
              />
              <path
                d="M 295, 283 L 505, 283 L 515, 294 L 285, 294 Z"
                fill="#344e41"
                className="transition-colors duration-500"
              />
              <path
                d="M 298, 284 L 502, 284 L 511, 293 L 289, 293 Z"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.8"
                strokeDasharray="2,2"
                fill="none"
              />
            </g>
          )}
          {hasAccessory('acc-gianyar-keyboard') && (
            <g>
              <path d="M 335, 291 L 465, 291 L 468, 295 L 332, 295 Z" fill="#5c4632" />
              <path d="M 338, 289 L 462, 289 L 464, 292 L 336, 292 Z" fill="#171717" />
              <path d="M 340, 290 L 460, 290" stroke="#faf0e6" strokeWidth="1" strokeDasharray="3,1" />
              <path d="M 339, 292 L 461, 292" stroke="#bfbbaf" strokeWidth="1.5" strokeDasharray="4,1.5" />
              <path d="M 341, 294 L 459, 294" stroke="#c5a880" strokeWidth="1.5" strokeDasharray="2,1,10,1,2,1" />
            </g>
          )}
          {hasAccessory('acc-speakers') && (
            <g>
              <rect x="210" y="240" width="30" height="50" rx="3" fill="#5c4632" stroke="#3d2d20" strokeWidth="1" />
              <rect x="213" y="243" width="24" height="44" rx="2" fill="#1f1f1f" />
              <circle cx="225" cy="253" r="5" fill="#0a0a0a" stroke="#d4d4d4" strokeWidth="1" />
              <circle cx="225" cy="272" r="9" fill="#121212" stroke="#c5a880" strokeWidth="1.5" />
              <circle cx="225" cy="272" r="3" fill="#000000" />
              <rect x="560" y="240" width="30" height="50" rx="3" fill="#5c4632" stroke="#3d2d20" strokeWidth="1" />
              <rect x="563" y="243" width="24" height="44" rx="2" fill="#1f1f1f" />
              <circle cx="575" cy="253" r="5" fill="#0a0a0a" stroke="#d4d4d4" strokeWidth="1" />
              <circle cx="575" cy="272" r="9" fill="#121212" stroke="#c5a880" strokeWidth="1.5" />
              <circle cx="575" cy="272" r="3" fill="#000000" />
            </g>
          )}
          {selectedMonitor && (
            <g className="transition-all duration-500">
              {selectedMonitor.id === 'monitor-kintamani' ? (
                <g>
                  <rect x="388" y="278" width="24" height="8" rx="1" fill="#404040" />
                  <path d="M 400,280 Q 410,230 400,195" fill="none" stroke="#a3a3a3" strokeWidth="7" strokeLinecap="round" />
                  <path d="M 400,280 Q 410,230 400,195" fill="none" stroke="#d4d4d4" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 230,135 Q 400,128 570,135 Q 400,140 230,135 Z" fill="#171717" />
                  <path
                    d="M 230, 135 L 570, 135 C 585, 135 588, 140 588, 145 L 580, 208 C 580, 218 575, 222 560, 222 L 240, 222 C 225, 222 220, 218 220, 208 L 212, 145 C 212, 140 215, 135 230, 135 Z"
                    fill="#0f0f0f"
                    className="premium-shadow-lg"
                  />
                  <path
                    d="M 233, 138 L 567, 138 C 578, 138 580, 142 580, 146 L 574, 205 C 574, 213 570, 217 558, 217 L 242, 217 C 230, 217 226, 213 226, 205 L 220, 146 C 220, 142 222, 138 233, 138 Z"
                    fill={isNightMode ? '#1e293b' : '#fafafa'}
                    className="transition-colors duration-1000"
                  />                  
                  <g opacity="0.85">
                    <rect x="230" y="142" width="40" height="70" fill={isNightMode ? '#111827' : '#f1f5f9'} rx="1" />
                    <rect x="234" y="147" width="22" height="4" fill="#a855f7" rx="0.5" />
                    <rect x="234" y="155" width="28" height="3" fill="#9ca3af" rx="0.5" />
                    <rect x="234" y="161" width="26" height="3" fill="#9ca3af" rx="0.5" />
                    <rect x="274" y="142" width="200" height="70" fill={isNightMode ? '#0f172a' : '#ffffff'} rx="1" className="premium-shadow" />
                    <rect x="282" y="148" width="40" height="4" fill="#3b82f6" rx="1" />
                    <rect x="326" y="148" width="55" height="4" fill="#10b981" rx="1" />
                    <rect x="282" y="156" width="90" height="4" fill="#f59e0b" rx="1" />
                    <rect x="376" y="156" width="30" height="4" fill="#ef4444" rx="1" />
                    <rect x="290" y="164" width="70" height="4" fill="#a855f7" rx="1" />
                    <rect x="364" y="164" width="60" height="4" fill="#3b82f6" rx="1" />
                    <rect x="290" y="172" width="110" height="4" fill="#10b981" rx="1" />
                    <rect x="282" y="180" width="40" height="4" fill="#ec4899" rx="1" />
                    <rect x="478" y="142" width="94" height="70" fill={isNightMode ? '#111827' : '#f8fafc'} rx="1" />
                    <circle cx="525" cy="177" r="18" fill={isNightMode ? '#2b3b33' : '#e2e8f0'} stroke="#c5a880" strokeWidth="1.5" />
                    <rect x="484" y="147" width="82" height="10" fill="url(#bali-sunrise)" rx="2" />
                    <circle cx="525" cy="177" r="6" fill="#c5a880" />
                  </g>
                </g>
              ) : (
                <g>
                  <rect x="384" y="278" width="32" height="8" rx="1" fill="#404040" />
                  <path d="M 390,280 Q 340,240 330,195" fill="none" stroke="#d4d4d4" strokeWidth="5" strokeLinecap="round" />
                  <path d="M 410,280 Q 460,240 470,195" fill="none" stroke="#d4d4d4" strokeWidth="5" strokeLinecap="round" />
                  <g transform="rotate(3 320 175)">
                    <rect x="210" y="130" width="170" height="105" rx="3" fill="#0f0f0f" className="premium-shadow-lg" />
                    <rect x="213" y="133" width="164" height="99" rx="1.5" fill={isNightMode ? '#1e293b' : '#ffffff'} className="transition-colors duration-1000" />
                    <rect x="220" y="140" width="150" height="20" fill="url(#bali-sunrise)" rx="2" />
                    <rect x="220" y="168" width="100" height="4" fill="#a855f7" rx="1" />
                    <rect x="220" y="176" width="130" height="4" fill="#3b82f6" rx="1" />
                    <rect x="220" y="184" width="85" height="4" fill="#10b981" rx="1" />
                    <circle cx="340" cy="190" r="14" fill={isNightMode ? '#111827' : '#f1f5f9'} stroke="#a855f7" strokeWidth="1" />
                  </g>
                  <g transform="rotate(-3 480 175)">
                    <rect x="420" y="130" width="170" height="105" rx="3" fill="#0f0f0f" className="premium-shadow-lg" />
                    <rect x="423" y="133" width="164" height="99" rx="1.5" fill={isNightMode ? '#0f172a' : '#fafafa'} className="transition-colors duration-1000" />
                    <rect x="430" y="140" width="150" height="85" fill={isNightMode ? '#0a0f1d' : '#ffffff'} rx="1" />
                    <rect x="438" y="148" width="40" height="4" fill="#ec4899" rx="1" />
                    <rect x="438" y="156" width="90" height="4" fill="#eab308" rx="1" />
                    <rect x="438" y="164" width="70" height="4" fill="#3b82f6" rx="1" />
                    <rect x="438" y="172" width="110" height="4" fill="#10b981" rx="1" />
                    <rect x="438" y="180" width="80" height="4" fill="#a855f7" rx="1" />
                  </g>
                </g>
              )}
            </g>
          )}

          {selectedLighting && (
            <g className="transition-all duration-500">
              {selectedLighting.id === 'light-lovina-bar' && selectedMonitor && (
                <g>
                  <rect x="382" y="127" width="36" height="4" rx="1" fill="#404040" />
                  <rect x="300" y="124" width="200" height="5" rx="2" fill="#1a1a1a" />
                  <rect x="310" y="128" width="180" height="1" fill="#ffeaa7" />                  
                  {isNightMode && (
                    <polygon
                      points="400,129 170,296 630,296"
                      fill="url(#bar-glow)"
                      opacity="0.65"
                      pointerEvents="none"
                    />
                  )}
                </g>
              )}

              {selectedLighting.id === 'light-bedugul-architect' && (
                <g className="animate-float" style={{ animationDelay: '1s' }}>
                  <ellipse cx="610" cy="285" rx="14" ry="4" fill="#2d2d2d" stroke="#c5a880" strokeWidth="1" />                  
                  <path d="M 610,285 Q 630,220 580,195" fill="none" stroke="#c5a880" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="610" cy="285" r="3.5" fill="#3d2f23" />
                  <circle cx="580" cy="195" r="3.5" fill="#3d2f23" />
                  <path d="M 580,195 Q 540,210 520,185" fill="none" stroke="#c5a880" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 607,270 L 613,250" stroke="#78716c" strokeWidth="1" />
                  <path
                    d="M 505, 175 C 500, 185 505, 195 520, 195 C 535, 195 540, 185 535, 175 C 530, 168 510, 168 505, 175 Z"
                    fill="#854d0e" 
                    stroke="#c5a880"
                    strokeWidth="1.5"
                  />                  
                  <ellipse cx="520" cy="193" rx="10" ry="2" fill="#ffe066" />
                  {isNightMode && (
                    <g pointerEvents="none">
                      <polygon
                        points="520,193 250,296 610,296"
                        fill="url(#lamp-glow)"
                        opacity="0.8"
                      />
                      <circle cx="520" cy="193" r="25" fill="url(#lamp-glow)" opacity="0.9" />
                    </g>
                  )}
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-10 glassmorphism p-3 sm:p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 border border-forest-green/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-forest-green/5 flex items-center justify-center text-forest-green border border-forest-green/10">
            <Info className="w-4.5 h-4.5 text-accent-gold" />
          </div>
          <div className="flex flex-col">
            <div className="text-xs font-bold text-forest-green">{selectedDesk.name}</div>
            <div className="text-[10px] text-forest-green/60 font-medium">
              Stain: <span className="font-semibold text-accent-gold">{selectedDesk.colors?.find(c => c.hex === selectedDeskColor)?.name || 'Custom'}</span>
              {' · '}
              Seat: <span className="font-semibold text-accent-gold">{selectedChair.colors?.find(c => c.hex === selectedChairColor)?.name || 'Custom'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {selectedMonitor && (
            <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-1 bg-forest-green/10 text-forest-green rounded-md">
              Screen
            </span>
          )}
          {selectedLighting && (
            <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-1 bg-forest-green/10 text-forest-green rounded-md">
              Lighting
            </span>
          )}
          {selectedAccessories.map((acc) => (
            <span key={acc.id} className="text-[9px] font-bold tracking-wider uppercase px-2 py-1 bg-[#efebdf] text-forest-green rounded-md">
              {acc.name.split(' ').pop()}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
