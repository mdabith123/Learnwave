import React, { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, MessageSquare, Zap, X, Send, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  const aiFeatures = [
    {
      id: 'smart-tutor',
      title: 'Smart Tutor',
      description: 'Get personalized learning assistance',
      icon: <Bot size={24} />,
      iconBg: '#D4C4B0',
      systemPrompt: 'You are a helpful AI tutor for VTU students. Provide clear, educational explanations. Use simple, clean formatting. Avoid excessive use of markdown symbols like multiple hashes or complex lists if not needed.'
    },
    {
      id: 'content-generator',
      title: 'Content Generator',
      description: 'AI-powered study materials',
      icon: <Sparkles size={24} />,
      iconBg: '#C9B8A3',
      systemPrompt: 'You are an AI that generates study materials, summaries, and notes. Use clean, professional formatting that is easy to read without raw symbols.'
    },
    {
      id: 'qa-assistant',
      title: 'Q&A Assistant',
      description: 'Instant answers to your questions',
      icon: <MessageSquare size={24} />,
      iconBg: '#BFA992',
      systemPrompt: 'You are a Q&A assistant. Provide concise, accurate answers. Keep formatting minimal and clean.'
    },
    {
      id: 'summarizer',
      title: 'Quick Summarizer',
      description: 'Summarize long texts instantly',
      icon: <Zap size={24} />,
      iconBg: '#D4C4B0',
      systemPrompt: 'You are a text summarizer. Create concise summaries of provided content.'
    }
  ];

  const handleFeatureClick = (featureId: string) => {
    setSelectedFeature(featureId);
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `Hello! I'm your ${aiFeatures.find(f => f.id === featureId)?.title}. How can I help you today?`,
        timestamp: new Date()
      }
    ]);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          feature: selectedFeature
        })
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (selectedFeature) {
    const feature = aiFeatures.find(f => f.id === selectedFeature);

    return (
      <div className="">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-[#6B5844]"
              style={{ backgroundColor: feature?.iconBg }}
            >
              {feature?.icon}
            </div>
            <div>
              <h3 className="text-2xl text-[#4A3F33]">{feature?.title}</h3>
              <p className="text-sm text-[#9B8B7E]">{feature?.description}</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedFeature(null);
              setMessages([]);
            }}
            className="border-[#E8DFD3] text-[#6B5844]"
          >
            <X size={16} className="mr-2" />
            Close
          </Button>
        </div>

        <Card className="bg-white border-[#E8DFD3] h-[calc(100vh-200px)] flex flex-col w-full overflow-hidden shadow-sm">
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            <div className="space-y-4 pr-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 break-words overflow-hidden ${message.role === 'user'
                      ? 'bg-[#6B5844] text-white'
                      : 'bg-[#F5F0EA] text-[#4A3F33]'
                      }`}
                    style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose prose-neutral max-w-none">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => <p className="text-[15px] leading-relaxed text-[#4A3F33] mb-3 last:mb-0 font-medium">{children}</p>,
                            h1: ({ children }) => <h1 className="text-xl font-bold text-[#2D241C] mb-3 mt-4">{children}</h1>,
                            h2: ({ children }) => <h2 className="text-lg font-bold text-[#2D241C] mb-2 mt-3">{children}</h2>,
                            h3: ({ children }) => <h3 className="text-base font-bold text-[#2D241C] mb-2 mt-3">{children}</h3>,
                            ul: ({ children }) => <ul className="list-disc ml-5 mb-3 space-y-1 text-[#4A3F33]">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal ml-5 mb-3 space-y-1 text-[#4A3F33]">{children}</ol>,
                            li: ({ children }) => <li className="text-[15px] leading-relaxed">{children}</li>,
                            strong: ({ children }) => <strong className="font-bold text-[#2D241C]">{children}</strong>,
                            code: ({ children }) => <code className="bg-[#E8DFD3] px-1.5 py-0.5 rounded text-sm font-mono text-[#6B5844]">{children}</code>
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    )}
                    <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-[#9B8B7E]'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#F5F0EA] rounded-2xl px-4 py-3">
                    <Loader2 className="h-5 w-5 animate-spin text-[#6B5844]" />
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </div>

          <CardContent className="border-t border-[#E8DFD3] p-4">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 border-[#E8DFD3] focus:ring-[#D4C4B0]"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-[#6B5844] hover:bg-[#8B735B] text-white"
              >
                <Send size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="">
      <h3 className="text-2xl text-[#4A3F33] mb-6">AI Assistant</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aiFeatures.map((feature) => (
          <div
            key={feature.id}
            onClick={() => handleFeatureClick(feature.id)}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-105"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-[#6B5844]"
              style={{ backgroundColor: feature.iconBg }}
            >
              {feature.icon}
            </div>
            <h4 className="text-lg text-[#4A3F33] mb-2">{feature.title}</h4>
            <p className="text-sm text-[#9B8B7E]">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
