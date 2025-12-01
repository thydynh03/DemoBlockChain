import React, { useState } from 'react';
import { ViewState } from './types';
import { BeforeDemo } from './components/BeforeDemo';
import { AfterDemo } from './components/AfterDemo';
import { Intro } from './components/Intro';
import { ChatBot } from './components/ChatBot';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Database, ShieldCheck, ArrowRightLeft, Sparkles, Languages } from 'lucide-react';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.INTRO);
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 p-6 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView(ViewState.INTRO)}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <ArrowRightLeft className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">{t('header.title')}</h1>
              <p className="text-slate-400 text-sm">{t('header.subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all flex items-center gap-1 ${language === 'en' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                <Languages className="w-3 h-3" />
                EN
              </button>
              <button
                onClick={() => setLanguage('vi')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all flex items-center gap-1 ${language === 'vi' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                <Languages className="w-3 h-3" />
                VI
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setCurrentView(ViewState.INTRO)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${currentView === ViewState.INTRO
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                <Sparkles className="w-4 h-4" />
                {t('nav.intro')}
              </button>
              <button
                onClick={() => setCurrentView(ViewState.BEFORE)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${currentView === ViewState.BEFORE
                  ? 'bg-amber-900/50 text-amber-200 border border-amber-800/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                <Database className="w-4 h-4" />
                {t('nav.before')}
              </button>
              <button
                onClick={() => setCurrentView(ViewState.AFTER)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${currentView === ViewState.AFTER
                  ? 'bg-emerald-900/50 text-emerald-200 border border-emerald-800/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                <ShieldCheck className="w-4 h-4" />
                {t('nav.after')}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <div className="transition-opacity duration-300 ease-in-out">
          {currentView === ViewState.INTRO && (
            <Intro onStart={() => setCurrentView(ViewState.BEFORE)} />
          )}
          {currentView === ViewState.BEFORE && <BeforeDemo />}
          {currentView === ViewState.AFTER && <AfterDemo />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 p-6 mt-auto bg-slate-950">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>{t('footer.text')}</p>
        </div>
      </footer>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
