
import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap, Info, Calendar } from 'lucide-react';

const DeepWork: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 分钟心流模块
  const [isActive, setIsActive] = useState(false);
  const [blocks, setBlocks] = useState([
    { id: '1', type: '心流', status: 'pending', time: '05:00 - 07:00' },
    { id: '2', type: '心流', status: 'pending', time: '08:00 - 10:00' },
    { id: '3', type: '管理', status: 'pending', time: '11:00 - 12:00' },
  ]);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((90 * 60 - timeLeft) / (90 * 60)) * 100;

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-extrabold gradient-text">四小时工作制</h1>
        <p className="text-gray-400 mt-2">保护你的时间。高强度产出优于长时间磨洋工。</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* 计时器卡片 */}
        <div className="lg:col-span-2 p-12 rounded-3xl card-blur border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 h-1 bg-blue-500 transition-all duration-1000" style={{ width: `${progress}%` }} />
          
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mb-4 flex items-center gap-2">
            <Zap size={14} className="animate-pulse" /> 当前心流模块
          </div>
          <div className="text-[120px] font-black tracking-tighter tabular-nums leading-none mb-8">
            {formatTime(timeLeft)}
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isActive ? 'bg-red-500/20 text-red-500 border border-red-500/20' : 'bg-white text-black'
              }`}
            >
              {isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            <button 
              onClick={() => { setIsActive(false); setTimeLeft(90 * 60); }}
              className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-gray-400"
            >
              <RotateCcw size={24} />
            </button>
          </div>

          <div className="mt-12 flex gap-8 text-sm">
             <div className="text-center">
                <div className="text-gray-500 font-bold uppercase text-[10px] mb-1">单次时长</div>
                <div>90m</div>
             </div>
             <div className="w-px h-8 bg-white/10" />
             <div className="text-center">
                <div className="text-gray-500 font-bold uppercase text-[10px] mb-1">每日目标</div>
                <div>4 小时</div>
             </div>
             <div className="w-px h-8 bg-white/10" />
             <div className="text-center">
                <div className="text-gray-500 font-bold uppercase text-[10px] mb-1">休息时长</div>
                <div>20m</div>
             </div>
          </div>
        </div>

        {/* 日程侧边栏 */}
        <div className="space-y-6">
           <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="flex items-center gap-2 font-bold mb-6">
                <Calendar size={18} className="text-blue-400" /> 今日任务块
              </h3>
              <div className="space-y-4">
                {blocks.map(block => (
                  <div key={block.id} className="p-4 rounded-xl bg-black/50 border border-white/5 flex items-center justify-between group">
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{block.time}</div>
                      <div className="font-medium text-gray-200">{block.type}模块</div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-blue-500 transition-colors" />
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 p-3 rounded-xl border border-dashed border-white/20 text-xs font-bold text-gray-500 hover:border-white/40 hover:text-white transition-all">
                + 添加自定义任务块
              </button>
           </div>

           <div className="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex gap-4">
              <Info className="text-yellow-500 shrink-0" size={20} />
              <div>
                 <h4 className="text-sm font-bold text-yellow-500 mb-1">战略性独处？</h4>
                 <p className="text-xs text-gray-400 leading-relaxed">
                   在心流模块结束后，去散个步，不要听播客或音乐。让潜意识去解决那些棘手的问题。
                 </p>
              </div>
           </div>
        </div>
      </div>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl card-blur border border-white/10">
           <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
             <Coffee size={20} className="text-orange-400" /> 进入心流仪式
           </h3>
           <ul className="space-y-4">
             {[
               "环境：清理桌面，备好水，手机放在另一个房间。",
               "工具：关闭所有标签页，只保留当前任务所需的一个。",
               "心智：进行 2 分钟箱式呼吸以找回专注。",
               "摩擦：缩短“思考”与“行动”之间的间隙。"
             ].map((item, i) => (
               <li key={i} className="flex gap-4 items-start text-sm text-gray-400">
                 <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center shrink-0 border border-white/10" />
                 {item}
               </li>
             ))}
           </ul>
        </div>
        <div className="p-8 rounded-2xl card-blur border border-white/10">
           <h3 className="font-bold text-lg mb-6">深度工作统计</h3>
           <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <div className="text-2xl font-black text-white">12.5h</div>
                 <div className="text-[10px] font-bold text-gray-500 uppercase">本周累计</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <div className="text-2xl font-black text-white">84%</div>
                 <div className="text-[10px] font-bold text-gray-500 uppercase">达标率</div>
              </div>
           </div>
           <div className="mt-6 pt-6 border-t border-white/5">
              <p className="text-xs text-gray-500 italic text-center">
                "你需要的不是更多的时间，而是更极致的专注。"
              </p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default DeepWork;
