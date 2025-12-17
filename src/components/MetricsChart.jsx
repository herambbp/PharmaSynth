import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const COLORS = {
  primary: '#2C5F7C',
  accent: '#D97D54',
  success: '#5F8D4E',
  warning: '#E8B86D',
  danger: '#C17767',
};

export function MarketTrendChart({ data }) {
  if (!data || data.length === 0) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-xl border border-neutral-200"
    >
      <h4 className="text-sm font-semibold text-neutral-900 mb-3">
        Market Size Trend (5-Year Forecast)
      </h4>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
          <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#78716C' }} />
          <YAxis tick={{ fontSize: 11, fill: '#78716C' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #E7E5E4',
              borderRadius: '8px',
              fontSize: '12px'
            }} 
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={COLORS.primary} 
            strokeWidth={3}
            dot={{ fill: COLORS.primary, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function TrialPhaseDistribution({ data }) {
  if (!data || data.length === 0) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-xl border border-neutral-200"
    >
      <h4 className="text-sm font-semibold text-neutral-900 mb-3">
        Clinical Trials by Phase
      </h4>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={70}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={Object.values(COLORS)[index % Object.values(COLORS).length]} 
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function CompetitiveLandscape({ data }) {
  if (!data || data.length === 0) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-xl border border-neutral-200"
    >
      <h4 className="text-sm font-semibold text-neutral-900 mb-3">
        Competitive Intensity by Therapeutic Area
      </h4>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#78716C' }} />
          <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#78716C' }} width={100} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #E7E5E4',
              borderRadius: '8px',
              fontSize: '12px'
            }} 
          />
          <Bar dataKey="competitors" fill={COLORS.accent} radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function OpportunityScoreRadar({ data }) {
  if (!data || data.length === 0) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-xl border border-neutral-200"
    >
      <h4 className="text-sm font-semibold text-neutral-900 mb-3">
        Opportunity Assessment Radar
      </h4>
      <ResponsiveContainer width="100%" height={250}>
        <RadarChart data={data}>
          <PolarGrid stroke="#E7E5E4" />
          <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 10, fill: '#78716C' }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#78716C' }} />
          <Radar 
            name="Score" 
            dataKey="value" 
            stroke={COLORS.primary} 
            fill={COLORS.primary} 
            fillOpacity={0.3}
          />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function PatentTimelineChart({ data }) {
  if (!data || data.length === 0) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-xl border border-neutral-200"
    >
      <h4 className="text-sm font-semibold text-neutral-900 mb-3">
        Patent Expiry Timeline
      </h4>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
          <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#78716C' }} />
          <YAxis tick={{ fontSize: 11, fill: '#78716C' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #E7E5E4',
              borderRadius: '8px',
              fontSize: '12px'
            }} 
          />
          <Bar dataKey="patents" fill={COLORS.success} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}