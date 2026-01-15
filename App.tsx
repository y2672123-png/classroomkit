import React, { useState } from 'react';
import { AppView } from './types';
import Home from './components/Home';
import QRCodeTool from './components/QRCodeTool';
import RandomPicker from './components/RandomPicker';
import ClassTimer from './components/ClassTimer';
import DiceRoller from './components/DiceRoller';
import { ArrowLeft, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.QR_GENERATOR:
        return <QRCodeTool />;
      case AppView.RANDOM_PICKER:
        return <RandomPicker />;
      case AppView.TIMER:
        return <ClassTimer />;
      case AppView.DICE_ROLLER:
        return <DiceRoller />;
      case AppView.HOME:
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setCurrentView(AppView.HOME)}
          >
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800 hidden sm:block">
              우리반 교실 도구함
            </h1>
          </div>

          {currentView !== AppView.HOME && (
            <button
              onClick={() => setCurrentView(AppView.HOME)}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-md transition-colors"
            >
              <ArrowLeft size={18} />
              홈으로
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© 2024 Classroom Toolkit. 선생님과 학생들을 위한 도구입니다.</p>
      </footer>
    </div>
  );
};

export default App;