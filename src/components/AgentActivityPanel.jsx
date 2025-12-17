import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Search, FileText, Database, Globe, BarChart3, FileCheck, CheckCircle2, Loader2, Clock, Zap, Sparkles } from 'lucide-react';import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';

const agentIcons = {
  "Clinical Trials Agent": FileText,
  "Patent Landscape Agent": FileCheck,
  "Market Intelligence Agent": BarChart3,
  "EXIM Trade Agent": Database,
  "Internal Knowledge Agent": Brain,
  "Web Intelligence Agent": Globe,
  "Report Generator Agent": FileCheck,
};

const agentColors = {
  "Clinical Trials Agent": "text-blue-600 bg-blue-50 border-blue-200",
  "Patent Landscape Agent": "text-purple-600 bg-purple-50 border-purple-200",
  "Market Intelligence Agent": "text-green-600 bg-green-50 border-green-200",
  "EXIM Trade Agent": "text-orange-600 bg-orange-50 border-orange-200",
  "Internal Knowledge Agent": "text-pink-600 bg-pink-50 border-pink-200",
  "Web Intelligence Agent": "text-indigo-600 bg-indigo-50 border-indigo-200",
  "Report Generator Agent": "text-teal-600 bg-teal-50 border-teal-200",
};

export default function AgentActivityPanel({ agents, isActive }) {
  const [activeAgents, setActiveAgents] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [analysisTime, setAnalysisTime] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    if (!isActive || !agents) {
      // Don't clear if analysis just completed
      if (isActive === false && activeAgents.length > 0) {
        setHasCompleted(true);
      }
      return;
    }

    // Reset for new analysis
    setActiveAgents([]);
    setCompletedCount(0);
    setAnalysisTime(0);
    setHasCompleted(false);

    // Start timer
    const startTime = Date.now();
    const timerInterval = setInterval(() => {
      setAnalysisTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    // Stagger agent activation with smooth progress
    agents.forEach((agent, index) => {
      setTimeout(() => {
        setActiveAgents(prev => [...prev, { ...agent, progress: 0 }]);
        
        // Smooth progress animation
        const progressInterval = setInterval(() => {
          setActiveAgents(prev => 
            prev.map(a => 
              a.name === agent.name && a.progress < 100
                ? { ...a, progress: Math.min(a.progress + 5, 100) }
                : a
            )
          );
        }, agent.duration / 20);

        setTimeout(() => {
          clearInterval(progressInterval);
          setActiveAgents(prev =>
            prev.map(a =>
              a.name === agent.name ? { ...a, status: 'complete', progress: 100 } : a
            )
          );
          setCompletedCount(c => c + 1);
        }, agent.duration);
      }, index * 400);
    });

    return () => {
      clearInterval(timerInterval);
    };
  }, [agents, isActive]);

  // Show nothing if never activated
  if (activeAgents.length === 0 && !hasCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {/* About section */}
        <div className="premium-card p-5">
          <h3 className="font-heading font-bold text-neutral-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-500" />
            About PharmaSynth AI
          </h3>
          <div className="space-y-3 text-sm text-neutral-600">
            <p>
              Our multi-agent system coordinates specialized AI agents to analyze pharmaceutical opportunities comprehensively.
            </p>
            <div className="pt-3 border-t border-neutral-200">
              <p className="font-medium text-neutral-900 mb-2">AI Capabilities:</p>
              <ul className="space-y-2">
                {[
                  { icon: '🧬', text: 'Clinical trial deep-dive' },
                  { icon: '⚖️', text: 'IP landscape analysis' },
                  { icon: '📊', text: 'Market intelligence' },
                  { icon: '🔬', text: 'Scientific synthesis' },
                  { icon: '🌐', text: 'Trade data insights' },
                  { icon: '📄', text: 'Professional reports' },
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 text-neutral-700"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quick tips */}
        <div className="premium-card p-5 bg-gradient-to-br from-primary-50 to-accent-50">
          <h4 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent-600" />
            Pro Tips
          </h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Ask specific questions for focused analysis</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Follow up with "check patents" or "show trials" for deeper dives</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Generate reports instantly after analysis</span>
            </li>
          </ul>
        </div>
      </motion.div>
    );
  }

  const allComplete = activeAgents.length > 0 && activeAgents.every(a => a.status === 'complete');
  const isCurrentlyActive = isActive && !allComplete;

  return (
    <div className="space-y-6">
      {/* Active/Completed Analysis Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card p-5 space-y-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ 
                scale: allComplete ? [1, 1.2, 1] : 1,
                rotate: allComplete ? [0, 360] : 0 
              }}
              transition={{ duration: 0.6 }}
            >
              {allComplete ? (
                <CheckCircle2 className="w-5 h-5 text-success-600" />
              ) : (
                <Loader2 className="w-5 h-5 text-primary-600 animate-spin" />
              )}
            </motion.div>
            <h3 className="font-semibold text-sm text-neutral-900">
              {allComplete ? 'Analysis Complete' : 'AI Agents Active'}
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-neutral-900">
              {completedCount}/{agents?.length || 0}
            </span>
            <div className="w-16 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / (agents?.length || 1)) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Agent List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {activeAgents.map((agent, index) => {
              const Icon = agentIcons[agent.name] || Brain;
              const isComplete = agent.status === 'complete';
              const colorClasses = agentColors[agent.name] || "text-neutral-600 bg-neutral-50 border-neutral-200";

              return (
                <motion.div
                  key={agent.name}
                  layout
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ 
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 500,
                    damping: 30
                  }}
                  className="space-y-2"
                >
                  {/* Agent info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <motion.div
                        animate={isComplete ? { 
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        } : {}}
                        transition={{ duration: 0.5 }}
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center border shadow-soft",
                          colorClasses
                        )}
                      >
                        {isComplete ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </motion.div>
                      
                      <div>
                        <span className="text-sm font-medium text-neutral-900 block">
                          {agent.name}
                        </span>
                        <span className={cn(
                          "text-xs font-medium",
                          isComplete ? 'text-success-600' : 'text-neutral-500'
                        )}>
                          {isComplete ? '✓ Complete' : agent.status}
                        </span>
                      </div>
                    </div>
                    
                    <span className="text-xs font-mono font-bold text-neutral-500">
                      {agent.progress}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden shadow-inner-soft">
                    <motion.div
                      className={cn(
                        "h-full rounded-full relative overflow-hidden",
                        isComplete 
                          ? 'bg-gradient-to-r from-success-400 to-success-600' 
                          : 'bg-gradient-to-r from-primary-400 to-primary-600'
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.progress}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      {/* Shimmer effect only when active */}
                      {!isComplete && isCurrentlyActive && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Summary after completion */}
        {allComplete && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-3 border-t border-neutral-200 space-y-2"
          >
            <div className="flex items-center gap-2 px-3 py-2 bg-success-50 border border-success-200 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-success-600 flex-shrink-0" />
              <span className="text-sm font-medium text-success-700">
                All agents completed successfully
              </span>
            </div>
            
            {/* Analysis time */}
            <div className="flex items-center justify-between px-3 py-2 bg-neutral-50 rounded-lg border border-neutral-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-neutral-600" />
                <span className="text-xs font-medium text-neutral-600">Analysis Time</span>
              </div>
              <span className="text-sm font-bold text-neutral-900 font-mono">
                {analysisTime}s
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Analysis Summary Stats (only show when complete) */}
      {allComplete && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="premium-card p-5"
        >
          <h4 className="font-semibold text-neutral-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary-600" />
            Analysis Summary
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
              <span className="text-sm text-neutral-700">Data Sources Queried</span>
              <span className="text-lg font-bold text-primary-700">{activeAgents.length}</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
              <span className="text-sm text-neutral-700">Processing Speed</span>
              <span className="text-lg font-bold text-success-700">
                {analysisTime > 0 ? `${(activeAgents.length / analysisTime).toFixed(1)}x` : '-'}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
              <span className="text-sm text-neutral-700">Success Rate</span>
              <span className="text-lg font-bold text-success-700">100%</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Next Steps (only show when complete) */}
      {allComplete && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="premium-card p-5 bg-gradient-to-br from-accent-50 to-primary-50"
        >
          <h4 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent-600" />
            Next Steps
          </h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Review the detailed findings above</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Generate a comprehensive PDF report</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 mt-0.5">→</span>
              <span>Ask follow-up questions to dive deeper</span>
            </li>
          </ul>
        </motion.div>
      )}
    </div>
  );
}