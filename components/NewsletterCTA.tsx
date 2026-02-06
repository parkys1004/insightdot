import React, { useState } from 'react';
import { Mail, X, Check } from 'lucide-react';

const NewsletterCTA: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus('success');
      setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full mx-auto md:mx-0 animate-fade-in-up">
      <div className="bg-slate-900 rounded-2xl p-5 shadow-2xl border border-slate-700 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {status === 'idle' ? (
          <>
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 bg-blue-600/20 rounded-lg">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base">상위 1% 마케터의 비밀 노트</h4>
                <p className="text-slate-400 text-xs mt-1">매주 월요일 아침, 3분 만에 읽는 트렌드 요약.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input 
                type="email" 
                placeholder="이메일 주소 입력" 
                className="flex-1 bg-slate-800 border border-slate-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 placeholder-slate-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors whitespace-nowrap"
              >
                구독
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-2">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="text-white font-bold text-base">구독 완료!</h4>
            <p className="text-slate-400 text-xs">첫 번째 뉴스레터가 곧 발송됩니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterCTA;
