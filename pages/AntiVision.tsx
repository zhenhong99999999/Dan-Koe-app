import React, { useState } from 'react';
import { analyzeAntiVision, generateFinalAssessment } from '../services/geminiService';
import { AntiVisionData, KnowledgeCard as IKnowledgeCard, AssessmentResult } from '../types';
import { Brain, Skull, Sparkles, Loader2, Target, BookOpen, Layers, CheckCircle, GraduationCap, ChevronDown, ChevronUp, Lock, HelpCircle, Trophy, RefreshCw, Youtube, ExternalLink } from 'lucide-react';

const antiVisionCards: IKnowledgeCard[] = [
  { id: 1, title: '恐惧的力量', summary: '舒适圈是成长的坟墓。', details: ['定义噩梦是为了获得终极逃离动力。', '反愿景提供实时生物反馈。'], quiz: { question: "定义“反愿景”为何有效？", options: ["愿景太难", "人类对损失的厌恶更强", "它不需要努力", "愿景不真实"], correctIndex: 1, explanation: "逃离痛苦是更原始的本能。" }, videoUrl: 'https://www.youtube.com/watch?v=0Uj9mHhU8qI' },
  { id: 2, title: '精确定义', summary: '模糊是杀手。', details: ['具体的恐惧是可以解决的问题，模糊的焦虑是阴影。', '在四大支柱中拆解。'], quiz: { question: "处理焦虑的第一步？", options: ["深呼吸", "将模糊转化为具体定义", "忽视它", "去运动"], correctIndex: 1, explanation: "定义问题即解决一半。" }, videoUrl: 'https://www.youtube.com/watch?v=0Uj9mHhU8qI' },
  { id: 3, title: '财务噩梦', summary: '依赖单一收入是现代奴役。', details: ['想象 40 岁被裁员的场景。', '失去选择权是反愿景的核心。'], quiz: { question: "财务反愿景的核心恐惧？", options: ["钱不够", "没面子", "失去时间控制权", "买不起奢侈品"], correctIndex: 2, explanation: "财富本质是自由。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 4, title: '健康腐蚀', summary: '虚弱是终点。', details: ['没有精力，一人公司只是纸上谈兵。', '想象虚弱的未来。'], quiz: { question: "为何健康是反愿景核心？", options: ["为了好看", "省医药费", "它是所有行动的载体", "为了长寿"], correctIndex: 2, explanation: "精力和大脑是根基。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 5, title: '心智囚徒', summary: '注意力的丧失。', details: ['噩梦：被算法奴役。', '注意力是你唯一的货币。'], quiz: { question: "最严重的“心智噩梦”？", options: ["不够聪明", "学历低", "注意力完全丧失", "心情不好"], correctIndex: 2, explanation: "失去主权即失去人生。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 6, title: '正向逆转', summary: '每一分恐惧后都有目标。', details: ['“不想贫穷” -> “必须建立杠杆资产”。', '推力启动，拉力持续。'], quiz: { question: "如何使用反愿景设定目标？", options: ["一直盯着恐惧", "找到相反面转化为具体目标", "假装不存在", "诉苦"], correctIndex: 1, explanation: "反愿景是精准参照。" }, videoUrl: 'https://www.youtube.com/watch?v=0Uj9mHhU8qI' },
  { id: 7, title: '环境净化', summary: '移除催化剂。', details: ['坏环境：垃圾食品 + 手机。', '增加坏习惯的摩擦力。'], quiz: { question: "戒手机最好的调整？", options: ["发誓", "物理隔离（增加摩擦）", "贴警告", "换手机"], correctIndex: 1, explanation: "物理隔离最高效。" }, videoUrl: 'https://www.youtube.com/watch?v=fS2_u_kG8V0' },
  { id: 8, title: '习惯提取', summary: '杀死慢速毒药。', details: ['识别即时多巴胺诱导的行为。', '停止做 80% 产生负面结果的事。'], quiz: { question: "习惯提取逻辑？", options: ["增加新习惯", "通过减少负面行为释放潜力", "改变睡眠", "多喝咖啡"], correctIndex: 1, explanation: "删除错误，正确就会浮现。" }, videoUrl: 'https://www.youtube.com/watch?v=vVj_9U2M_XU' },
  { id: 9, title: '弹性建设', summary: '底线意识。', details: ['反愿景是最黑暗时刻的底线。', '恐惧是高效觉醒剂。'], quiz: { question: "感到疲惫想放弃时？", options: ["让你焦虑", "提醒退步代价，重新激活本能", "去睡觉", "沮丧"], correctIndex: 1, explanation: "它是背后的火焰。" }, videoUrl: 'https://www.youtube.com/watch?v=R6u_Sj2B1H0' },
  { id: 10, title: '迭代更新', summary: '随进化更新噩梦。', details: ['标准会随能力提高而提高。', '定期审视底线。'], quiz: { question: "为何需更新反愿景？", options: ["过期", "认知能力在进化", "保持新鲜", "AI 建议会变"], correctIndex: 1, explanation: "旧底线已成现在起点。" }, videoUrl: 'https://www.youtube.com/watch?v=0Uj9mHhU8qI' }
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
      setFeedback(`❌ 逻辑错误。`);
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
            isCompleted ? 'bg-red-500 text-white' : isStudied ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-white/5 text-gray-700'
          }`}>
            {isCompleted ? <CheckCircle size={14} /> : card.id}
          </div>
          <h4 className={`font-bold ${isOpen ? 'text-white' : 'text-gray-400'}`}>{card.title}</h4>
        </div>
        {isCompleted ? <CheckCircle size={16} className="text-red-500" /> : isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && !isLocked && (
        <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2">
          
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="flex-1 space-y-4">
              <h5 className="text-[10px] font-black uppercase text-red-400">逻辑拆解</h5>
              <ul className="space-y-2">
                {card.details.map((d, i) => <li key={i} className="text-sm text-gray-300 flex gap-2"><span className="text-red-500">•</span>{d}</li>)}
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
                <button onClick={() => setIsStudied(true)} className="w-full py-3 bg-white/5 text-white font-bold rounded-xl border border-white/10">确认已掌握 (打卡)</button>
              ) : !showQuiz ? (
                <button onClick={() => setShowQuiz(true)} className="w-full py-3 bg-red-600 text-white font-bold rounded-xl">知识点挑战</button>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm font-bold text-white">{card.quiz.question}</p>
                  <div className="grid gap-2">
                    {card.quiz.options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(i)} className="p-3 text-left text-xs rounded-xl border border-white/5 bg-black/40 hover:border-red-500/50 hover:bg-red-500/5 text-gray-400">
                        {String.fromCharCode(65 + i)}. {opt}
                      </button>
                    ))}
                  </div>
                  {feedback && <p className="text-[10px] text-red-500">{feedback}</p>}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AntiVision: React.FC = () => {
  const [formData, setFormData] = useState<AntiVisionData>({ finance: '', health: '', mind: '', relationships: '' });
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
      const qs = await generateFinalAssessment("反愿景设定");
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
        grade: newScore >= 9 ? '顶级防御者' : newScore >= 7 ? '初步觉醒' : '需强化',
        feedback: newScore >= 9 ? "你已建立无可动摇的防御心理壁垒。" : "你已初步觉醒，但需更精确定义你的噩梦。"
      });
    }
  };

  return (
    <div className="space-y-12 pb-24">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2 text-red-400 text-[10px] font-black uppercase tracking-widest">
             <BookOpen size={12} /> 模块二：原动力系统
          </div>
          <h1 className="text-4xl font-black gradient-text">反愿景实验室</h1>
          <p className="text-gray-500 text-sm mt-2">定义你拒绝接受的生活。通过测验解锁防御性战略工具。</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-6 min-w-[150px]">
           <div className="text-3xl font-black text-red-500">{progress * 10}%</div>
           <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">学习进度</div>
        </div>
      </header>

      <section className="grid gap-4">
        {antiVisionCards.map((card, idx) => (
          <KnowledgeCard key={card.id} card={card} isCompleted={completedIds.has(card.id)} isLocked={idx > 0 && !completedIds.has(antiVisionCards[idx - 1].id)} onComplete={() => setCompletedIds(new Set([...completedIds, card.id]))} />
        ))}
      </section>

      {isModuleComplete && !showFinal && (
        <div className="bg-red-600/10 p-12 rounded-3xl border border-red-500/20 text-center">
          <Trophy size={40} className="mx-auto text-red-500 mb-4" />
          <h3 className="text-xl font-bold mb-4">掌握完毕！解锁终极防御测验</h3>
          <button onClick={startFinalAssessment} disabled={loading} className="px-10 py-4 bg-white text-black font-black rounded-xl">
            {loading ? <Loader2 className="animate-spin" /> : "开始综合评估 (10题)"}
          </button>
        </div>
      )}

      {showFinal && finalQuestions.length > 0 && (
        <section className="p-8 rounded-3xl bg-white/5 border border-red-500/30 animate-in slide-in-from-top">
          {!assessmentResult ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-red-400">问题 {currentFinalIdx + 1} / 10</span>
                <div className="h-1 w-24 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500" style={{ width: `${(currentFinalIdx / 10) * 100}%` }} />
                </div>
              </div>
              <p className="text-lg text-white font-medium">{finalQuestions[currentFinalIdx].question}</p>
              <div className="grid gap-3">
                {finalQuestions[currentFinalIdx].options.map((opt: string, i: number) => (
                  <button key={i} onClick={() => handleFinalAnswer(i === finalQuestions[currentFinalIdx].correctIndex)} className="p-4 text-left rounded-xl border border-white/5 bg-black/40 hover:bg-red-500/10 text-gray-400 hover:text-white transition-all text-sm">
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl font-black mb-4">{assessmentResult.score * 10} / 100</div>
              <h3 className="text-xl font-bold mb-2">评估结果：{assessmentResult.grade}</h3>
              <p className="text-gray-400 mb-8">{assessmentResult.feedback}</p>
              <button onClick={() => setShowFinal(false)} className="px-8 py-3 bg-white text-black font-bold rounded-xl">回到实验室</button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default AntiVision;