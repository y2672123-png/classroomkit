import React, { useState } from 'react';
import { Link, Download, Copy, Check } from 'lucide-react';

const QRCodeTool: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Using a reliable public API for QR generation to avoid complex library dependencies in this setup
  // In a full production app with npm, 'qrcode.react' would be preferred.
  // We use a high resolution (300x300) for better quality.
  const qrUrl = text 
    ? `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}` 
    : '';

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleDownload = async () => {
    if (!qrUrl) return;
    try {
        const response = await fetch(qrUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `qrcode-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (e) {
        alert("다운로드를 시작할 수 없습니다. 이미지를 마우스 오른쪽 버튼으로 클릭하여 저장해주세요.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
            <Link size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">QR 코드 생성기</h2>
            <p className="text-slate-500">웹사이트 주소나 텍스트를 입력하세요.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              변환할 텍스트 / URL
            </label>
            <div className="relative">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="https://example.com 또는 텍스트 입력"
                className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
              {text && (
                <button 
                  onClick={() => setText('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 min-h-[350px]">
            {text ? (
              <div className="flex flex-col items-center space-y-6 animate-in fade-in zoom-in duration-300">
                <div className="bg-white p-4 rounded-xl shadow-md">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={qrUrl} 
                    alt="QR Code" 
                    className="w-64 h-64 object-contain"
                  />
                </div>
                
                <div className="flex gap-3 w-full max-w-xs">
                  <button 
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? '복사됨' : '주사위 복사'}
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-colors"
                  >
                    <Download size={18} />
                    저장하기
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400">
                <div className="mx-auto w-16 h-16 mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Link size={32} className="opacity-50" />
                </div>
                <p>입력창에 내용을 입력하면<br/>여기에 QR 코드가 나타납니다.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeTool;