import React, { useState, useMemo } from 'react';
import { Users, RotateCcw, Shuffle, Trophy, ListRestart } from 'lucide-react';

const RandomPicker: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [pickedHistory, setPickedHistory] = useState<string[]>([]);
  const [currentWinner, setCurrentWinner] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Parse names from input
  const allNames = useMemo(() => {
    return inputText
      .split(/\n/)
      .map(name => name.trim())
      .filter(name => name.length > 0);
  }, [inputText]);

  // Names that haven't been picked yet
  const remainingNames = useMemo(() => {
    return allNames.filter(name => !pickedHistory.includes(name));
  }, [allNames, pickedHistory]);

  const handlePick = () => {
    if (remainingNames.length === 0) return;

    setIsAnimating(true);
    
    // Shuffle animation effect
    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * remainingNames.length);
      setCurrentWinner(remainingNames[randomIndex]);
      count++;
      
      if (count >= maxCount) {
        clearInterval(interval);
        finalizePick();
      }
    }, 50);
  };

  const finalizePick = () => {
    const randomIndex = Math.floor(Math.random() * remainingNames.length);
    const winner = remainingNames[randomIndex];
    setCurrentWinner(winner);
    setPickedHistory(prev => [...prev, winner]);
    setIsAnimating(false);
  };

  const handleResetHistory = () => {
    if (confirm('뽑기 기록을 모두 초기화 하시겠습니까?')) {
      setPickedHistory([]);
      setCurrentWinner(null);
    }
  };

  const handleClearAll = () => {
    if (confirm('명단과 기록을 모두 삭제하시겠습니까?')) {
      setInputText('');
      setPickedHistory([]);
      setCurrentWinner(null);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6 h-full">
      {/* Left Panel: Input */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Users size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">명단 입력</h2>
          </div>
          <button 
            onClick={handleClearAll}
            className="text-slate-400 hover:text-red-500 transition-colors text-sm flex items-center gap-1"
          >
            <RotateCcw size={14} /> 전체 삭제
          </button>
        </div>
        
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="엑셀에서 이름을 복사하여 여기에 붙여넣으세요.&#13;&#10;(한 줄에 한 명씩 입력됩니다)"
          className="flex-1 w-full p-4 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-mono text-sm leading-relaxed"
        />
        
        <div className="mt-4 flex justify-between text-sm text-slate-500">
          <span>총 인원: {allNames.length}명</span>
          <span>남은 인원: {remainingNames.length}명</span>
        </div>
      </div>

      {/* Right Panel: Result */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <Trophy size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">추첨 결과</h2>
          </div>
          {pickedHistory.length > 0 && (
            <button 
              onClick={handleResetHistory}
              className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors flex items-center gap-2"
            >
              <ListRestart size={16} />
              다시 뽑기 (기록 초기화)
            </button>
          )}
        </div>

        {/* Display Area */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
          {allNames.length === 0 ? (
            <div className="text-center text-slate-400">
              <p>왼쪽에 명단을 먼저 입력해주세요.</p>
            </div>
          ) : (
            <>
              <div className="relative mb-8 w-full flex justify-center">
                 {/* Winner Display */}
                <div className={`
                  relative z-10 w-64 h-64 flex items-center justify-center
                  rounded-full border-8 
                  ${currentWinner 
                    ? 'border-emerald-500 bg-emerald-50 shadow-2xl scale-110' 
                    : 'border-slate-100 bg-slate-50'} 
                  transition-all duration-300
                `}>
                  {currentWinner ? (
                    <span className="text-4xl md:text-5xl font-black text-emerald-600 break-words text-center px-4 animate-in zoom-in spin-in-3 duration-300">
                      {currentWinner}
                    </span>
                  ) : (
                    <span className="text-6xl text-slate-200 font-black">?</span>
                  )}
                </div>
              </div>

              <button
                onClick={handlePick}
                disabled={isAnimating || remainingNames.length === 0}
                className={`
                  w-full max-w-xs py-4 px-6 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2
                  ${isAnimating || remainingNames.length === 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-200 transform hover:-translate-y-1'
                  }
                  transition-all duration-200
                `}
              >
                <Shuffle size={24} />
                {remainingNames.length === 0 
                  ? '모두 뽑았습니다!' 
                  : isAnimating 
                    ? '추첨 중...' 
                    : '무작위 뽑기'}
              </button>
            </>
          )}
        </div>

        {/* History Area */}
        {pickedHistory.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-500 mb-3">지금까지 뽑힌 명단</h3>
            <div className="flex flex-wrap gap-2">
              {pickedHistory.map((name, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RandomPicker;