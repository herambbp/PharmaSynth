import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Microscope,
  ShieldCheck,
  FileCheck,
  Download,
  ChevronDown,
  ChevronUp,
  BarChart3,
  LineChart,
  PieChart,
  Target,
  Zap,
  Calendar,
  DollarSign,
  Users,
  Award,
} from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import {
  MarketTrendChart,
  TrialPhaseDistribution,
  CompetitiveLandscape,
  OpportunityScoreRadar,
  PatentTimelineChart,
} from "./MetricsChart";
import DownloadOptionsModal from "./DownloadOptionsModal";

const iconMap = {
  microscope: Microscope,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  "file-check": FileCheck,
};

export default function FullAnalysisModal({ isOpen, onClose, data }) {
  const [expandedSections, setExpandedSections] = useState({});
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (!isOpen) return null;

  const tabs = [
    { id: "overview", label: "Overview", icon: Target },
    { id: "analysis", label: "Detailed Analysis", icon: BarChart3 },
    { id: "visualizations", label: "Data & Charts", icon: LineChart },
    { id: "risks", label: "Risk Assessment", icon: AlertCircle },
    { id: "recommendations", label: "Recommendations", icon: CheckCircle },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4"
        onClick={onClose}
        style={{ isolation: "isolate" }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full flex flex-col"
          style={{ maxWidth: "1400px", maxHeight: "90vh" }}
        >
          {/* Header */}
          <div className="p-6 border-b border-neutral-200 flex items-start justify-between flex-shrink-0 bg-gradient-to-r from-primary-50 to-accent-50">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-neutral-900">
                    Full Analysis Report
                  </h2>
                  <p className="text-sm text-neutral-600">{data.title}</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-neutral-200">
                  <Award className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-semibold text-neutral-900">
                    Score: {data.score}/100
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-neutral-200">
                  <DollarSign className="w-4 h-4 text-success-600" />
                  <span className="text-sm font-semibold text-neutral-900">
                    {data.keyMetrics?.marketSize || "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-neutral-200">
                  <Users className="w-4 h-4 text-accent-600" />
                  <span className="text-sm font-semibold text-neutral-900">
                    {data.keyMetrics?.targetPopulation || "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-neutral-200">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-neutral-900">
                    {data.keyMetrics?.estimatedTimeline || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-lg hover:bg-neutral-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-neutral-600" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-neutral-200 flex-shrink-0 bg-neutral-50">
            <div className="flex gap-1 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 font-medium text-sm transition-all relative",
                      activeTab === tab.id
                        ? "text-primary-700 bg-white"
                        : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
            <AnimatePresence mode="wait">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Executive Summary */}
                  <div className="premium-card p-6">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4">
                      Executive Summary
                    </h3>
                    <p className="text-neutral-700 leading-relaxed text-base">
                      {data.headline}
                    </p>
                  </div>

                  {/* Key Metrics Grid */}
                  {data.keyMetrics && (
                    <div className="premium-card p-6">
                      <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4">
                        Key Performance Indicators
                      </h3>
                      <div className="grid grid-cols-4 gap-4">
                        {Object.entries(data.keyMetrics).map(([key, value]) => (
                          <motion.div
                            key={key}
                            whileHover={{ scale: 1.05 }}
                            className="p-4 bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-xl border border-neutral-200"
                          >
                            <div className="text-xs text-neutral-600 font-medium mb-2">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </div>
                            <div className="text-2xl font-bold text-neutral-900">
                              {value}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Insights */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="premium-card p-6 bg-gradient-to-br from-success-50 to-success-100/50">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-success-600 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-semibold text-neutral-900">
                          Strengths
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm text-neutral-700">
                        <li>• High confidence clinical evidence (92%)</li>
                        <li>• Strong patent freedom (88%)</li>
                        <li>• Large addressable market ($800M)</li>
                        <li>• Clear regulatory pathway</li>
                      </ul>
                    </div>

                    <div className="premium-card p-6 bg-gradient-to-br from-orange-50 to-orange-100/50">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                          <AlertCircle className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-semibold text-neutral-900">
                          Key Challenges
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm text-neutral-700">
                        <li>• Generic competition concerns</li>
                        <li>• Reimbursement complexity</li>
                        <li>• Competitor IP consideration</li>
                        <li>• Prevention indication hurdles</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Detailed Analysis Tab */}
              {activeTab === "analysis" && (
                <motion.div
                  key="analysis"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  {data.sections?.map((section, idx) => {
                    const Icon = iconMap[section.icon] || CheckCircle;
                    const isExpanded = expandedSections[idx] !== false; // Default expanded

                    return (
                      <div key={idx} className="premium-card overflow-hidden">
                        <button
                          onClick={() => toggleSection(idx)}
                          className="w-full p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                              <Icon className="w-6 h-6 text-primary-700" />
                            </div>
                            <div className="text-left flex-1">
                              <h3 className="text-lg font-semibold text-neutral-900">
                                {section.title}
                              </h3>
                              <div className="flex items-center gap-3 mt-1">
                                <div className="flex items-center gap-2">
                                  <div className="w-24 h-2 bg-neutral-200 rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-gradient-to-r from-success-500 to-success-600"
                                      style={{
                                        width: `${section.confidence}%`,
                                      }}
                                    />
                                  </div>
                                  <span className="text-xs font-mono font-bold text-neutral-600">
                                    {section.confidence}%
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-neutral-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-neutral-400" />
                          )}
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 space-y-4 border-t border-neutral-200 pt-4">
                                <p className="text-neutral-700 leading-relaxed">
                                  {section.content}
                                </p>

                                {section.metrics && (
                                  <div className="grid grid-cols-3 gap-3 pt-4">
                                    {section.metrics.map((metric, mIdx) => (
                                      <div
                                        key={mIdx}
                                        className="p-3 bg-neutral-50 rounded-lg border border-neutral-200"
                                      >
                                        <span className="text-xs text-neutral-600 block mb-1">
                                          {metric.label}
                                        </span>
                                        <div className="flex items-center gap-2">
                                          <span className="text-lg font-bold text-neutral-900">
                                            {metric.value}
                                          </span>
                                          {metric.trend !== "neutral" && (
                                            <span
                                              className={cn(
                                                "text-xs font-semibold",
                                                metric.trend.startsWith("+")
                                                  ? "text-success-600"
                                                  : "text-red-600"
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
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* Visualizations Tab */}
              {activeTab === "visualizations" && (
                <motion.div
                  key="visualizations"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="premium-card p-6">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-6">
                      Market & Clinical Data Analytics
                    </h3>

                    {data.visualizations ? (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          {data.visualizations.marketTrend && (
                            <MarketTrendChart
                              data={data.visualizations.marketTrend}
                            />
                          )}
                          {data.visualizations.trialPhases && (
                            <TrialPhaseDistribution
                              data={data.visualizations.trialPhases}
                            />
                          )}
                          {data.visualizations.competitiveLandscape && (
                            <CompetitiveLandscape
                              data={data.visualizations.competitiveLandscape}
                            />
                          )}
                          {data.visualizations.patentTimeline && (
                            <PatentTimelineChart
                              data={data.visualizations.patentTimeline}
                            />
                          )}
                        </div>

                        {data.visualizations.opportunityRadar && (
                          <OpportunityScoreRadar
                            data={data.visualizations.opportunityRadar}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-neutral-500">
                        <PieChart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No visualization data available</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Risks Tab */}
              {activeTab === "risks" && (
                <motion.div
                  key="risks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="premium-card p-6">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-6">
                      Comprehensive Risk Assessment
                    </h3>

                    {data.risks && data.risks.length > 0 ? (
                      <div className="space-y-4">
                        {data.risks.map((risk, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={cn(
                              "p-5 rounded-xl border-2",
                              risk.level === "high"
                                ? "bg-red-50 border-red-200"
                                : risk.level === "medium"
                                ? "bg-yellow-50 border-yellow-200"
                                : "bg-neutral-50 border-neutral-200"
                            )}
                          >
                            <div className="flex items-start gap-4">
                              <div
                                className={cn(
                                  "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                                  risk.level === "high"
                                    ? "bg-red-600"
                                    : risk.level === "medium"
                                    ? "bg-yellow-600"
                                    : "bg-neutral-600"
                                )}
                              >
                                <AlertCircle className="w-5 h-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-semibold text-neutral-900">
                                    Risk #{idx + 1}
                                  </h4>
                                  <span
                                    className={cn(
                                      "px-3 py-1 rounded-lg text-xs font-bold",
                                      risk.level === "high"
                                        ? "bg-red-600 text-white"
                                        : risk.level === "medium"
                                        ? "bg-yellow-600 text-white"
                                        : "bg-neutral-600 text-white"
                                    )}
                                  >
                                    {risk.level.toUpperCase()}
                                  </span>
                                </div>
                                <p className="text-neutral-700 mb-2">
                                  {risk.text}
                                </p>
                                {risk.impact && (
                                  <div className="mt-3 p-3 bg-white rounded-lg border border-neutral-200">
                                    <span className="text-xs font-semibold text-neutral-600 block mb-1">
                                      Impact Assessment:
                                    </span>
                                    <span className="text-sm text-neutral-800">
                                      {risk.impact}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-neutral-500">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No significant risks identified</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Recommendations Tab */}
              {activeTab === "recommendations" && (
                <motion.div
                  key="recommendations"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="premium-card p-6">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-6">
                      Strategic Recommendations & Next Steps
                    </h3>

                    {data.recommendations && data.recommendations.length > 0 ? (
                      <div className="space-y-4">
                        {data.recommendations.map((rec, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-5 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border-2 border-primary-200 hover:border-primary-300 transition-all"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-white font-bold">
                                  {idx + 1}
                                </span>
                              </div>
                              <div className="flex-1">
                                <p className="text-neutral-800 leading-relaxed">
                                  {rec}
                                </p>
                              </div>
                              <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-1" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-neutral-500">
                        <Zap className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No recommendations available</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-neutral-200 flex items-center justify-between flex-shrink-0 bg-neutral-50">
            <div className="text-sm text-neutral-600">
              Generated on {new Date().toLocaleDateString()} at{" "}
              {new Date().toLocaleTimeString()}
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-100 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setShowDownloadModal(true)}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Full Report
              </button>
            </div>
          </div>
        </motion.div>

        {/* Download Modal */}
        <DownloadOptionsModal
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
          data={data}
        />
      </motion.div>
    </AnimatePresence>
  );
}
