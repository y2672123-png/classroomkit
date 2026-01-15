import React from 'react';
import { AppView, ToolCardProps } from '../types';
import { QrCode, Users, Timer, Dices } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: AppView) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, description, icon, onClick, color }) => {
  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col items-start p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full text-left overflow-hidden`}
    >
      <div className={`absolute top-0 right-0 p-32 rounded-full blur-3xl opacity-10 -mr-16 -mt-16 transition-colors ${color}`}></div>
      
      <div className={`p-4 rounded-xl mb-4 ${color.replace('bg-', 'bg-opacity-10 text-')} bg-opacity-10`}>
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed">
        {description}
      </p>
    </button>
  );
};

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-3 py-10">
        <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
          오늘 수업에 필요한 <span className="text-indigo-600">도구</span>를 선택하세요
        </h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          간편한 QR 생성부터 발표자 뽑기, 타이머, 주사위까지. 수업 진행을 더 원활하게 도와드립니다.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <ToolCard
          title="QR 코드 생성기"
          description="URL이나 텍스트를 입력하면 즉시 스캔 가능한 QR 코드를 생성합니다."
          icon={<QrCode />}
          onClick={() => onNavigate(AppView.QR_GENERATOR)}
          color="bg-blue-600"
        />
        <ToolCard
          title="랜덤 명단 뽑기"
          description="학생 명단을 붙여넣고 공평하게 발표자를 무작위로 추첨하세요."
          icon={<Users />}
          onClick={() => onNavigate(AppView.RANDOM_PICKER)}
          color="bg-emerald-600"
        />
        <ToolCard
          title="교실 타이머"
          description="수업 시간 관리, 퀴즈 제한 시간 등을 위한 시각적 스탑워치입니다."
          icon={<Timer />}
          onClick={() => onNavigate(AppView.TIMER)}
          color="bg-amber-500"
        />
        <ToolCard
          title="주사위 던지기"
          description="게임 기반 수업 활동을 위한 디지털 주사위를 굴려보세요."
          icon={<Dices />}
          onClick={() => onNavigate(AppView.DICE_ROLLER)}
          color="bg-rose-500"
        />
      </div>
    </div>
  );
};

export default Home;