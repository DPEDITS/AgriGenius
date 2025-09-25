
import React, { useState, useRef, useEffect } from 'react';
import { ChatIcon } from '../constants';
import { ChatMessage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const getBotResponse = (userInput: string, t: any): string => {
  const lowerInput = userInput.toLowerCase();
  
  const keywords = t.chatbot.keywords;

  if (keywords.greetings.some((word: string) => lowerInput.includes(word))) {
    return t.chatbot.responses.greeting;
  }
  if (keywords.pests.some((word: string) => lowerInput.includes(word))) {
    return t.chatbot.responses.pests;
  }
  if (keywords.weather.some((word: string) => lowerInput.includes(word))) {
    return t.chatbot.responses.weather;
  }
  if (keywords.land.some((word: string) => lowerInput.includes(word))) {
    return t.chatbot.responses.land;
  }
  if (keywords.thanks.some((word: string) => lowerInput.includes(word))) {
    return t.chatbot.responses.thanks;
  }
  return t.chatbot.responses.fallback;
};


const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const { t } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Effect to update initial message when language changes
  useEffect(() => {
    setMessages([{ id: 1, text: t.chatbot.initialMessage, sender: 'bot' }]);
  }, [t.chatbot.initialMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInput.trim() === '') return;

    const newUserMessage: ChatMessage = {
      id: Date.now(),
      text: userInput,
      sender: 'user',
    };
    setMessages(prev => [...prev, newUserMessage]);
    
    // Get smart response and simulate bot thinking
    const botText = getBotResponse(userInput, t);
    setUserInput('');

    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: Date.now() + 1,
        text: botText,
        sender: 'bot',
      };
      setMessages(prev => [...prev, botResponse]);
    }, 600);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleToggle}
          className="bg-brand-green hover:bg-brand-green-light text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300"
          aria-label={isOpen ? t.chatbot.closeChat : t.chatbot.openChat}
        >
          {isOpen ? (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            ChatIcon
          )}
        </button>
      </div>
      
      {isOpen && (
        <div 
          className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-6 sm:w-full max-w-sm h-[60vh] bg-gray-800 rounded-xl shadow-2xl flex flex-col origin-bottom sm:origin-bottom-right animate-chat-window-in"
          role="dialog"
          aria-live="polite"
        >
          {/* Header */}
          <header className="bg-gray-900 p-4 rounded-t-xl flex justify-between items-center border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">{t.chatbot.title}</h3>
             <button onClick={handleToggle} className="text-gray-400 hover:text-white" aria-label={t.chatbot.closeChat}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </button>
          </header>
          
          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex flex-col space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                  {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-brand-green flex-shrink-0"></div>}
                  <div className={`max-w-xs px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-brand-yellow text-gray-900 rounded-br-none' : 'bg-gray-700 text-white rounded-bl-none'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Input Form */}
          <footer className="p-4 border-t border-gray-700">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={t.chatbot.placeholder}
                className="flex-1 px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow"
                aria-label={t.chatbot.inputLabel}
              />
              <button type="submit" className="bg-brand-green p-2 rounded-lg text-white hover:bg-brand-green-light" aria-label={t.chatbot.sendLabel}>
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
              </button>
            </form>
          </footer>
        </div>
      )}
    </>
  );
};

export default Chatbot;