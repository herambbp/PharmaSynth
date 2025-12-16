import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, ArrowRight } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import AgentActivityPanel from './AgentActivityPanel';
import OpportunityCard from './OpportunityCard';
import { mockResponses, systemMessages } from '../data/mockResponses';

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: systemMessages.greeting,
      isUser: false,
      timestamp: new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit' 
      }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [agentsActive, setAgentsActive] = useState(false);
  const [currentAgents, setCurrentAgents] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    setShowSuggestions(false);
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      text: text,
      isUser: true,
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Show thinking state
    setIsThinking(true);

    // Find matching response
    const responseKey = Object.keys(mockResponses).find(key => 
      text.toLowerCase().includes(key.toLowerCase()) || 
      key.toLowerCase().includes(text.toLowerCase())
    );

    if (responseKey) {
      const response = mockResponses[responseKey];
      
      // Activate agents
      setTimeout(() => {
        setAgentsActive(true);
        setCurrentAgents(response.agents);
      }, 500);

      // Wait for agents to complete
      await new Promise(resolve => setTimeout(resolve, response.thinking_time));
      
      setIsThinking(false);
      setAgentsActive(false);

      // Add AI response
      const aiMessage = {
        id: Date.now() + 1,
        text: '',
        isUser: false,
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit' 
        }),
        data: response.response,
      };
      setMessages(prev => [...prev, aiMessage]);
    } else {
      // Fallback response
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsThinking(false);
      
      const fallbackMessage = {
        id: Date.now() + 1,
        text: "I understand you're exploring that topic. For this demo, try one of the suggested queries to see the full capabilities of PharmaSynth AI.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit' 
        }),
      };
      setMessages(prev => [...prev, fallbackMessage]);
      setShowSuggestions(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-neutral-200 px-6 py-4 shadow-soft">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-heading font-bold text-neutral-900">
                  PharmaSynth AI
                </h1>
                <p className="text-xs text-neutral-600">
                  Pharmaceutical Innovation Discovery Platform
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm text-neutral-600">Connected</span>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar px-6 py-6"
        >
          <div className="max-w-5xl mx-auto space-y-6">
            {messages.map((message) => (
              <div key={message.id}>
                {message.text && (
                  <MessageBubble 
                    message={message} 
                    isUser={message.isUser} 
                  />
                )}
                
                {message.data && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4"
                  >
                    <OpportunityCard data={message.data} />
                  </motion.div>
                )}
              </div>
            ))}

            {isThinking && <TypingIndicator />}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Suggestions */}
        <AnimatePresence>
          {showSuggestions && !isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="px-6 pb-4"
            >
              <div className="max-w-5xl mx-auto">
                <p className="text-xs text-neutral-600 mb-2 font-medium">
                  Suggested queries:
                </p>
                <div className="flex flex-wrap gap-2">
                  {systemMessages.suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(suggestion)}
                      className="px-3 py-1.5 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-700 hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors flex items-center gap-2 group"
                    >
                      <span>{suggestion}</span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Area */}
        <div className="bg-white border-t border-neutral-200 px-6 py-4 shadow-soft">
          <div className="max-w-5xl mx-auto flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about pharmaceutical opportunities, market analysis, patents..."
              className="flex-1 px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary focus:outline-none text-sm"
              disabled={isThinking}
            />
            <button
              onClick={() => handleSend()}
              disabled={isThinking || !input.trim()}
              className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-soft"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Agent Activity */}
      <div className="w-80 border-l border-neutral-200 bg-white p-6 overflow-y-auto custom-scrollbar">
        <AgentActivityPanel 
          agents={currentAgents}
          isActive={agentsActive}
        />
        
        {!agentsActive && currentAgents.length === 0 && (
          <div className="mt-8">
            <h3 className="font-heading font-bold text-neutral-900 mb-4">
              About PharmaSynth AI
            </h3>
            <div className="space-y-3 text-sm text-neutral-600">
              <p>
                Our multi-agent system coordinates specialized AI agents to analyze pharmaceutical opportunities comprehensively.
              </p>
              <div className="pt-3 border-t border-neutral-200">
                <p className="font-medium text-neutral-900 mb-2">Capabilities:</p>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Clinical trial analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Patent landscape review</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Market intelligence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Scientific literature synthesis</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}