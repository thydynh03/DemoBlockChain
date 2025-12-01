import React, { useState } from 'react';
import { Trash2, Edit2, Save, X, Database, AlertTriangle } from 'lucide-react';
import type { FeedbackItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const BeforeDemo: React.FC = () => {
    const { t } = useLanguage();
    const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([
        { id: 1, content: "Great service!", timestamp: new Date().toLocaleTimeString() },
        { id: 2, content: "I love this product.", timestamp: new Date().toLocaleTimeString() }
    ]);
    const [newFeedback, setNewFeedback] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState("");

    const submitFeedback = () => {
        if (!newFeedback.trim()) return;

        const item: FeedbackItem = {
            id: Date.now(),
            content: newFeedback,
            timestamp: new Date().toLocaleTimeString()
        };

        setFeedbacks([item, ...feedbacks]);
        setNewFeedback("");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        submitFeedback();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submitFeedback();
        }
    };

    const deleteFeedback = (id: number) => {
        setFeedbacks(feedbacks.filter(f => f.id !== id));
    };

    const startEdit = (item: FeedbackItem) => {
        setEditingId(item.id);
        setEditValue(item.content);
    };

    const saveEdit = () => {
        setFeedbacks(feedbacks.map(f =>
            f.id === editingId ? { ...f, content: editValue } : f
        ));
        setEditingId(null);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Explanation Banner */}
            <div className="bg-amber-500/10 border border-amber-500/50 p-6 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-amber-500/20 rounded-full shrink-0">
                    <Database className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-amber-200">{t('before.banner.title')}</h2>
                    <p className="text-amber-100/80 mt-1">
                        {t('before.banner.desc')} <span className="font-bold text-white">{t('before.banner.edit')}</span> {t('before.banner.and')} <span className="font-bold text-white">{t('before.banner.delete')}</span> {t('before.banner.desc2')}
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Form */}
                <div className="md:col-span-1">
                    <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
                        <h3 className="font-semibold mb-4 text-slate-200">{t('before.form.title')}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <textarea
                                value={newFeedback}
                                onChange={(e) => setNewFeedback(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t('before.form.placeholder')}
                                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none resize-none h-32"
                            />
                            <button
                                type="submit"
                                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-lg hover:shadow-amber-500/20"
                            >
                                {t('before.form.submit')}
                            </button>
                        </form>
                    </div>
                </div>

                {/* List */}
                <div className="md:col-span-2 space-y-4">
                    <h3 className="font-semibold text-slate-400 pl-1">{t('before.list.title')}</h3>
                    {feedbacks.length === 0 && (
                        <div className="text-center py-10 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
                            <p className="text-slate-500">{t('before.list.empty')}</p>
                        </div>
                    )}

                    {feedbacks.map((item) => (
                        <div key={item.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex items-center justify-between group hover:border-amber-500/50 transition-all">
                            <div className="flex-1">
                                {editingId === item.id ? (
                                    <div className="flex gap-2 mr-4">
                                        <input
                                            type="text"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            className="flex-1 bg-slate-900 border border-amber-500/50 rounded px-2 py-1 text-white outline-none"
                                        />
                                        <button onClick={saveEdit} className="p-1 hover:bg-green-500/20 rounded text-green-400">
                                            <Save className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => setEditingId(null)} className="p-1 hover:bg-red-500/20 rounded text-red-400">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <p className="text-lg text-slate-200">{item.content}</p>
                                        <p className="text-xs text-slate-500 mt-1">ID: {item.id} • {item.timestamp}</p>
                                    </>
                                )}
                            </div>

                            <div className="flex gap-2 pl-4 border-l border-slate-700">
                                {editingId !== item.id && (
                                    <>
                                        <button
                                            onClick={() => startEdit(item)}
                                            title="Edit (Simulating hacking/admin change)"
                                            className="p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-900/30 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteFeedback(item.id)}
                                            title="Delete (Simulating censorship)"
                                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-900/30 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}

                    {feedbacks.length > 0 && (
                        <div className="flex items-center justify-center gap-2 text-amber-500/70 text-sm pt-4">
                            <AlertTriangle className="w-4 h-4" />
                            <span>{t('before.warning')}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
