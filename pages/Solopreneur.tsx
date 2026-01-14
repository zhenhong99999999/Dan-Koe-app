
import React, { useState } from 'react';
import { brainstormAssets } from '../services/geminiService';
import { Layers, Rocket, Share2, DollarSign, Plus, Loader2 } from 'lucide-react';

interface AssetIdea {
  title: string;
  description: string;
  type: 'creation' | 'connection' | 'conversion';
}

const Solopreneur: React.FC = () => {
  const [skills, setSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<AssetIdea[]>([]);

  const handleBrainstorm = async () => {
    if (!skills.trim()) return;
    setLoading(true);
    try {
      const res = await brainstormAssets(skills);
      setIdeas(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-in slide-in-from-right duration-500">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-extrabold gradient-text">一人公司架构师</h1>
        <p className="text-gray-400 mt-4 text-lg">
          停止用时间换金钱。找到你的利基市场，将你的知识产品化，构建在你睡觉时也能运行的资产。
        </p>
      </header>

      <section className="p-8 rounded-3xl bg-white/5 border border-white/10">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">你的狂热级技能是什么？</label>
            <input 
              type="text" 
              className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-sm text-gray-300 focus:outline-none focus:border-purple-500/50 transition-all"
              placeholder="例如：编程、个人理财、实时数据分析、机构运营..."
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>
          <button 
            onClick={handleBrainstorm}
            disabled={loading || !skills}
            className="md:w-48 bg-purple-600 text-white font-bold rounded-xl px-8 py-4 hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 self-end"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Rocket size={20} />}
            头脑风暴
          </button>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { type: 'creation', label: '创造支柱', icon: <Layers className="text-blue-400" />, desc: '你提供的产品或解决方案。' },
          { type: 'connection', label: '连接支柱', icon: <Share2 className="text-green-400" />, desc: '你触达受众的方式。' },
          { type: 'conversion', label: '转化支柱', icon: <DollarSign className="text-yellow-400" />, desc: '你获取价值的方式。' }
        ].map((pillar) => (
          <div key={pillar.type} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-lg">{pillar.icon}</div>
              <h3 className="font-bold text-lg">{pillar.label}</h3>
            </div>
            <p className="text-xs text-gray-500">{pillar.desc}</p>
            
            <div className="space-y-4">
              {ideas.filter(i => i.type === pillar.type).map((idea, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#111] border border-white/5 hover:border-purple-500/30 transition-all group">
                  <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors mb-2">{idea.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{idea.description}</p>
                </div>
              ))}
              
              {!loading && ideas.filter(i => i.type === pillar.type).length === 0 && (
                <div className="p-6 rounded-2xl border border-dashed border-white/10 flex items-center justify-center text-gray-600 text-xs text-center italic">
                   在上方输入技能以生成资产构思
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-12 rounded-3xl border border-white/10">
        <div className="max-w-xl">
          <h3 className="text-2xl font-bold mb-4">准备好构建你的第一个资产了吗？</h3>
          <p className="text-gray-400 text-sm mb-6">
            不要追求完美。发布一个最小可行产品 (MVP)。
            一个 5 页的 PDF、一个 Notion 模板或一个简单的视频课程就足够开始了。
          </p>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-all">
            <Plus size={18} /> 定义项目范围
          </button>
        </div>
      </section>
    </div>
  );
};

export default Solopreneur;
