import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

const GEMINI_API_KEY = 'AIzaSyD5ny9MiPurJy5aF7Eqabd-iUre2mF3GIs';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const ChatBot: React.FC = () => {
    const { t, language } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        // Add welcome message when chat opens
        if (isOpen && messages.length === 0) {
            setMessages([{
                role: 'assistant',
                content: t('chat.welcome'),
                timestamp: Date.now()
            }]);
        }
    }, [isOpen, t]);

    const systemPrompt = language === 'vi'
        ? `Bạn là một trợ lý AI chuyên về blockchain và Web3. Bạn đang giúp người dùng hiểu về một ứng dụng demo blockchain.

Ứng dụng demo này có 2 phần:
1. "Before (Web2)" - Hiển thị cơ sở dữ liệu tập trung truyền thống nơi dữ liệu có thể bị sửa đổi và xóa
2. "After (Web3)" - Hiển thị blockchain nơi dữ liệu bất biến (immutable) và không thể thay đổi

Hãy trả lời bằng tiếng Việt, ngắn gọn (2-3 câu), dễ hiểu, và tập trung vào việc giải thích blockchain, Web3, hoặc cách sử dụng demo này.`
        : `You are an AI assistant specialized in blockchain and Web3. You're helping users understand a blockchain demo application.

This demo app has 2 parts:
1. "Before (Web2)" - Shows traditional centralized database where data can be edited and deleted
2. "After (Web3)" - Shows blockchain where data is immutable and cannot be changed

Answer in English, keep it concise (2-3 sentences), easy to understand, and focus on explaining blockchain, Web3, or how to use this demo.`;

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            role: 'user',
            content: input,
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch(GEMINI_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `${systemPrompt}\n\nUser: ${input}`
                        }]
                    }]
                })
            });

            const data = await response.json();

            if (!response.ok) {
                console.error('Gemini API HTTP error:', response.status, data);
                throw new Error(data.error?.message || `HTTP error ${response.status}`);
            }

            if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                const assistantMessage: Message = {
                    role: 'assistant',
                    content: data.candidates[0].content.parts[0].text,
                    timestamp: Date.now()
                };
                setMessages(prev => [...prev, assistantMessage]);
            } else {
                throw new Error('Invalid response');
            }
        } catch (error) {
            console.error('Gemini API Error:', error);
            const errorMessage: Message = {
                role: 'assistant',
                content: t('chat.error'),
                timestamp: Date.now()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-50"
                    aria-label="Open chat"
                >
                    <MessageCircle className="w-6 h-6" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col z-50 animate-fade-in">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-t-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-full">
                                <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{t('chat.title')}</h3>
                                <p className="text-xs text-white/80">{t('chat.subtitle')}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.role === 'user'
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-slate-800 text-slate-200 border border-slate-700'
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                    <p className="text-xs opacity-50 mt-1">
                                        {new Date(msg.timestamp).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-2 flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                                    <span className="text-sm text-slate-400">{t('chat.thinking')}</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-slate-700">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder={t('chat.placeholder')}
                                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                disabled={isLoading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!input.trim() || isLoading}
                                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
