
import React from 'react';
import { ArrowRight, Zap, Target, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';

const CornerstoneCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  to: string;
  color: string;
}> = ({ title, desc, icon, to, color }) => (
  <Link to={to} className="group relative block p-8 rounded-2xl card-blur border border-white/10 hover:border-white/20 transition-all duration-300">
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 group-hover:text-white text-gray-100">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed mb-6">{desc}</p>
    <div className="flex items-center text-xs font-bold uppercase tracking-wider text-gray-500 group-hover:text-white transition-colors">
      启动模块 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </div>
  </Link>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section>
        <h1 className="text-5xl font-extrabold gradient-text tracking-tighter mb-4">进化框架</h1>
        <p className="text-gray-400 max-w-2xl text-lg">
          掌控你的专注力，定义你的敌人，建立属于你一个人的帝国。这是现代创造者的操作系统。
        </p>
      </section>

      {/* 飞轮可视化 */}
      <section className="relative p-12 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />
        
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
           <CornerstoneCard 
              title="反愿景" 
              desc="利用损失厌恶的力量。定义让你厌恶的未来，为当下的行动提供燃料。"
              icon={<Target className="text-white" />}
              to="/anti-vision"
              color="bg-red-500/20"
           />
           <CornerstoneCard 
              title="一人公司" 
              desc="构建高杠杆的数字资产。停止用时间换金钱。开始积累股权资产。"
              icon={<Zap className="text-white" />}
              to="/solopreneur"
              color="bg-purple-500/20"
           />
           <CornerstoneCard 
              title="四小时工作制" 
              desc="保护你的心流。4 小时深度工作 > 40 小时低效忙碌。"
              icon={<Layout className="text-white" />}
              to="/deep-work"
              color="bg-blue-500/20"
           />
        </div>

        {/* 连接可视化 */}
        <div className="hidden lg:block mt-12 pt-12 border-t border-white/5">
           <div className="flex justify-between items-center text-sm text-gray-500 uppercase tracking-widest font-mono">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-500" />
                 <span>战略燃料</span>
              </div>
              <div className="h-px bg-white/10 flex-1 mx-8" />
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-purple-500" />
                 <span>资产创造</span>
              </div>
              <div className="h-px bg-white/10 flex-1 mx-8" />
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500" />
                 <span>专注系统</span>
              </div>
           </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl card-blur border border-white/10">
          <h4 className="text-lg font-bold mb-4">核心哲学</h4>
          <ul className="space-y-4">
            {[
              "不要只盯着你想要的；要盯着你绝对不想要的。",
              "最有价值的技能是独自坐在房间里思考的能力。",
              "商业是你个人成长的容器。",
              "如果你不掌控自己的日程，别人就会代劳。"
            ].map((tip, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-400">
                <span className="text-gray-600 font-mono">0{i+1}</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-white text-black">
          <h4 className="text-lg font-bold mb-4">当前焦点</h4>
          <p className="text-sm opacity-70 mb-6">你今天还没有启动心流模块。深度工作是构建一人公司资产的唯一路径。</p>
          <Link to="/deep-work" className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg text-sm font-bold hover:opacity-90 transition-opacity">
            开始心流模块
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
