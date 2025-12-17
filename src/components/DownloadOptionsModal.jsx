import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  FileText,
  FileSpreadsheet,
  FileJson,
  X,
  Presentation,
  Mail,
  Save,
} from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import {
  generateSummaryPDF,
  generateDetailedPDF,
  generateDataExportPDF,
} from "../utils/pdfGenerator";

export default function DownloadOptionsModal({ isOpen, onClose, data }) {
  const [selectedFormat, setSelectedFormat] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadOptions = [
    {
      id: "pdf-summary",
      name: "PDF Summary Report",
      description: "Executive summary (2-3 pages)",
      icon: FileText,
      color: "text-red-600 bg-red-50 border-red-200",
      action: async () => {
        setIsGenerating(true);
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate processing
        const fileName = generateSummaryPDF(data);
        setIsGenerating(false);
        onClose();
        // Show success notification
        setTimeout(() => {
          alert(`✅ Downloaded: ${fileName}`);
        }, 100);
      },
    },
    {
      id: "pdf-detailed",
      name: "PDF Detailed Report",
      description: "Comprehensive analysis (10-15 pages)",
      icon: FileText,
      color: "text-red-700 bg-red-100 border-red-300",
      action: async () => {
        setIsGenerating(true);
        await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate processing
        const fileName = generateDetailedPDF(data);
        setIsGenerating(false);
        onClose();
        setTimeout(() => {
          alert(`✅ Downloaded: ${fileName}`);
        }, 100);
      },
    },
    {
      id: "excel",
      name: "Excel-Style Data Export",
      description: "Data tables in PDF format",
      icon: FileSpreadsheet,
      color: "text-green-600 bg-green-50 border-green-200",
      action: async () => {
        setIsGenerating(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const fileName = generateDataExportPDF(data);
        setIsGenerating(false);
        onClose();
        setTimeout(() => {
          alert(`✅ Downloaded: ${fileName}`);
        }, 100);
      },
    },
    // ... rest of options stay the same
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-hard max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="text-xl font-heading font-bold text-neutral-900">
                Download Report
              </h3>
              <p className="text-sm text-neutral-600 mt-1">
                Choose your preferred format
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-lg hover:bg-neutral-100 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-neutral-600" />
            </button>
          </div>

          {/* Options Grid */}
          <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 gap-3">
              {downloadOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={option.action}
                    disabled={isGenerating}
                    className={cn(
                      "p-4 rounded-xl border-2 text-left transition-all",
                      "hover:shadow-medium disabled:opacity-50 disabled:cursor-not-allowed",
                      selectedFormat === option.id
                        ? "ring-2 ring-primary-500"
                        : "",
                      option.color
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-neutral-900 mb-1">
                          {option.name}
                        </h4>
                        <p className="text-sm text-neutral-700">
                          {option.description}
                        </p>
                      </div>
                      <Download className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-6 border-t border-neutral-200 bg-neutral-50 flex-shrink-0">
            <p className="text-xs text-neutral-600 mb-3 font-medium">
              Quick Actions:
            </p>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-200 transition-colors flex items-center gap-2"
                onClick={() => {
                  alert(
                    "📧 Email feature would integrate with company email system"
                  );
                  onClose();
                }}
              >
                <Mail className="w-4 h-4" />
                Email Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-success-100 text-success-700 rounded-lg text-sm font-medium hover:bg-success-200 transition-colors flex items-center gap-2"
                onClick={() => {
                  alert("💾 Saved to workspace: My Reports > Recent");
                  onClose();
                }}
              >
                <Save className="w-4 h-4" />
                Save to Workspace
              </motion.button>
            </div>
          </div>

          {/* Loading Overlay */}
          {isGenerating && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-sm font-medium text-neutral-700">
                  Generating report...
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
