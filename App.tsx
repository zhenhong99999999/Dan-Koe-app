
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AntiVision from './pages/AntiVision';
import Solopreneur from './pages/Solopreneur';
import DeepWork from './pages/DeepWork';
import { LayoutDashboard, ShieldAlert, UserCheck, Timer, ChevronRight } from 'lucide-react';

const SidebarLink: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean }> = ({ to, icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active ? 'bg-white/10 text-white border border-white/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
    {active && <ChevronRight className="ml-auto w-4 h-4" />}
  </Link>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex min-h-screen bg-[#0a0a0a] text-white">
        {/* 侧边栏 */}
        <aside className="w-64 border-r border-white/10 p-6 hidden md:flex flex-col gap-8">
          <div>
            <h1 className="text-xl font-bold gradient-text tracking-tighter">KOE 系统</h1>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">三大行动基石</p>
          </div>
          
          <nav className="flex flex-col gap-2">
            <NavContent />
          </nav>

          <div className="mt-auto p-4 card-blur rounded-xl border border-white/5">
            <p className="text-xs text-gray-400 italic">"财富之路源于特定知识与杠杆。"</p>
          </div>
        </aside>

        {/* 主内容区 */}
        <main className="flex-1 overflow-y-auto">
          <header className="h-16 border-b border-white/5 flex items-center px-8 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-md z-10">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
              行动终端 v1.0
            </h2>
          </header>

          <div className="p-8 max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/anti-vision" element={<AntiVision />} />
              <Route path="/solopreneur" element={<Solopreneur />} />
              <Route path="/deep-work" element={<DeepWork />} />
            </Routes>
          </div>
        </main>

        {/* 移动端导航 */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-white/10 px-4 py-2 flex justify-around z-50">
           <MobileNavContent />
        </nav>
      </div>
    </Router>
  );
};

const NavContent = () => {
  const location = useLocation();
  return (
    <>
      <SidebarLink to="/" icon={<LayoutDashboard size={20} />} label="总览" active={location.pathname === '/'} />
      <SidebarLink to="/anti-vision" icon={<ShieldAlert size={20} />} label="反愿景" active={location.pathname === '/anti-vision'} />
      <SidebarLink to="/solopreneur" icon={<UserCheck size={20} />} label="一人公司" active={location.pathname === '/solopreneur'} />
      <SidebarLink to="/deep-work" icon={<Timer size={20} />} label="深度工作" active={location.pathname === '/deep-work'} />
    </>
  );
};

const MobileNavContent = () => {
  const location = useLocation();
  const links = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: '主页' },
    { to: '/anti-vision', icon: <ShieldAlert size={20} />, label: '恐惧' },
    { to: '/solopreneur', icon: <UserCheck size={20} />, label: '公司' },
    { to: '/deep-work', icon: <Timer size={20} />, label: '深度' },
  ];
  return (
    <>
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className={`p-2 flex flex-col items-center gap-1 ${
            location.pathname === link.to ? 'text-white' : 'text-gray-500'
          }`}
        >
          {link.icon}
          <span className="text-[10px]">{link.label}</span>
        </Link>
      ))}
    </>
  );
};

export default App;
