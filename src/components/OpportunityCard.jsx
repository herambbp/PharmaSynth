import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle, Microscope, ShieldCheck, FileCheck } from 'lucide-react';

const iconMap = {
  microscope: Microscope,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  'file-check': FileCheck,
};

export default function OpportunityCard({ data }) {
  const priorityColors = {
    high: 'border-success bg-success/5',
    medium: 'border-warning bg-warning/5',
    low: 'border-neutral-300 bg-neutral-50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-medium border-2 border-neutral-200 overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-white">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border-2 ${
                priorityColors[data.priority]
              }`}>
                {data.priority === 'high' ? '🎯 High Priority' : 
                 data.priority === 'medium' ? '📊 Medium Priority' : 
                 '📝 Low Priority'}
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-primary/10 rounded-full">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-xs font-semibold text-primary">
                  Score: {data.score}/100
                </span>
              </div>
            </div>
            <h3 className="text-lg font-heading font-bold text-neutral-900 leading-snug">
              {data.headline}
            </h3>
          </div>
        </div>
        
        <h4 className="text-2xl font-heading font-bold text-primary leading-tight">
          {data.title}
        </h4>
      </div>

      {/* Sections */}
      <div className="p-6 space-y-5">
        {data.sections.map((section, idx) => {
          const Icon = iconMap[section.icon] || CheckCircle;
          
          return (
            <div key={idx} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <h5 className="font-semibold text-neutral-900">{section.title}</h5>
                </div>
                <span className="text-xs font-medium text-neutral-500">
                  Confidence: {section.confidence}%
                </span>
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed pl-7">
                {section.content}
              </p>
            </div>
          );
        })}
      </div>

      {/* Risks */}
      {data.risks && data.risks.length > 0 && (
        <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200">
          <h5 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-warning" />
            Risk Factors
          </h5>
          <div className="space-y-2">
            {data.risks.map((risk, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm">
                <span className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                  risk.level === 'high' ? 'bg-danger' :
                  risk.level === 'medium' ? 'bg-warning' :
                  'bg-neutral-400'
                }`} />
                <span className="text-neutral-700">{risk.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {data.recommendations && data.recommendations.length > 0 && (
        <div className="px-6 py-4 bg-primary/5 border-t border-primary/20">
          <h5 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-success" />
            Strategic Recommendations
          </h5>
          <ul className="space-y-2">
            {data.recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-success mt-0.5">→</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="px-6 py-4 bg-white border-t border-neutral-200 flex gap-3">
        <button className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors shadow-soft">
          View Full Analysis
        </button>
        <button className="flex-1 px-4 py-2.5 border-2 border-primary text-primary rounded-lg font-medium text-sm hover:bg-primary/5 transition-colors">
          Generate Report
        </button>
      </div>
    </motion.div>
  );
}