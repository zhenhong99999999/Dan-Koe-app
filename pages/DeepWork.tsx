import React, { useState, useEffect } from 'react';
import { generateFinalAssessment } from '../services/geminiService';
import { KnowledgeCard as IKnowledgeCard, AssessmentResult } from '../types';
import { Play, Pause, RotateCcw, Zap, Target, CheckCircle, BookOpen, Layers, ChevronDown, ChevronUp, Lock, HelpCircle, Trophy, RefreshCw, Loader2, Clock, Youtube, ExternalLink } from 'lucide-react';

const deepWorkCards: IKnowledgeCard[] = [
  { id: 1, title: '深度工作悖论', summary: '强度 > 时长。', details: ['产出 = 时间 × 专注度。', '每天 4 小时极致专注 > 40 小时低效忙碌。'], quiz: { question: "产出公式是什么？", options: ["时间+努力", "时间×专注度", "任务数÷时间", "咖啡×意志力"], correctIndex: 1, explanation: "专注度是杠杆。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 2, title: '四小时法则', summary: '认知极限。', details: ['人类峰值认知约 4 小时。', '在极限内榨取最高价值。'], quiz: { question: "为何提倡四小时工作制？", options: ["想偷懒", "法律规定", "大脑巅峰负荷约 4 小时", "社交需要"], correctIndex: 2, explanation: "这是生理规律。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 3, title: '心流触发器', summary: '环境工程学。', details: ['目标清晰、即时反馈、挑战平衡。'], quiz: { question: "心流必要条件？", options: ["极高难度", "无目标", "挑战与技能平衡", "看时间"], correctIndex: 2, explanation: "平衡是关键。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 4, title: '时间块', summary: '分离心流与杂项。', details: ['上午心流，下午管理。'], quiz: { question: "时间块策略核心？", options: ["混合做", "专注于单一类型任务", "5分钟一换", "无表"], correctIndex: 1, explanation: "降低切换成本。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 5, title: '精力管理', summary: '管理能量，而非时间。', details: ['识别生物钟高峰。'], quiz: { question: "为什么说管理能量比管理时间重要？", options: ["时间可买", "无能量时间无效", "能量不需管理", "能量无限"], correctIndex: 1, explanation: "效率取决于精力状态。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 6, title: '数字极简', summary: '消除残留效应。', details: ['每看一次手机需20分钟重新专注。'], quiz: { question: "注意力残留效应指？", options: ["眼疾", "切换任务导致的专注下降", "蓝光残留", "疲劳"], correctIndex: 1, explanation: "大脑有昂贵的启动成本。" }, videoUrl: 'https://www.youtube.com/watch?v=_0fP5fU1Hrk' },
  { id: 7, title: '主动休息', summary: '战略性关机。', details: ['拥抱散步/冥想，拒绝刷手机。'], quiz: { question: "主动休息定义？", options: ["刷视频", "睡觉", "进行不消耗认知资源但能清空大脑的活动（如散步）", "玩游戏"], correctIndex: 2, explanation: "主动休息是为了让负责逻辑的大脑区域离线，释放创造力。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 8, title: '产出指标', summary: '结果导向。', details: ['奖励完成了什么，而非坐了多久。'], quiz: { question: "在一人公司中，你应该如何衡量一天的成功？", options: ["坐在电脑前的时间", "回复的邮件数量", "核心交付物的完成情况", "感觉有多累"], correctIndex: 2, explanation: "结果才是唯一的真实反馈。" }, videoUrl: 'https://www.youtube.com/watch?v=S2y6V6_W5Zk' },
  { id: 9, title: '仪式感', summary: '启动大脑引擎。', details: ['建立固定的开工信号。'], quiz: { question: "工作仪式的目的是什么？", options: ["迷信", "为了好玩", "通过条件反射快速触发进入工作状态的信号", "浪费时间"], correctIndex: 2, explanation: "仪式感能降低进入深度专注的摩擦力。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 10, title: '复利效应', summary: '一致性推进。', details: ['每天 4 小时，坚持 10 年。'], quiz: { question: "长期成功的关键是什么？", options: ["运气", "偶尔的疯狂加班", "每日高强度专注的一致性推进", "天赋"], correctIndex: 2, explanation: "复利需要时间的一致性作为燃料。" }, videoUrl: 'https://www.youtube.com/watch?v=R6u_Sj2B1H0' }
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
      setFeedback(`✅ 正确！`);
      setTimeout(() => { onComplete(); setIsOpen(false); }, 1500);
    } else {
      setFeedback(`❌ 逻辑偏差。`);
    }
  };

  return (
    <div className={`border rounded-2xl transition-all ${
      isLocked ? 'opacity-30 grayscale border-white/5 pointer-events-none' : 
      isOpen ? 'bg-white/5 border-white/20' : 'bg-transparent border-white/5 hover:border-white/10'
    }`}>
      <button onClick={() => setIsOpen(!isOpen)} disabled={isLocked} className="w-full text-left p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black ${
            isCompleted ? 'bg-blue-500 text-white' : isStudied ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-gray-700'
          }`}>
            {isCompleted ? <CheckCircle size={14} /> : card.id}
          </div>
          <h4 className={`font-bold ${isOpen ? 'text-white' : 'text-gray-400'}`}>{card.title}</h4>
        </div>
        {isCompleted ? <CheckCircle size={16} className="text-blue-500" /> : isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && !isLocked && (
        <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2">
          
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="flex-1 space-y-4">
              <h5 className="text-[10px] font-black uppercase text-blue-400">深度解析</h5>
              <ul className="space-y-2">
                {card.details.map((d, i) => <li key={i} className="text-sm text-gray-300 flex gap-2"><span className="text-blue-500">•</span>{d}</li>)}
              </ul>
            </div>
            {card.videoUrl && (
              <div className="md:w-40 shrink-0">
                <a 
                  href={card.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group block p-3 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all text-center"
                >
                  <Youtube className="w-6 h-6 text-red-500 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] font-black text-red-400 uppercase tracking-tighter flex items-center justify-center gap-1">
                    Dan Koe 视频 <ExternalLink size={8} />
                  </span>
                </a>
              </div>
            )}
          </div>

          {!isCompleted && (
            <div className="space-y-3">
              {!isStudied ? (
                <button onClick={() => setIsStudied(true)} className="w-full py-3 bg-white/5 text-white font-bold rounded-xl border border-white/10 transition-colors">确认已阅读并理解 (打卡)</button>
              ) : !showQuiz ? (
                <button onClick={() => setShowQuiz(true)} className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">进入掌握度挑战</button>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm font-bold text-white">{card.quiz.question}</p>
                  <div className="grid gap-2">
                    {card.quiz.options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(i)} className="p-3 text-left text-xs rounded-xl border border-white/5 bg-black/40 hover:border-blue-500/50 hover:bg-blue-500/5 text-gray-400 transition-all">
                        {String.fromCharCode(65 + i)}. {opt}
                      </button>
                    ))}
                  </div>
                  {feedback && <p className="text-[10px] text-blue-500">{feedback}</p>}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const DeepWork: React.FC = () => {
  const [selectedDuration, setSelectedDuration] = useState(90); // default 90 minutes
  const [timeLeft, setTimeLeft] = useState(selectedDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [completedMinutesToday, setCompletedMinutesToday] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());
  const [showFinal, setShowFinal] = useState(false);
  const [finalQuestions, setFinalQuestions] = useState<any[]>([]);
  const [currentFinalIdx, setCurrentFinalIdx] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(false);

  const progress = completedIds.size;
  const isModuleComplete = progress === 10;

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setCompletedMinutesToday(prev => prev + selectedDuration);
      alert(`${selectedDuration} 分钟心流模块已完成！记录已同步。`);
      clearInterval(interval);
    } else { 
      clearInterval(interval); 
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, selectedDuration]);

  // When duration is changed, reset timer
  const handleDurationChange = (minutes: number) => {
    if (isActive) {
      if (!confirm('计时正在进行中，更改时长将重置当前进度。确认继续吗？')) return;
    }
    setIsActive(false);
    setSelectedDuration(minutes);
    setTimeLeft(minutes * 60);
  };

  const startFinalAssessment = async () => {
    setLoading(true);
    try {
      const qs = await generateFinalAssessment("四小时工作制");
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
      setAssessmentResult({
        score: newScore,
        total: 10,
        grade: newScore >= 9 ? '心流大师' : newScore >= 7 ? '专注力行者' : '需调节环境',
        feedback: newScore >= 9 ? "你已具备顶级的一人公司执行力背景逻辑。" : "你可以开始应用深度工作，但需更严格地执行时间块。"
      });
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-12 pb-24">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2 text-blue-400 text-[10px] font-black uppercase tracking-widest">
             <BookOpen size={12} /> 模块三：执行引擎
          </div>
          <h1 className="text-4xl font-black gradient-text tracking-tighter">四小时工作制</h1>
          <p className="text-gray-500 text-sm mt-2">保护你的时间。通过 10 个关关测验掌握心流逻辑。</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-6 min-w-[150px]">
           <div className="text-3xl font-black text-blue-500">{progress * 10}%</div>
           <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">学习进度</div>
        </div>
      </header>

      <section className="grid gap-4">
        {deepWorkCards.map((card, idx) => (
          <KnowledgeCard key={card.id} card={card} isCompleted={completedIds.has(card.id)} isLocked={idx > 0 && !completedIds.has(deepWorkCards[idx - 1].id)} onComplete={() => setCompletedIds(new Set([...completedIds, card.id]))} />
        ))}
      </section>

      {isModuleComplete && !showFinal && (
        <div className="bg-blue-600/10 p-12 rounded-3xl border border-blue-500/20 text-center animate-in zoom-in duration-500">
          <Trophy size={40} className="mx-auto text-blue-500 mb-4" />
          <h3 className="text-xl font-bold mb-4">全部打卡完毕！</h3>
          <button onClick={startFinalAssessment} disabled={loading} className="px-10 py-4 bg-white text-black font-black rounded-xl hover:scale-105 transition-all">
             {loading ? <Loader2 className="animate-spin" /> : "开始综合评估 (10题)"}
          </button>
        </div>
      )}

      {showFinal && finalQuestions.length > 0 && (
        <section className="p-8 rounded-3xl bg-white/5 border border-blue-500/30 animate-in slide-in-from-top duration-500">
          {!assessmentResult ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-blue-400">问题 {currentFinalIdx + 1} / 10</span>
                <div className="h-1 w-24 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all" style={{ width: `${(currentFinalIdx / 10) * 100}%` }} />
                </div>
              </div>
              <p className="text-lg text-white font-medium">{finalQuestions[currentFinalIdx].question}</p>
              <div className="grid gap-3">
                {finalQuestions[currentFinalIdx].options.map((opt: string, i: number) => (
                  <button key={i} onClick={() => handleFinalAnswer(i === finalQuestions[currentFinalIdx].correctIndex)} className="p-4 text-left rounded-xl border border-white/5 bg-black/40 hover:bg-blue-500/10 text-gray-400 hover:text-white transition-all text-sm">
                    <span className="font-mono mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl font-black mb-4">{assessmentResult.score * 10} / 100</div>
              <h3 className="text-xl font-bold mb-2">评估结果：{assessmentResult.grade}</h3>
              <p className="text-gray-400 mb-8">{assessmentResult.feedback}</p>
              <button onClick={() => setShowFinal(false)} className="px-8 py-3 bg-white text-black font-bold rounded-xl">回到系统</button>
            </div>
          )}
        </section>
      )}

      <section className="pt-12 border-t border-white/10 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-12 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center relative">
          <div className="absolute top-8 flex gap-2">
            {[30, 60, 90].map((mins) => (
              <button
                key={mins}
                onClick={() => handleDurationChange(mins)}
                className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                  selectedDuration === mins 
                  ? 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/20' 
                  : 'bg-white/5 text-gray-500 border-white/10 hover:border-white/20'
                }`}
              >
                {mins} MINS
              </button>
            ))}
          </div>
          
          <div className="text-[120px] font-black tracking-tighter tabular-nums leading-none mb-8 mt-12">{formatTime(timeLeft)}</div>
          
          <div className="flex gap-4">
            <button onClick={() => setIsActive(!isActive)} className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-white text-black hover:scale-105 active:scale-95 shadow-xl shadow-white/5'}`}>
              {isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            <button onClick={() => { setIsActive(false); setTimeLeft(selectedDuration * 60); }} className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <RotateCcw size={24} />
            </button>
          </div>
          
          <div className="mt-8 flex items-center gap-2 text-blue-500/50 text-[10px] font-black uppercase tracking-[0.2em]">
            <Zap size={10} className={isActive ? "animate-pulse" : ""} />
            {isActive ? "Deep Work In Progress" : "Ready to Start Session"}
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
              <Target size={14} className="text-blue-400" /> 今日累计专注
            </h3>
            <div className="text-5xl font-black text-white">
              {(completedMinutesToday / 60).toFixed(1)}<span className="text-lg text-gray-600 ml-1">h</span>
            </div>
            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
               <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${Math.min((completedMinutesToday / 240) * 100, 100)}%` }} />
            </div>
            <p className="text-[10px] text-gray-600 mt-2 uppercase font-bold tracking-tighter">目标: 4.0h (大脑认知的巅峰极限)</p>
          </div>

          <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10">
            <div className="flex gap-3 items-start">
              <Clock size={16} className="text-blue-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-bold text-white mb-1">建议节奏</h4>
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  新手建议从 30 分钟开始，逐渐培养深度工作的“神经耐力”。90 分钟是单次任务心流的最佳时长。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeepWork;