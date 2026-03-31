import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Heart, Mic, MicOff } from 'lucide-react';
import { getGeminiResponse } from '../lib/gemini';
import { getLocalFallbackResponse } from '../lib/emergencyFallback';
import ReactMarkdown from 'react-markdown';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  isHtml?: boolean;
  icon?: 'alert' | 'heart' | 'info';
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! I am your ResQAI AI Medical Assistant. I can help you with:\n\n• Emergency response (SOS, 108 guidance)\n• First aid instructions (CPR, bleeding, burns, etc.)\n• Medical condition information\n• Hospital search and bed availability\n• Medication guidance\n\nWhat would you like help with today?',
      sender: 'bot',
      icon: 'info'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech API for voice dictation
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error("Microphone start failed", e);
      }
    }
  };

  const quickReplies = [
    "🆘 Emergency Help",
    "💓 CPR Instructions",
    "🩹 First Aid",
    "🏥 Find Hospital",
    "💊 Medical Info",
    "🚑 Ambulance"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Filter out the initial welcome message from the history to save tokens
    const messageHistory: any = messages
      .filter(m => m.id !== '1')
      .map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

    let responseText = await getGeminiResponse(text, messageHistory);

    // If the Google Server throws a 503 or fails entirely, seamlessly inject the local intelligence module
    if (responseText.includes('❌ **Connection Error**') || responseText.includes('503')) {
      responseText = getLocalFallbackResponse(text);
    }

    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: 'bot',
      icon: 'info'
    }]);

    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl transition-all duration-300 z-50 flex items-center justify-center
          ${isOpen ? 'bg-gray-900 hover:bg-gray-800 text-white' : 'bg-red-600 hover:bg-red-700 text-white animate-bounce'}`}
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-6 w-[360px] sm:w-[420px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden transform transition-all"
          style={{ height: '600px', maxHeight: 'calc(100vh - 140px)' }}>

          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-red-800 p-4 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">ResQAI AI Assistant</h3>
                <p className="text-xs text-red-100 flex items-center mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>
                  24/7 Medical Support
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition p-1 rounded-md hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-[#F8FAFC] flex flex-col space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[88%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>

                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-auto shadow-sm
                    ${msg.sender === 'user' ? 'bg-blue-600 ml-2' : 'bg-red-600 mr-2'}`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                  </div>

                  <div className={`p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm max-h-[400px] overflow-y-auto ${msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                    }`} style={{ wordWrap: 'break-word' }}>
                    {msg.sender === 'bot' ? (
                      <div className="prose prose-sm max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-strong:text-gray-900 prose-li:my-1 prose-ul:my-2 prose-ul:list-disc prose-ol:list-decimal prose-p:my-2 prose-a:text-blue-600">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex flex-row max-w-[88%]">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 mr-2 flex items-center justify-center mt-auto shadow-sm">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="p-4 bg-white border border-gray-200 shadow-sm rounded-2xl rounded-bl-sm flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2.5 h-2.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2.5 h-2.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length < 3 && !isTyping && (
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex flex-wrap gap-2">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(reply)}
                  className="text-xs bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 text-red-700 hover:bg-red-100 font-semibold px-3.5 py-2 rounded-full transition shadow-sm hover:shadow-md"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-3.5 bg-white border-t border-gray-200">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} className="flex items-center space-x-2">
              <button
                type="button"
                className={`p-3 rounded-full transition shadow-sm shrink-0 flex items-center justify-center ${isListening
                    ? 'bg-red-100 text-red-600 animate-pulse border border-red-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-transparent'
                  }`}
                onClick={toggleListening}
                title={isListening ? "Stop listening" : "Start speaking"}
              >
                {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>

              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder={isListening ? "Listening..." : "Ask for first aid help..."}
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm transition placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-3.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl shrink-0"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
