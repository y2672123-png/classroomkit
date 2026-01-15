import React, { useState, useEffect } from 'react';
import { Dices, Plus, Minus, RotateCcw } from 'lucide-react';

type DiceSides = 4 | 6 | 8 | 10 | 12 | 20;

interface DieProps {
  sides: DiceSides;
  value: number;
  rolling: boolean;
  delay: number;
}

// Visual representation of different dice shapes using SVG
const DieShape: React.FC<DieProps> = ({ sides, value, rolling, delay }) => {
  const getShapeParams = () => {
    switch (sides) {
      case 4: // Triangle
        return { 
          points: "50,5 95,90 5,90", 
          viewBox: "0 0 100 100",
          color: "text-emerald-500",
          bg: "bg-emerald-50" 
        };
      case 6: // Square
        return { 
          rect: true, 
          viewBox: "0 0 100 100",
          color: "text-blue-500",
          bg: "bg-blue-50" 
        };
      case 8: // Diamond
        return { 
          points: "50,2 95,50 50,98 5,50", 
          viewBox: "0 0 100 100",
          color: "text-violet-500",
          bg: "bg-violet-50" 
        };
      case 10: // Kite
        return { 
          points: "50,2 95,35 50,98 5,35", 
          viewBox: "0 0 100 100",
          color: "text-fuchsia-500",
          bg: "bg-fuchsia-50" 
        };
      case 12: // Pentagon (Dodecahedron face)
        return { 
          points: "50,2 95,35 79,90 21,90 5,35", 
          viewBox: "0 0 100 100",
          color: "text-orange-500",
          bg: "bg-orange-50" 
        };
      case 20: // Hexagon (Icosahedron projection)
        return { 
          points: "50,2 93,25 93,75 50,98 7,75 7,25", 
          viewBox: "0 0 100 100",
          color: "text-rose-500",
          bg: "bg-rose-50" 
        };
      default:
        return { rect: true, viewBox: "0 0 100 100", color: "text-slate-500", bg: "bg-slate-50" };
    }
  };

  const params = getShapeParams();

  return (
    <div 
      className={`relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center transition-all duration-700 ${rolling ? 'animate-roll' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <svg 
        viewBox={params.viewBox} 
        className={`w-full h-full drop-shadow-md ${params.color}`}
        fill="currentColor"
      >
        {params.rect ? (
          <rect x="5" y="5" width="90" height="90" rx="15" />
        ) : (
          <polygon points={params.points} strokeLinejoin="round" strokeWidth="8" stroke="currentColor" />
        )}
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center font-black text-white text-2xl sm:text-3xl pb-1 ${rolling ? 'opacity-0' : 'opacity-100 transition-opacity duration-300 delay-300'}`}>
        {value}
      </span>
    </div>
  );
};

const DiceRoller: React.FC = () => {
  const [diceType, setDiceType] = useState<DiceSides>(6);
  const [diceCount, setDiceCount] = useState<number>(1);
  const [results, setResults] = useState<number[]>([1]);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(1);

  // Update results array size when count changes
  useEffect(() => {
    setResults(Array(diceCount).fill(1).map(() => 1));
    setTotal(diceCount);
  }, [diceCount, diceType]);

  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    
    // Animation duration
    setTimeout(() => {
      const newResults = Array(diceCount).fill(0).map(() => Math.floor(Math.random() * diceType) + 1);
      setResults(newResults);
      setTotal(newResults.reduce((a, b) => a + b, 0));
      setIsRolling(false);
    }, 600);
  };

  const adjustCount = (delta: number) => {
    const newCount = Math.max(1, Math.min(12, diceCount + delta));
    setDiceCount(newCount);
  };

  const diceOptions: DiceSides[] = [4, 6, 8, 10, 12, 20];

  return (
    <div className="flex flex-col h-full space-y-8 max-w-4xl mx-auto">
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Dice Type Selector */}
          <div className="flex flex-col items-center md:items-start gap-3 w-full md:w-auto">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">주사위 종류 (면의 수)</span>
            <div className="flex flex-wrap justify-center gap-2">
              {diceOptions.map((sides) => (
                <button
                  key={sides}
                  onClick={() => !isRolling && setDiceType(sides)}
                  className={`
                    w-12 h-12 rounded-xl font-bold text-lg transition-all
                    ${diceType === sides 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
                  `}
                >
                  {sides}
                </button>
              ))}
            </div>
          </div>

          {/* Divider on mobile */}
          <div className="w-full h-px bg-slate-100 md:hidden"></div>

          {/* Dice Count Selector */}
          <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">주사위 개수</span>
            <div className="flex items-center gap-4 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
              <button 
                onClick={() => adjustCount(-1)}
                disabled={diceCount <= 1 || isRolling}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Minus size={20} />
              </button>
              <span className="text-2xl font-black text-slate-800 w-8 text-center tabular-nums">{diceCount}</span>
              <button 
                onClick={() => adjustCount(1)}
                disabled={diceCount >= 12 || isRolling}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Rolling Area */}
      <div className="flex-1 min-h-[400px] flex flex-col items-center justify-between bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 p-8">
        
        {/* Dice Grid */}
        <div className="flex-1 w-full flex items-center justify-center">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-3xl">
            {results.map((val, idx) => (
              <DieShape 
                key={idx} 
                sides={diceType} 
                value={val} 
                rolling={isRolling} 
                delay={idx * 50} // Staggered animation
              />
            ))}
          </div>
        </div>

        {/* Total & Action */}
        <div className="w-full flex flex-col items-center gap-6 mt-8">
          <div className="bg-white px-8 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Sum</span>
            <span className={`text-4xl font-black tabular-nums transition-colors duration-300 ${isRolling ? 'text-slate-300' : 'text-indigo-600'}`}>
              {total}
            </span>
          </div>

          <button
            onClick={rollDice}
            disabled={isRolling}
            className={`
              w-full max-w-sm py-4 rounded-xl text-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 transition-all transform
              ${isRolling 
                ? 'bg-slate-400 cursor-not-allowed scale-95' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-indigo-200'}
            `}
          >
            <Dices className={isRolling ? 'animate-spin' : ''} />
            {isRolling ? '굴리는 중...' : '주사위 굴리기'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiceRoller;