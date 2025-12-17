import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '../utils/cn';

export default function ComparisonCard({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="premium-card p-6 space-y-6"
    >
      <div>
        <h3 className="text-2xl font-heading font-bold text-neutral-900 mb-2">
          {data.headline}
        </h3>
        <p className="text-sm text-neutral-600">
          Comparative analysis of {data.opportunities?.length || 0} opportunities
        </p>
      </div>

      <div className="grid gap-4">
        {data.opportunities?.map((opp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className={cn(
              "p-5 rounded-xl border-2 transition-all cursor-pointer",
              opp.score >= 80 
                ? "bg-success-50 border-success-300 hover:border-success-400 hover:shadow-medium"
                : opp.score >= 60
                ? "bg-warning-50 border-warning-300 hover:border-warning-400 hover:shadow-medium"
                : "bg-neutral-50 border-neutral-300 hover:border-neutral-400 hover:shadow-medium"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-heading font-bold text-lg text-neutral-900 mb-1">
                  {opp.title}
                </h4>
                <p className="text-sm text-neutral-600">{opp.insight}</p>
              </div>
              
              <div className="flex flex-col items-end gap-2">
                <div className={cn(
                  "px-3 py-1 rounded-lg font-bold text-sm",
                  opp.score >= 80 ? "bg-success-600 text-white" :
                  opp.score >= 60 ? "bg-warning-600 text-white" :
                  "bg-neutral-600 text-white"
                )}>
                  {opp.score}
                </div>
                {opp.score >= 80 && (
                  <CheckCircle2 className="w-5 h-5 text-success-600" />
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {Object.entries(opp.metrics).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center px-3 py-2 bg-white rounded-lg border border-neutral-200">
                  <span className="text-xs font-medium text-neutral-600">{key}</span>
                  <span className="text-sm font-bold text-neutral-900">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}