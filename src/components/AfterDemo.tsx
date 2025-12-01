import React, { useState, useEffect } from 'react';
import { ShieldCheck, Link, Loader2, Lock, RefreshCw, Hash } from 'lucide-react';
import type { ChainItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const AfterDemo: React.FC = () => {
    const { t } = useLanguage();

    // Shared State
    const [account, setAccount] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState("");
    const [txPending, setTxPending] = useState(false);

    // Simulation State
    const [simulatedChain, setSimulatedChain] = useState<ChainItem[]>([]);

    // --- Simulation Logic ---

    const loadSimulatedChain = () => {
        const stored = localStorage.getItem('sim_blockchain_db');
        if (stored) {
            setSimulatedChain(JSON.parse(stored));
        }
    };

    useEffect(() => {
        loadSimulatedChain();
    }, []);

    const submitToSimulatedChain = async () => {
        if (!inputValue.trim()) return;
        setTxPending(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newBlock: ChainItem = {
            id: Date.now(),
            content: inputValue,
            sender: account || "0xAnon",
            hash: "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
            blockNumber: Math.floor(Math.random() * 1000000) + 15000000,
            timestamp: Date.now()
        };

        const updatedChain = [newBlock, ...simulatedChain];
        setSimulatedChain(updatedChain);
        localStorage.setItem('sim_blockchain_db', JSON.stringify(updatedChain));
        setInputValue("");
        setTxPending(false);
    };

    // --- Handlers ---

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        submitToSimulatedChain();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submitToSimulatedChain();
        }
    };

    const clearSimulation = () => {
        localStorage.removeItem('sim_blockchain_db');
        setSimulatedChain([]);
    };

    const connectWallet = () => {
        setAccount("0x71C7...9A23 (Simulated)");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Main Concept Banner */}
            <div className="bg-emerald-500/10 border border-emerald-500/50 p-6 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-full shrink-0">
                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-emerald-200">{t('after.banner.title')}</h2>
                    <p className="text-emerald-100/80 mt-1">
                        {t('after.banner.desc')}
                    </p>
                </div>
            </div>

            {!account ? (
                <div className="flex flex-col items-center justify-center h-64 bg-slate-800 rounded-xl border border-slate-700 shadow-xl">
                    <button
                        onClick={connectWallet}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center gap-3 shadow-lg hover:shadow-emerald-500/20 transform hover:-translate-y-1"
                    >
                        <Lock className="w-6 h-6" />
                        {t('after.connect.button')}
                    </button>
                    <p className="mt-4 text-slate-400 text-sm max-w-md text-center">
                        {t('after.connect.desc')}
                    </p>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Submit Form */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
                            <h3 className="font-semibold mb-4 text-slate-200">
                                {t('after.form.title')}
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <textarea
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder={t('after.form.placeholder')}
                                    className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none h-32"
                                    disabled={txPending}
                                />
                                <button
                                    type="submit"
                                    disabled={txPending || !inputValue.trim()}
                                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center gap-2"
                                >
                                    {txPending ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            {t('after.form.mining')}
                                        </>
                                    ) : (
                                        <>
                                            <Lock className="w-4 h-4" />
                                            {t('after.form.submit')}
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Info Card */}
                        <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded-xl">
                            <h4 className="font-semibold text-emerald-300 mb-2 text-sm">{t('after.info.title')}</h4>
                            <p className="text-xs text-slate-400">
                                {t('after.info.desc')}
                            </p>
                        </div>
                    </div>

                    {/* Chain Visualization */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-emerald-400 pl-1 flex items-center gap-2">
                                <Link className="w-4 h-4" /> {t('after.list.title')}
                            </h3>
                            <div className="flex gap-2">
                                <button onClick={loadSimulatedChain} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
                                    <RefreshCw className="w-4 h-4" />
                                </button>
                                {simulatedChain.length > 0 && (
                                    <button onClick={clearSimulation} className="text-xs text-red-400 hover:text-red-300 px-2">{t('after.list.reset')}</button>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4">
                            {simulatedChain.length === 0 && (
                                <div className="text-center py-10 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
                                    <p className="text-slate-500">{t('after.list.empty')}</p>
                                </div>
                            )}

                            {simulatedChain.map((block) => (
                                <div key={block.id} className="bg-slate-900/80 rounded-xl p-4 border border-emerald-900/30 relative overflow-hidden group hover:border-emerald-500/50 transition-all">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50"></div>
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded font-mono">Block #{block.blockNumber}</span>
                                            <span className="text-slate-500 text-xs">{new Date(block.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-xs text-slate-500 font-mono" title={block.hash}>
                                            <Hash className="w-3 h-3" />
                                            {block.hash.substring(0, 10)}...{block.hash.substring(block.hash.length - 4)}
                                        </div>
                                    </div>
                                    <p className="text-slate-200 text-lg font-medium pl-2">{block.content}</p>
                                    <div className="mt-3 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-500">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white font-bold text-[10px]">
                                            {block.sender.substring(2, 4).toUpperCase()}
                                        </div>
                                        <span className="font-mono">{t('after.block.sender')} {block.sender.substring(0, 6)}...{block.sender.substring(block.sender.length - 4)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
