import React, { useState } from 'react';
import { brainstormAssets, generateFinalAssessment } from '../services/geminiService';
import { Layers, Rocket, Loader2, ChevronDown, ChevronUp, BookOpen, CheckCircle, GraduationCap, Lock, HelpCircle, Trophy, RefreshCw, Youtube, ExternalLink } from 'lucide-react';
import { KnowledgeCard as IKnowledgeCard, QuizQuestion, AssessmentResult } from '../types';

const solopreneurCards: IKnowledgeCard[] = [
  { id: 1, title: '身份重载', summary: '从“卖时间”到“建资产”的心智转变。', details: ['自由职业者卖时间，CEO 建设脱离时间运行的资产。', '关键提问：你今天做的是一个项目还是一个产品？'], quiz: { question: "一人公司 CEO 与传统自由职业者的核心区别是什么？", options: ["时薪高低", "客户数量", "是否在建设脱离时间运行的资产", "办公地点"], correctIndex: 2, explanation: "CEO 关注杠杆和资产，而非线性时间投入。" }, videoUrl: 'https://www.youtube.com/watch?v=R6u_Sj2B1H0' },
  { id: 2, title: '数字房产', summary: '定义你的最小可行性资产。', details: ['线性技能通过干活变现，数字资产通过无限分发变现。', '原则：一次生产，无限分发。'], quiz: { question: "以下哪项最符合“数字资产”？", options: ["按小时计费合同", "可重复下载的 Notion 模板", "服务器维护", "朋友圈广告"], correctIndex: 1, explanation: "模板是一次生产无限分发的典型。" }, videoUrl: 'https://www.youtube.com/watch?v=S2y6V6_W5Zk' },
  { id: 3, title: '极简商业', summary: '复杂是行动的杀手。', details: ['简化模型是规模化的基础。', '核心：价值主张、受众、分发渠道。'], quiz: { question: "为什么要简化商业模式？", options: ["省纸", "复杂会导致行动瘫痪", "更便宜", "方便 AI"], correctIndex: 1, explanation: "清晰度带来执行力。" }, videoUrl: 'https://www.youtube.com/watch?v=R6u_Sj2B1H0' },
  { id: 4, title: '知识萃取', summary: '将经验产品化。', details: ['解决具体问题的经验标准化为 SOP。', '路径：咨询 -> 模板 -> 课程。'], quiz: { question: "产品化的第一步？", options: ["找投资", "注册公司", "标准化经验", "买设备"], correctIndex: 2, explanation: "标准化是产品化的基石。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 5, title: '磁石营销', summary: '分享世界观以吸引同频者。', details: ['你的独特性就是你的利基市场。', '营销不是推销，而是磁吸。'], quiz: { question: "Dan Koe 的营销逻辑中，利基市场是？", options: ["热门行业", "蓝海领域", "你的兴趣、技能与经历交集", "高消费群体"], correctIndex: 2, explanation: "你就是你自己的利基市场。" }, videoUrl: 'https://www.youtube.com/watch?v=_0fP5fU1Hrk' },
  { id: 6, title: '信任漏斗', summary: '建立心理旅程。', details: ['用高价值免费内容建立首份信任。', 'Lead Magnet 解决迫切的小问题。'], quiz: { question: "引导磁铁的作用？", options: ["直接赚钱", "建立信任并收集反馈", "展示财力", "打击对手"], correctIndex: 1, explanation: "它是入场券。" }, videoUrl: 'https://www.youtube.com/watch?v=_0fP5fU1Hrk' },
  { id: 7, title: '自动化', summary: '效率的终极杠杆。', details: ['剔除 -> 简化 -> 自动化。', '释放大脑去做创造性工作。'], quiz: { question: "自动化之前的必要步骤？", options: ["买软件", "学编程", "简化流程", "请助理"], correctIndex: 2, explanation: "不要自动化混乱。" }, videoUrl: 'https://www.youtube.com/watch?v=S2y6V6_W5Zk' },
  { id: 8, title: '核心指标', summary: '追踪生命体征。', details: ['区分虚荣指标与核心指标（如转化率）。', '数据是反馈。'], quiz: { question: "最健康的指标？", options: ["点赞数", "资产独立收入占比", "回复数", "工时"], correctIndex: 1, explanation: "资产能力是核心。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 9, title: '迭代闭环', summary: '完美主义是拖延的合法化。', details: ['MVP -> 反馈 -> 优化。', '市场是你唯一的老师。'], quiz: { question: "对待完美主义的态度？", options: ["保障", "拖延掩护", "必须追求", "专家特权"], correctIndex: 1, explanation: "尽早发布，快速迭代。" }, videoUrl: 'https://www.youtube.com/watch?v=_0fP5fU1Hrk' },
  { id: 10, title: '终极愿景', summary: '创造选择权。', details: ['一人公司服务于你的生活。', '自由是最大的财富。'], quiz: { question: "一人公司的终极目的？", options: ["当首富", "不工作", "获得生活的绝对选择权", "被崇拜"], correctIndex: 2, explanation: "选择权即自由。" }, videoUrl: 'https://www.youtube.com/watch?v=R6u_Sj2B1H0' }
];

const KnowledgeCard: React.FC<{ 
  card: IKnowledgeCard; 
  isCompleted: boolean; 
  isLocked: boolean;
  onComplete: () => void;
}> = ({ card, isCompleted, isLocked, onComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isStudied, setIsStudied] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAnswer = (idx: number) => {
    if (idx === card.quiz.correctIndex) {
      setFeedback(`✅ 正确！即将解锁下一关...`);
      setTimeout(() => { onComplete(); setIsOpen(false); }, 1500);
    } else {
      setFeedback(`❌ 不太准确，回顾一下“${card.title}”的解析。`);
    }
  };

  return (
    <div className={`border rounded-2xl transition-all duration-300 ${
      isLocked ? 'opacity-30 grayscale border-white/5 pointer-events-none' : 
      isOpen ? 'bg-white/5 border-white/20 shadow-lg shadow-purple-500/5' : 'bg-transparent border-white/5 hover:border-white/10'
    }`}>
      <button onClick={() => setIsOpen(!isOpen)} disabled={isLocked} className="w-full text-left p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
            isCompleted ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 
            isStudied ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-white/5 text-gray-600'
          }`}>
            {isCompleted ? <CheckCircle size={14} /> : card.id}
          </div>
          <div>
            <h4 className={`font-bold transition-colors ${isOpen ? 'text-white' : 'text-gray-400'}`}>{card.title}</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">{card.summary}</p>
          </div>
        </div>
        {isCompleted ? <CheckCircle size={16} className="text-green-500" /> : isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && !isLocked && (
        <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2">
          <div className="h-px bg-white/5 mb-6" />
          
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="flex-1 space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-purple-400">学习解析</h5>
              <ul className="space-y-3">
                {card.details.map((d, i) => (
                  <li key={i} className="text-sm text-gray-300 flex gap-3">
                    <div className="w-1 h-1 rounded-full bg-purple-500 mt-2 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {card.videoUrl && (
              <div className="md:w-48 shrink-0">
                <a 
                  href={card.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all text-center"
                >
                  <Youtube className="w-8 h-8 text-red-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black text-red-400 uppercase tracking-tighter flex items-center justify-center gap-1">
                    观看 Dan Koe 视频 <ExternalLink size={10} />
                  </span>
                </a>
              </div>
            )}
          </div>

          {!isCompleted && (
            <div className="space-y-4">
              {!isStudied ? (
                <button onClick={() => setIsStudied(true)} className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 border border-white/10 transition-all">
                  确认已阅读并理解 (打卡)
                </button>
              ) : !showQuiz ? (
                <button onClick={() => setShowQuiz(true)} className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-purple-700 shadow-xl shadow-purple-600/20 transition-all">
                  <HelpCircle size={18} /> 知识点挑战
                </button>
              ) : (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <p className="text-sm font-bold text-white">{card.quiz.question}</p>
                  <div className="grid gap-3">
                    {card.quiz.options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(i)} className="p-4 text-left text-xs rounded-xl border border-white/5 bg-black/40 hover:border-purple-500/50 hover:bg-purple-500/5 text-gray-400 hover:text-white transition-all">
                        <span className="font-mono mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                      </button>
                    ))}
                  </div>
                  {feedback && <p className={`text-xs p-3 rounded-lg ${feedback.includes('✅') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{feedback}</p>}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const Solopreneur: React.FC = () => {
  const [skills, setSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());
  const [showFinal, setShowFinal] = useState(false);
  const [finalQuestions, setFinalQuestions] = useState<any[]>([]);
  const [currentFinalIdx, setCurrentFinalIdx] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);

  const progress = completedIds.size;
  const isModuleComplete = progress === 10;

  const startFinalAssessment = async () => {
    setLoading(true);
    try {
      const qs = await generateFinalAssessment("一人公司");
      setFinalQuestions(qs);
      setShowFinal(true);
      setCurrentFinalIdx(0);
      setFinalScore(0);
      setAssessmentResult(null);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleFinalAnswer = (correct: boolean) => {
    const newScore = correct ? finalScore + 1 : finalScore;
    setFinalScore(newScore);
    
    if (currentFinalIdx + 1 < finalQuestions.length) {
      setCurrentFinalIdx(currentFinalIdx + 1);
    } else {
      const finalPercentage = (newScore / finalQuestions.length) * 100;
      setAssessmentResult({
        score: newScore,
        total: finalQuestions.length,
        grade: finalPercentage >= 90 ? '卓越' : finalPercentage >= 70 ? '良好' : '需复习',
        feedback: finalPercentage >= 90 ? "你已经完美掌握了一人公司的核心商业逻辑！" : "你掌握了大部分概念，建议对错题涉及的领域进行二次学习。"
      });
    }
  };

  return (
    <div className="space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-purple-400 text-[10px] font-black uppercase tracking-widest">
             <BookOpen size={12} /> 模块一：身份与系统
          </div>
          <h1 className="text-4xl font-black gradient-text tracking-tighter">一人公司核心训练</h1>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed max-w-xl">通过 10 个核心关卡重构你的身份系统。每个关卡必须完成“打卡”与“挑战”方可进入下一关。</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-6 min-w-[180px]">
           <div className="relative w-12 h-12">
             <svg className="w-full h-full -rotate-90">
               <circle cx="24" cy="24" r="20" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
               <circle cx="24" cy="24" r="20" fill="transparent" stroke="#A855F7" strokeWidth="4" 
                 strokeDasharray={125.6} 
                 strokeDashoffset={125.6 - (125.6 * progress) / 10}
                 className="transition-all duration-1000" />
             </svg>
             <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black">{progress * 10}%</div>
           </div>
           <div>
             <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">学习进度</div>
             <div className="text-xl font-black text-white">{progress}<span className="text-xs text-gray-600 font-normal">/10</span></div>
           </div>
        </div>
      </header>

      <section className="grid gap-4">
        {solopreneurCards.map((card, idx) => (
          <KnowledgeCard 
            key={card.id} 
            card={card} 
            isCompleted={completedIds.has(card.id)}
            isLocked={idx > 0 && !completedIds.has(solopreneurCards[idx - 1].id)}
            onComplete={() => setCompletedIds(new Set([...completedIds, card.id]))}
          />
        ))}
      </section>

      {isModuleComplete && !showFinal && (
        <section className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-12 rounded-3xl border border-purple-500/20 text-center animate-in zoom-in duration-500">
          <Trophy size={48} className="mx-auto text-yellow-500 mb-6 drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]" />
          <h3 className="text-2xl font-black mb-4">全部关卡打卡完毕！</h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">你已初步掌握一人公司的 10 个核心逻辑。现在，接受 10 道综合测试题，证明你的专业程度并获得毕业分数。</p>
          <button onClick={startFinalAssessment} disabled={loading} className="px-10 py-4 bg-white text-black font-black rounded-xl hover:scale-105 transition-all flex items-center gap-2 mx-auto">
            {loading ? <Loader2 className="animate-spin" /> : <GraduationCap size={20} />} 启动终极评估 (10道题)
          </button>
        </section>
      )}

      {showFinal && finalQuestions.length > 0 && (
        <section className="p-8 rounded-3xl bg-white/5 border border-purple-500/30 animate-in slide-in-from-top duration-500">
          {!assessmentResult ? (
            <>
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-[10px] font-black text-purple-400 uppercase tracking-widest">
                    问题 {currentFinalIdx + 1} / 10
                  </div>
                  <h3 className="text-xl font-bold">结课综合评估</h3>
                </div>
                <div className="h-1 w-32 bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-purple-500 transition-all" style={{ width: `${(currentFinalIdx / 10) * 100}%` }} />
                </div>
              </div>
              
              <p className="text-lg text-white mb-8 leading-relaxed font-medium">{finalQuestions[currentFinalIdx].question}</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                {finalQuestions[currentFinalIdx].options.map((opt: string, i: number) => (
                  <button 
                    key={i} 
                    onClick={() => handleFinalAnswer(i === finalQuestions[currentFinalIdx].correctIndex)}
                    className="p-5 text-left rounded-2xl border border-white/5 bg-black/40 hover:bg-purple-500/10 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all text-sm group"
                  >
                    <span className="inline-block w-6 h-6 rounded-lg bg-white/5 group-hover:bg-purple-500/20 text-center leading-6 text-[10px] font-bold mr-3 transition-colors">{String.fromCharCode(65 + i)}</span>
                    {opt}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="w-32 h-32 rounded-full bg-purple-500/10 border border-purple-500/20 flex flex-col items-center justify-center mx-auto mb-8 shadow-2xl shadow-purple-500/10">
                <div className="text-4xl font-black text-white">{(assessmentResult.score / assessmentResult.total) * 100}</div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">得分 / 100</div>
              </div>
              <h3 className="text-2xl font-black mb-2">训练营毕业：{assessmentResult.grade}</h3>
              <p className="text-gray-400 mb-8 max-w-sm mx-auto">{assessmentResult.feedback}</p>
              <div className="flex gap-4 justify-center">
                <button onClick={() => setShowFinal(false)} className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:scale-105 transition-all">
                  回到总览
                </button>
                <button onClick={startFinalAssessment} className="px-8 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                  <RefreshCw size={18} /> 重新挑战
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Solopreneur;