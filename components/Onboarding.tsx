
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Wallet, CheckCircle, Users, ThumbsDown } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  initialProfile?: UserProfile;
}

const BUDGET_OPTIONS = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, initialProfile }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    familySize: 2,
    userGender: 'female',
    userAgeGroup: '30s',
    childAgeGroup: 'elementary',
    childGender: 'girl',
    allergies: '',
    dislikes: '',
    budgetPerWeek: 5000,
    isSeniorMode: false,
    ...(initialProfile || {})
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else onComplete(profile);
  };

  return (
    <div className={`flex flex-col items-center justify-center text-stone-800 ${!initialProfile ? 'min-h-screen bg-gradient-to-br from-orange-50 via-stone-50 to-orange-50 p-6' : 'w-full py-4'}`}>
      <div className={`bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md animate-scale-in ${!initialProfile ? 'border-2 border-orange-100' : 'shadow-lg border border-stone-100'}`}>
        <div className="text-center mb-6">
          {!initialProfile && (
            <div className="text-5xl mb-4 animate-fade-in">👨‍👩‍👧‍👦</div>
          )}
          <h2 className="text-2xl font-bold mb-2 text-orange-600">
            {initialProfile ? '設定の変更' : (
              <>
                {step === 1 && "家族構成を教えてください"}
                {step === 2 && "食費の目安は？"}
                {step === 3 && "アレルギーや苦手なものは？"}
                {step === 4 && "表示設定"}
              </>
            )}
          </h2>
          {!initialProfile && (
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all ${
                    s <= step ? 'bg-orange-500 w-8' : 'bg-stone-200 w-2'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="min-h-[200px]">
          {(step === 1 || initialProfile) && (
            <div className="space-y-6 mb-8 animate-fade-in">
               {initialProfile && <h3 className="font-bold text-lg border-b-2 border-stone-200 pb-3 mb-5 text-stone-600">基本情報</h3>}
              {/* 利用者（親・シニア）の設定 */}
              <div className="bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100">
                <label className="block text-lg font-bold mb-4 flex items-center gap-2 text-stone-800">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <User className="text-orange-600" size={20} />
                  </div>
                  <span>あなたについて</span>
                </label>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-sm text-stone-600 block mb-2 font-medium">性別</span>
                    <select
                      className="w-full p-3 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
                      value={profile.userGender}
                      onChange={(e) => setProfile({ ...profile, userGender: e.target.value })}
                    >
                      <option value="female">女性</option>
                      <option value="male">男性</option>
                      <option value="other">その他</option>
                    </select>
                  </div>
                  <div>
                    <span className="text-sm text-stone-600 block mb-2 font-medium">年代</span>
                    <select
                      className="w-full p-3 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
                      value={profile.userAgeGroup}
                      onChange={(e) => setProfile({ ...profile, userAgeGroup: e.target.value })}
                    >
                      <option value="20s">20代</option>
                      <option value="30s">30代</option>
                      <option value="40s">40代</option>
                      <option value="50s">50代</option>
                      <option value="60s">60代</option>
                      <option value="70s">70代以上</option>
                    </select>
                  </div>
                </div>
                <div>
                  <span className="text-sm text-stone-600 block mb-2 font-medium">家族の人数</span>
                  <select
                    className="w-full p-3 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
                    value={profile.familySize}
                    onChange={(e) => setProfile({ ...profile, familySize: parseInt(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}人</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 子供の設定 */}
              <div className="bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100">
                <label className="block text-lg font-bold mb-4 flex items-center gap-2 text-stone-800">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Users className="text-orange-600" size={20} />
                  </div>
                  <span>ご家族（お子様）</span>
                </label>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-stone-600 block mb-2 font-medium">年齢層</span>
                    <select
                      className="w-full p-3 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
                      value={profile.childAgeGroup}
                      onChange={(e) => {
                        const newVal = e.target.value;
                        // Default gender adjustment when switching types
                        let newGender = profile.childGender;
                        if (newVal !== 'none' && (newGender === 'none')) {
                           newGender = 'girl';
                        }
                        setProfile({ ...profile, childAgeGroup: newVal, childGender: newGender });
                      }}
                    >
                      <option value="none">いない</option>
                      <option value="infant">幼児 (1-5歳)</option>
                      <option value="elementary">小学生 (6-12歳)</option>
                      <option value="teen">中高生 (13-18歳)</option>
                    </select>
                  </div>

                  {profile.childAgeGroup !== 'none' && (
                    <div className="animate-fade-in">
                      <span className="text-sm text-stone-600 block mb-2 font-medium">性別</span>
                      <select
                        className="w-full p-3 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm transition-all"
                        value={profile.childGender}
                        onChange={(e) => setProfile({ ...profile, childGender: e.target.value })}
                      >
                        <option value="girl">女の子</option>
                        <option value="boy">男の子</option>
                        <option value="other">その他</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {(step === 2 || initialProfile) && (
            <div className="mb-8 animate-fade-in">
              {initialProfile && <h3 className="font-bold text-lg border-b-2 border-stone-200 pb-3 mb-5 text-stone-600">予算</h3>}
              <div className="bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100">
                <label className="block text-lg font-bold mb-5 flex items-center gap-2 text-stone-800">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Wallet className="text-orange-600" size={20} />
                  </div>
                  <span>1週間の予算目安</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {BUDGET_OPTIONS.map((amount) => (
                      <label 
                          key={amount}
                          className={`
                              flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all button-press
                              ${profile.budgetPerWeek === amount 
                                  ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-700 font-bold shadow-md scale-105' 
                                  : 'border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:bg-orange-50/50 shadow-sm'}
                          `}
                      >
                          <input 
                              type="radio" 
                              name="budget" 
                              value={amount}
                              checked={profile.budgetPerWeek === amount}
                              onChange={() => setProfile({ ...profile, budgetPerWeek: amount })}
                              className="hidden"
                          />
                          <span className="font-bold">{amount.toLocaleString()} 円</span>
                      </label>
                  ))}
                </div>
                <p className="text-stone-500 text-center mt-5 text-sm bg-orange-50/50 p-3 rounded-lg">
                  ※あくまで目安として献立を作成します
                </p>
              </div>
            </div>
          )}

          {(step === 3 || initialProfile) && (
            <div className="mb-8 animate-fade-in">
              {initialProfile && <h3 className="font-bold text-lg border-b-2 border-stone-200 pb-3 mb-5 text-stone-600">食事の好み</h3>}
              
              <div className="mb-6 bg-gradient-to-br from-red-50 to-orange-50 p-5 rounded-2xl border-2 border-red-100">
                <label className="block text-lg font-bold mb-3 flex items-center gap-2 text-stone-800">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <CheckCircle className="text-red-600" size={20} />
                  </div>
                  <span>アレルギー食材</span>
                </label>
                <textarea
                  className="w-full p-4 text-base border-2 border-stone-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none bg-white shadow-sm resize-none h-24 transition-all"
                  placeholder="例：そば、エビ、ピーナッツ"
                  value={profile.allergies}
                  onChange={(e) => setProfile({ ...profile, allergies: e.target.value })}
                />
                <p className="text-red-700 mt-3 text-sm font-medium bg-red-50 p-2 rounded-lg">
                  ⚠️ これらは絶対に使用しません。
                </p>
              </div>

              <div className="bg-gradient-to-br from-stone-50 to-white p-5 rounded-2xl border border-stone-100">
                <label className="block text-lg font-bold mb-3 flex items-center gap-2 text-stone-800">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <ThumbsDown className="text-orange-600" size={20} />
                  </div>
                  <span>苦手な食材・好き嫌い</span>
                </label>
                <textarea
                  className="w-full p-4 text-base border-2 border-stone-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none bg-white shadow-sm resize-none h-24 transition-all"
                  placeholder="例：ピーマン、にんじん、辛いもの"
                  value={profile.dislikes}
                  onChange={(e) => setProfile({ ...profile, dislikes: e.target.value })}
                />
                <p className="text-stone-600 mt-3 text-sm font-medium bg-orange-50 p-2 rounded-lg">
                  💡 これらはなるべく避けるように提案します。
                </p>
              </div>
            </div>
          )}
          
          {(step === 4 || initialProfile) && (
            <div className="space-y-6 mb-8 animate-fade-in">
               {initialProfile && <h3 className="font-bold text-lg border-b-2 border-stone-200 pb-3 mb-5 text-stone-600">表示設定</h3>}
               <label className="flex items-center space-x-4 p-5 border-2 rounded-2xl border-stone-200 has-[:checked]:border-orange-500 has-[:checked]:bg-gradient-to-br has-[:checked]:from-orange-50 has-[:checked]:to-orange-100 cursor-pointer transition-all shadow-sm hover:shadow-md">
                <input 
                  type="checkbox" 
                  className="w-7 h-7 accent-orange-500 rounded"
                  checked={profile.isSeniorMode}
                  onChange={(e) => setProfile({...profile, isSeniorMode: e.target.checked})}
                />
                <div className="flex-grow">
                  <div className="text-lg font-bold text-stone-800 mb-1">シニア向けモード</div>
                  <div className="text-sm text-stone-600">文字を大きく、和食中心の優しい献立を優先します。</div>
                </div>
                <div className="text-3xl">👴</div>
               </label>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-between gap-4">
          {step > 1 && !initialProfile ? (
             <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 rounded-full text-stone-600 font-bold bg-stone-100 hover:bg-stone-200 transition-all button-press"
            >
              戻る
            </button>
          ) : <div></div>}
          
          <button
            onClick={handleNext}
            className="gradient-orange text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 button-press w-full md:w-auto ml-auto flex items-center justify-center gap-2"
          >
            <span>{step === 4 || initialProfile ? "設定を保存する" : "次へ"}</span>
            {step < 4 && !initialProfile && <span>→</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;