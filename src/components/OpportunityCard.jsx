import { motion } from "framer-motion";
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Microscope,
  ShieldCheck,
  FileCheck,
  Download,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { cn } from "../utils/cn";
import {
  MarketTrendChart,
  TrialPhaseDistribution,
  CompetitiveLandscape,
  OpportunityScoreRadar,
  PatentTimelineChart,
} from "./MetricsChart";
import { generatePDFReport } from "./PDFReportGenerator";
import DownloadOptionsModal from "./DownloadOptionsModal";
import {} from "lucide-react";
import { useState } from "react";
import FullAnalysisModal from "./FullAnalysisModal";

const iconMap = {
  microscope: Microscope,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  "file-check": FileCheck,
};

export default function OpportunityCard({ data }) {
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);

  const priorityConfig = {
    high: {
      badge: "bg-success-100 text-success-700 border-success-300",
      gradient: "from-success-50 to-success-100/50",
      icon: "🎯",
    },
    medium: {
      badge: "bg-warning-100 text-warning-700 border-warning-300",
      gradient: "from-warning-50 to-warning-100/50",
      icon: "📊",
    },
    low: {
      badge: "bg-neutral-100 text-neutral-700 border-neutral-300",
      gradient: "from-neutral-50 to-neutral-100/50",
      icon: "📝",
    },
  };

  const config = priorityConfig[data.priority] || priorityConfig.low;

  // Sample data for confidence chart
  const confidenceData =
    data.sections?.map((s) => ({
      name: s.title.split(" ")[0],
      value: s.confidence,
    })) || [];

  // Risk level colors
  const riskColors = {
    high: "#C17767",
    medium: "#E8B86D",
    low: "#5F8D4E",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="premium-card border-2 overflow-hidden group"
    >
      {/* Header with gradient */}
      <div
        className={cn(
          "p-6 border-b border-neutral-200 bg-gradient-to-br relative overflow-hidden",
          config.gradient
        )}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-xs font-bold border-2 flex items-center gap-1.5",
                    config.badge
                  )}
                >
                  <span>{config.icon}</span>
                  {data.priority === "high"
                    ? "High Priority"
                    : data.priority === "medium"
                    ? "Medium Priority"
                    : "Standard Priority"}
                </motion.span>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white rounded-xl shadow-soft"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold">
                    Score: {data.score}/100
                  </span>
                </motion.div>
              </div>

              <h3 className="text-base font-semibold text-neutral-700 leading-snug mb-2">
                {data.headline}
              </h3>
            </div>

            {/* Score circle */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative w-16 h-16"
            >
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="#E7E5E4"
                  strokeWidth="6"
                  fill="none"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="#2C5F7C"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 176" }}
                  animate={{
                    strokeDasharray: `${(data.score / 100) * 176} 176`,
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-primary-700">
                  {data.score}
                </span>
              </div>
            </motion.div>
          </div>

          <h4 className="text-xl font-heading font-bold text-neutral-900 leading-tight">
            {data.title}
          </h4>
        </div>
      </div>

      {/* Key Sections with Icons */}
      {/* Key Sections with Icons */}
      <div className="p-6 space-y-5">
        {data.sections?.map((section, idx) => {
          const Icon = iconMap[section.icon] || CheckCircle;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-3 p-4 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-primary-200 hover:bg-primary-50/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary-700" />
                  </div>
                  <h5 className="font-semibold text-neutral-900">
                    {section.title}
                  </h5>
                </div>

                {/* Confidence indicator */}
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-success-500 to-success-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${section.confidence}%` }}
                      transition={{ delay: idx * 0.1 + 0.3, duration: 0.6 }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-neutral-600">
                    {section.confidence}%
                  </span>
                </div>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                {section.content}
              </p>

              {/* Metrics - NEW ADDITION */}
              {section.metrics && (
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-200">
                  {section.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="flex flex-col">
                      <span className="text-xs text-neutral-600">
                        {metric.label}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-neutral-900">
                          {metric.value}
                        </span>
                        {metric.trend !== "neutral" && (
                          <span
                            className={cn(
                              "text-xs font-semibold",
                              metric.trend.startsWith("+")
                                ? "text-success-600"
                                : "text-danger"
                            )}
                          >
                            {metric.trend}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Confidence Chart */}
      {confidenceData.length > 0 && (
        <div className="px-6 pb-6">
          <div className="premium-card p-4">
            <h5 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
              <BarChart className="w-4 h-4 text-primary-600" />
              Confidence Breakdown
            </h5>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={confidenceData}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#78716C" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#78716C" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 100]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {confidenceData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`hsl(${(entry.value / 100) * 120}, 60%, 50%)`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Visualizations Section */}
      {data.visualizations && (
        <div className="px-6 pb-6">
          <h4 className="text-lg font-heading font-bold text-neutral-900 mb-4">
            Data Visualizations & Analytics
          </h4>

          <div className="grid grid-cols-2 gap-4">
            {data.visualizations.marketTrend && (
              <MarketTrendChart data={data.visualizations.marketTrend} />
            )}

            {data.visualizations.trialPhases && (
              <TrialPhaseDistribution data={data.visualizations.trialPhases} />
            )}

            {data.visualizations.competitiveLandscape && (
              <CompetitiveLandscape
                data={data.visualizations.competitiveLandscape}
              />
            )}

            {data.visualizations.patentTimeline && (
              <PatentTimelineChart data={data.visualizations.patentTimeline} />
            )}
          </div>

          {data.visualizations.opportunityRadar && (
            <div className="mt-4">
              <OpportunityScoreRadar
                data={data.visualizations.opportunityRadar}
              />
            </div>
          )}
        </div>
      )}

      {/* Key Metrics Dashboard */}
      {data.keyMetrics && (
        <div className="px-6 pb-6">
          <div className="grid grid-cols-4 gap-3">
            {Object.entries(data.keyMetrics).map(([key, value]) => (
              <motion.div
                key={key}
                whileHover={{ scale: 1.05 }}
                className="p-3 bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-lg border border-neutral-200"
              >
                <div className="text-xs text-neutral-600 font-medium mb-1">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </div>
                <div className="text-lg font-bold text-neutral-900">
                  {value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Risks */}
      {data.risks && data.risks.length > 0 && (
        <div className="px-6 pb-6">
          <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-xl">
            <h5 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-orange-600" />
              Risk Assessment
            </h5>
            <div className="space-y-2.5">
              {data.risks.map((risk, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 text-sm"
                >
                  <span
                    className={cn(
                      "mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ring-2 ring-white",
                      risk.level === "high"
                        ? "bg-danger"
                        : risk.level === "medium"
                        ? "bg-warning"
                        : "bg-neutral-400"
                    )}
                  />
                  <span className="text-neutral-800 flex-1">{risk.text}</span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-md text-xs font-semibold",
                      risk.level === "high"
                        ? "bg-danger/20 text-danger"
                        : risk.level === "medium"
                        ? "bg-warning/20 text-warning"
                        : "bg-neutral-200 text-neutral-600"
                    )}
                  >
                    {risk.level.toUpperCase()}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {data.recommendations && data.recommendations.length > 0 && (
        <div className="px-6 pb-6">
          <div className="p-4 bg-gradient-to-br from-primary-50 to-accent-50 border-2 border-primary-200 rounded-xl">
            <h5 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success-600" />
              Strategic Recommendations
            </h5>
            <ul className="space-y-2.5">
              {data.recommendations.map((rec, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 text-sm text-neutral-800"
                >
                  <ArrowUpRight className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="flex-1">{rec}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {/* Action Buttons */}
      <div className="px-6 pb-6 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDownloadModal(true)}
          className="flex-1 px-5 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold text-sm hover:shadow-hard transition-all shadow-medium flex items-center justify-center gap-2 group"
        >
          <Download className="w-4 h-4" />
          <span>Download Report</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowFullAnalysis(true)}
          className="flex-1 px-5 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold text-sm hover:shadow-hard transition-all shadow-medium flex items-center justify-center gap-2 group"
        >
          <span>View Full Analysis</span>
          <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      </div>

      {/* Modals */}
      <DownloadOptionsModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        data={data}
      />
      {/* Full Analysis Modal */}
      <FullAnalysisModal
        isOpen={showFullAnalysis}
        onClose={() => setShowFullAnalysis(false)}
        data={data}
      />
    </motion.div>
  );
}
