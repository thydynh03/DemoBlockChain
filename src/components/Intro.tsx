import React from 'react';
import { Database, ShieldCheck, Eraser, Lock, Server, Globe, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface IntroProps {
    onStart: () => void;
}

export const Intro: React.FC<IntroProps> = ({ onStart }) => {
    const { t } = useLanguage();

    return (
        <div className="space-y-8 animate-fade-in">

            {/* Hero Section */}
            <div className="text-center space-y-4 py-8">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    {t('intro.title')}
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    {t('intro.subtitle')}
                </p>
            </div>

            {/* Comparison Grid */}
            <div className="grid md:grid-cols-2 gap-8">

                {/* Web2 Card */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-amber-500/30 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Database className="w-24 h-24 text-amber-500" />
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-amber-900/30 rounded-lg text-amber-400">
                            <Server className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-100">{t('intro.before.title')}</h2>
                    </div>

                    <ul className="space-y-4 text-slate-300">
                        <li className="flex items-start gap-3">
                            <Eraser className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <span>
                                <strong className="text-amber-200">{t('intro.before.mutable')}</strong> {t('intro.before.mutable.desc')}
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Server className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <span>
                                <strong className="text-amber-200">{t('intro.before.centralized')}</strong> {t('intro.before.centralized.desc')}
                            </span>
                        </li>
                    </ul>
                </div>

                {/* Web3 Card */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-emerald-500/30 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <ShieldCheck className="w-24 h-24 text-emerald-500" />
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-emerald-900/30 rounded-lg text-emerald-400">
                            <Globe className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-100">{t('intro.after.title')}</h2>
                    </div>

                    <ul className="space-y-4 text-slate-300">
                        <li className="flex items-start gap-3">
                            <Lock className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>
                                <strong className="text-emerald-200">{t('intro.after.immutable')}</strong> {t('intro.after.immutable.desc')}
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>
                                <strong className="text-emerald-200">{t('intro.after.decentralized')}</strong> {t('intro.after.decentralized.desc')}
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Call to Action */}
            <div className="flex justify-center pt-8">
                <button
                    onClick={onStart}
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700"
                >
                    {t('intro.start')}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="text-center text-slate-500 text-sm mt-4">
                {t('intro.note')}
            </div>
        </div>
    );
};
