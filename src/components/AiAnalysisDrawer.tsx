import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User, RefreshCw, AlertCircle } from 'lucide-react';
import { MarketAsset } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AiAnalysisDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAsset: MarketAsset | null;
  initialQuery?: string;
}

export const AiAnalysisDrawer: React.FC<AiAnalysisDrawerProps> = ({
  isOpen,
  onClose,
  selectedAsset,
  initialQuery,
}) => {
  const [prompt, setPrompt] = useState(initialQuery || '');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: selectedAsset
        ? `Hello! I am your AI Market Intelligence Analyst. How can I assist you with analyzing **${selectedAsset.symbol} (${selectedAsset.name})** today?`
        : `Hello! I am your AI Market Intelligence Analyst. Ask me anything about global stocks, crypto, indices, commodities, macroeconomic trends, or technical signals!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || prompt;
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setPrompt('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/market-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          symbol: selectedAsset?.symbol || 'GLOBAL_MARKET',
          category: selectedAsset?.category || 'General',
          contextData: selectedAsset
            ? {
                price: selectedAsset.price,
                changePercent: selectedAsset.changePercent,
                peRatio: selectedAsset.peRatio,
                rsi: selectedAsset.rsi,
                technicalSentiment: selectedAsset.technicalSentiment,
              }
            : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate market insight');
      }

      const aiMsg: Message = {
        role: 'assistant',
        content: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      setError(err.message || 'Something went wrong fetching AI market analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-surface/30 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-surface-container-lowest w-full max-w-lg h-full border-l border-outline-variant shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-gray">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-premium-purple flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-on-surface text-sm">Gemini AI Market Analyst</h3>
              <p className="text-[11px] text-text-muted">
                {selectedAsset ? `Analyzing ${selectedAsset.symbol}` : 'Global Financial Intelligence'}
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-variant text-text-muted">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-surface border-b border-outline-variant/40 flex gap-1.5 overflow-x-auto hide-scrollbar text-xs">
          <button
            onClick={() => handleSendMessage(`Provide technical outlook and key support/resistance levels for ${selectedAsset?.symbol || 'S&P 500'}`)}
            className="px-2.5 py-1 rounded-full bg-surface-gray hover:bg-surface-variant text-primary font-medium shrink-0 border border-outline-variant/30"
          >
            Technical Outlook
          </button>
          <button
            onClick={() => handleSendMessage(`What are the key macro risks affecting ${selectedAsset?.symbol || 'US Tech stocks'} right now?`)}
            className="px-2.5 py-1 rounded-full bg-surface-gray hover:bg-surface-variant text-primary font-medium shrink-0 border border-outline-variant/30"
          >
            Macro Risks
          </button>
          <button
            onClick={() => handleSendMessage(`Analyze current Federal Reserve monetary policy impact on equity markets.`)}
            className="px-2.5 py-1 rounded-full bg-surface-gray hover:bg-surface-variant text-primary font-medium shrink-0 border border-outline-variant/30"
          >
            Fed Policy
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-grow p-4 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-tr-xs'
                    : 'bg-surface-gray text-on-surface border border-outline-variant/40 rounded-tl-xs'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <div
                  className={`text-[10px] mt-1.5 text-right ${
                    msg.role === 'user' ? 'text-white/70' : 'text-text-muted'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-full bg-surface-variant text-on-surface flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-text-muted text-xs p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-primary" />
              <span>Analyzing market data & news sentiment with Gemini AI...</span>
            </div>
          )}

          {error && (
            <div className="p-3 bg-error-container/40 text-on-error-container border border-error/30 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-error" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Input Field */}
        <div className="p-4 border-t border-outline-variant bg-surface-container-lowest">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={selectedAsset ? `Ask AI about ${selectedAsset.symbol}...` : "Ask AI about any market..."}
              className="flex-grow bg-surface-gray px-4 py-2.5 rounded-xl text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/50"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-primary to-premium-purple text-white disabled:opacity-50 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
