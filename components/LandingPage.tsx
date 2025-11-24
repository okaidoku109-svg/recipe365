import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-stone-50 to-orange-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 text-9xl">🍱</div>
        <div className="absolute bottom-20 right-10 text-9xl">🥢</div>
        <div className="absolute top-1/2 left-1/4 text-7xl">🍚</div>
      </div>

      <div className="relative z-10 w-full max-w-4xl animate-fade-in">
        {/* メイン画像エリア */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8 border-4 border-orange-100">
          <div className="relative">
            {/* 画像を表示 - 実際の画像パスに置き換えてください */}
            <div className="relative h-96 bg-gradient-to-br from-orange-100 to-stone-100 flex items-center justify-center">
              {/* プレースホルダー: 実際の画像に置き換え */}
              <img 
                src="/landing-image.jpg" 
                alt="和朝食の献立"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // 画像が読み込めない場合のフォールバック
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.parentElement;
                  if (fallback) {
                    fallback.innerHTML = `
                      <div class="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                        <div class="text-8xl mb-6">🍱</div>
                        <div class="text-6xl mb-4">🍚</div>
                        <div class="text-5xl">🥢</div>
                      </div>
                    `;
                  }
                }}
              />
              
              {/* オーバーレイテキスト */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                  かんたん献立365
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-medium drop-shadow-md">
                  毎日の献立、もう悩まない！
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 説明テキスト */}
        <div className="text-center mb-8 space-y-4">
          <p className="text-lg text-stone-600 leading-relaxed">
            AIがあなたの家族構成や予算に合わせて<br />
            最適な週間献立を自動で提案します
          </p>
          <div className="flex items-center justify-center gap-6 text-stone-500 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍽️</span>
              <span>週間献立</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🛒</span>
              <span>買い物リスト</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📱</span>
              <span>簡単操作</span>
            </div>
          </div>
        </div>

        {/* スタートボタン */}
        <div className="flex justify-center">
          <button
            onClick={onStart}
            className="group gradient-orange text-white px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 button-press flex items-center gap-3 animate-scale-in"
          >
            <Calendar size={24} />
            <span>献立を始める</span>
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* フッター情報 */}
        <div className="mt-12 text-center text-stone-400 text-sm">
          <p>無料で始められます</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;




