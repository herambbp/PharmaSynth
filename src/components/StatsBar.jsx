import { motion } from 'framer-motion';
import { TrendingUp, Target, Zap } from 'lucide-react';

export default function StatsBar({ stats }) {
  return (
    <div className="flex items-center gap-4">
      <StatItem icon={Zap} label="Queries" value={stats.queries} color="primary" />
      <StatItem icon={Target} label="Opportunities" value={stats.opportunities} color="accent" />
      {stats.avgScore > 0 && (
        <StatItem icon={TrendingUp} label="Avg Score" value={stats.avgScore} color="success" />
      )}
    </div>
  );
}

function StatItem({ icon: Icon, label, value, color }) {
  const colors = {
    primary: 'text-primary-600 bg-primary-50 border-primary-200',
    accent: 'text-accent-600 bg-accent-50 border-accent-200',
    success: 'text-success-600 bg-success-50 border-success-200',
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${colors[color]}`}
    >
      <Icon className="w-4 h-4" />
      <div className="flex flex-col">
        <span className="text-xs font-medium opacity-70">{label}</span>
        <span className="text-sm font-bold">{value}</span>
      </div>
    </motion.div>
  );
}