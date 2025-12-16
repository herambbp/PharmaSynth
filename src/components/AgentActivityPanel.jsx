import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Search, FileText, Database, Globe, BarChart3, FileCheck } from 'lucide-react';
import { useState, useEffect } from 'react';

const agentIcons = {
  "Clinical Trials Agent": FileText,
  "Patent Landscape Agent": FileCheck,
  "Market Intelligence Agent": BarChart3,
  "EXIM Trade Agent": Database,
  "Internal Knowledge Agent": Brain,
  "Web Intelligence Agent": Globe,
  "Report Generator Agent": FileCheck,
};

export default function AgentActivityPanel({ agents, isActive }) {
  const [activeAgents, setActiveAgents] = useState([]);

  useEffect(() => {
    if (!isActive || !agents) {
      setActiveAgents([]);
      return;
    }

    // Stagger agent activation
    agents.forEach((agent, index) => {
      setTimeout(() => {
        setActiveAgents(prev => [...prev, { ...agent, progress: 0 }]);
        
        // Animate progress
        const progressInterval = setInterval(() => {
          setActiveAgents(prev => 
            prev.map(a => 
              a.name === agent.name && a.progress < 100
                ? { ...a, progress: Math.min(a.progress + 10, 100) }
                : a
            )
          );
        }, agent.duration / 10);

        setTimeout(() => {
          clearInterval(progressInterval);
          setActiveAgents(prev =>
            prev.map(a =>
              a.name === agent.name ? { ...a, status: 'complete' } : a
            )
          );
        }, agent.duration);
      }, index * 400);
    });
  }, [agents, isActive]);

  if (!isActive && activeAgents.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-soft border border-neutral-200 p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        <h3 className="font-semibold text-sm text-neutral-700">Agent Activity</h3>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {activeAgents.map((agent, index) => {
            const Icon = agentIcons[agent.name] || Brain;
            const isComplete = agent.status === 'complete';

            return (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Icon 
                      className={`w-4 h-4 ${
                        isComplete ? 'text-success' : 'text-primary'
                      }`} 
                    />
                    <span className="text-neutral-700 font-medium">
                      {agent.name}
                    </span>
                  </div>
                  <span className={`text-xs ${
                    isComplete ? 'text-success' : 'text-neutral-500'
                  }`}>
                    {isComplete ? '✓ Complete' : agent.status}
                  </span>
                </div>

                <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${
                      isComplete ? 'bg-success' : 'bg-primary'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${agent.progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {activeAgents.every(a => a.status === 'complete') && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 pt-3 border-t border-neutral-200"
        >
          <div className="flex items-center gap-2 text-sm text-success">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="font-medium">Analysis Complete</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}