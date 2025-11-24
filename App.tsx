import React, { useState, useRef, useEffect } from 'react';
import { Message, Role } from './types';
import { sendMessageToGemini } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import { MoustacheIcon, SendIcon, LoadingSpinner } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: Role.MODEL,
      text: "Hello! I'm your Movember Health Guide. Whether you have questions about prostate cancer, testicular cancer, or just need to talk about mental health, I'm here to listen and help. \n\n*Remember, I'm an AI, not a doctor. Always seek professional advice.*",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: input,
    };

    // Optimistically add user message
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Placeholder for AI response
    const responseId = (Date.now() + 1).toString();
    const initialAiMessage: Message = {
      id: responseId,
      role: Role.MODEL,
      text: 'Thinking...',
    };
    setMessages((prev) => [...prev, initialAiMessage]);

    try {
      await sendMessageToGemini(userMessage.text, (streamedText) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === responseId ? { ...msg, text: streamedText } : msg
          )
        );
      });
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === responseId
            ? { ...msg, text: 'Sorry, I encountered an error. Please try again.', isError: true }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-movember-black text-white overflow-hidden">
      
      {/* Header */}
      <header className="flex-none bg-movember-white text-movember-black p-4 shadow-lg z-10">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="text-movember-yellow">
            <MoustacheIcon />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Movember Health Guide</h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-movember-black/70">Men's Health Chatbot</p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-6 bg-neutral-900">
        <div className="max-w-3xl mx-auto flex flex-col justify-end min-h-full">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="flex-none p-4 bg-movember-black border-t border-white/10">
        <div className="max-w-3xl mx-auto">
          <form 
            onSubmit={handleSend} 
            className="relative flex items-end gap-2 bg-movember-white rounded-2xl p-2 pr-2"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about men's health..."
              rows={1}
              className="w-full bg-transparent text-movember-black placeholder-gray-500 text-base p-3 focus:outline-none resize-none max-h-32 overflow-y-auto"
              style={{ minHeight: '44px' }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 
                ${isLoading || !input.trim() 
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-movember-yellow text-movember-black hover:bg-yellow-400 active:scale-95 shadow-sm'
                }`}
            >
              {isLoading ? <LoadingSpinner /> : <SendIcon />}
            </button>
          </form>

          {/* Support Cause Section */}
          <div className="mt-4 bg-white/5 border border-movember-yellow/30 rounded-xl p-4 text-center shadow-lg">
            <h3 className="text-movember-yellow font-bold text-sm mb-2 flex items-center justify-center gap-2">
              Support a Great Cause!
            </h3>
            <p className="text-xs text-gray-300 mb-3 leading-relaxed max-w-lg mx-auto">
              This app was built for fun and to support Movember, an amazing charity tackling men's health on a global scale. Please consider donating to help make a difference.
            </p>
            <a 
              href="https://movember.com/m/rpraveen?mc=6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-movember-yellow text-movember-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 transition-colors shadow-sm"
            >
              <span>Donate to Movember</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>
          
          {/* Disclaimer Footer */}
          <div className="mt-4 text-center space-y-2 border-t border-white/5 pt-2">
            <p className="text-[10px] md:text-xs text-gray-500 max-w-xl mx-auto leading-tight">
              <span className="font-bold text-movember-yellow">DISCLAIMER:</span> This chatbot is for educational purposes only and uses artificial intelligence. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for any medical concerns.
            </p>
            <p className="text-[10px] text-gray-600">
              Built by <a href="https://praveen.aiapphub.dev/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-movember-yellow transition-colors underline">Praveen</a> using Google AI Studio. Powered by Gemini 3.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;