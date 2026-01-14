
import React, { useState } from 'react';
import { analyzeAntiVision } from '../services/geminiService';
import { AntiVisionData, GeminiResponse } from '../types';
import { Brain, Skull, Sparkles, Loader2, Target } from 'lucide-react';

const AntiVision: React.FC = () => {
  const [formData, setFormData] = useState<AntiVisionData>({
    finance: '',
    health: '',
    mind: '',
    relationships: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeminiResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const analysis = await analyzeAntiVision(formData);
      setResult(analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
      <header>
        <h1 className="text-4xl font-extrabold gradient-text">反愿景实验室</h1>
        <p className="text-gray-400 mt-2">定义你拒绝接受的生活。将恐惧转化为前进的燃料。</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
             {[
               { id: 'finance', label: '财务与职业', placeholder: '毫无前途的工作，零积蓄，依赖单一工资收入...', icon: <Skull className="w-4 h-4"/> },
               { id: 'health', label: '身体与健康', placeholder: '精力低下，慢性疼痛，糟糕的饮食，虚弱的体质...', icon: <Skull className="w-4 h-4"/> },
               { id: 'mind', label: '心智与精神', placeholder: '大脑迷雾，极易分心，停止阅读，充满抱怨...', icon: <Skull className="w-4 h-4"/> },
               { id: 'relationships', label: '关系与社交', placeholder: '利益交换的朋友圈，无法为家人提供保障，社交焦虑...', icon: <Skull className="w-4 h-4"/> },
             ].map((field) => (
               <div key={field.id} className="group">
                 <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-red-500 transition-colors">
                   {field.icon} {field.label}
                 </label>
                 <textarea
                   className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-sm text-gray-300 focus:outline-none focus:border-red-500/50 min-h-[100px] transition-all"
                   placeholder={field.placeholder}
                   value={formData[field.id as keyof AntiVisionData]}
                   onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                   required
                 />
               </div>
             ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 disabled:opacity-50 transition-all"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Brain size={20} />}
            生成战略防御计划
          </button>
        </form>

        <div className="space-y-6">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-white/5 rounded-3xl text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 text-gray-600">
                <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-500">等待输入</h3>
              <p className="text-gray-600 text-sm mt-2">提交你的噩梦愿景，获取 AI 生成的战术响应计划。</p>
            </div>
          )}

          {loading && (
            <div className="space-y-4 animate-pulse">
               <div className="h-48 bg-white/5 rounded-2xl" />
               <div className="h-64 bg-white/5 rounded-2xl" />
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="p-8 rounded-2xl bg-red-500/10 border border-red-500/20">
                <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                  <Brain size={20}/> 心理洞察
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">{result.analysis}</p>
              </div>

              <div className="p-8 rounded-2xl card-blur border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Target size={20} className="text-blue-400" /> 防御行动清单
                </h3>
                <ul className="space-y-4">
                  {result.actions.map((action, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-mono text-gray-500 shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-gray-400 text-sm">{action}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AntiVision;
