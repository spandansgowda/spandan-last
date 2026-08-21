import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { BrainCircuit, LayoutDashboard, Moon, Sun, LogIn, LogOut, Laptop, Briefcase, Zap, Code } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

export default function Layout() {
  const { theme, toggleTheme } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error("Failed to log out", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A0A0A] text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-200 dark:selection:bg-blue-900 transition-colors duration-300 flex flex-col">
      <nav className="sticky top-0 z-50 border-b border-slate-200/50 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-xl supports-[backdrop-filter]:bg-white/50 supports-[backdrop-filter]:dark:bg-black/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">
                Spandan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400">AI</span>
              </span>
            </Link>
            
            <div className="flex items-center space-x-6">


              {user && (
                <Link 
                  to="/career-assistant" 
                  className={`text-sm font-semibold flex items-center space-x-2 transition-colors ${
                    location.pathname === '/career-assistant' 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span className="hidden sm:inline-block">Career Assistant</span>
                </Link>
              )}

              {user && (
                <Link 
                  to="/setup"
                  state={{ defaultMode: 'face_to_face' }}
                  className={`text-sm font-semibold flex items-center space-x-2 transition-colors ${
                    location.pathname.includes('/setup') && location.state?.defaultMode === 'face_to_face'
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span className="hidden lg:inline-block">Face to Face Interview</span>
                </Link>
              )}

              {user && (
                <Link 
                  to="/setup"
                  state={{ defaultMode: 'premium' }}
                  className={`text-sm font-semibold flex items-center space-x-2 transition-colors ${
                    location.pathname.includes('/setup') && location.state?.defaultMode === 'premium'
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  <span className="hidden lg:inline-block">Manual Test</span>
                </Link>
              )}

              
              <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-slate-500 hidden sm:inline-block font-medium">
                    {user.email}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="spandan-btn-secondary !px-3.5 !py-1.5 text-xs flex items-center space-x-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline-block">Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login"
                  className="spandan-btn-primary !px-4 !py-1.5 text-sm flex items-center space-x-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              )}

              <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
              
              <button 
                onClick={toggleTheme}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-grow flex flex-col w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex-grow flex flex-col"
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-slate-200/50 dark:border-white/10 py-8 mt-12 bg-white/50 dark:bg-black/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <BrainCircuit className="w-4 h-4 text-indigo-500" />
              <span className="font-medium">Spandan AI Interviewer © 2026</span>
            </div>
            <div className="flex items-center space-x-6">
               <span>Powered by Spandan Technologies</span>
               <a href="https://github.com/spandan-tech/SPANDAN-AI" target="_blank" rel="noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors flex items-center">
                 <Laptop className="w-4 h-4 mr-1" /> View Source
               </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
