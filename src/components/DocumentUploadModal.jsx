import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FileText, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { cn } from '../utils/cn';

export default function DocumentUploadModal({ isOpen, onClose }) {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    setIsProcessing(true);
    
    // Simulate processing
    for (const file of acceptedFiles) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUploadedFiles(prev => [...prev, {
        name: file.name,
        size: file.size,
        status: 'indexed',
        pages: Math.floor(Math.random() * 50) + 1,
        chunks: Math.floor(Math.random() * 100) + 10
      }]);
    }
    
    setIsProcessing(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md']
    }
  });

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
          className="bg-white rounded-2xl shadow-hard max-w-3xl w-full flex flex-col"
          style={{ maxHeight: '85vh' }} // Fixed height constraint
        >
          {/* Header - Fixed at top */}
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="text-xl font-heading font-bold text-neutral-900">
                Upload Internal Documents
              </h3>
              <p className="text-sm text-neutral-600 mt-1">
                Add documents to your knowledge base for enhanced analysis
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-lg hover:bg-neutral-100 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-neutral-600" />
            </button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="p-6">
              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={cn(
                  "border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all",
                  isDragActive 
                    ? "border-primary-500 bg-primary-50" 
                    : "border-neutral-300 hover:border-primary-400 hover:bg-neutral-50"
                )}
              >
                <input {...getInputProps()} />
                <Upload className={cn(
                  "w-12 h-12 mx-auto mb-4",
                  isDragActive ? "text-primary-600" : "text-neutral-400"
                )} />
                
                {isDragActive ? (
                  <p className="text-primary-700 font-medium">Drop files here...</p>
                ) : (
                  <div>
                    <p className="text-neutral-700 font-medium mb-2">
                      Drag & drop documents here, or click to browse
                    </p>
                    <p className="text-sm text-neutral-500">
                      Supports: PDF, Word (.doc, .docx), Text, Markdown
                    </p>
                  </div>
                )}
              </div>

              {/* Uploaded Files List */}
              {uploadedFiles.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success-600" />
                    Indexed Documents ({uploadedFiles.length})
                  </h4>
                  
                  <div className="space-y-2">
                    {uploadedFiles.map((file, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 bg-success-50 border border-success-200 rounded-lg flex items-start gap-3"
                      >
                        <FileText className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-neutral-900 truncate">{file.name}</p>
                          <p className="text-xs text-neutral-600 mt-1">
                            {(file.size / 1024).toFixed(0)} KB • {file.pages} pages • {file.chunks} chunks indexed
                          </p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Processing Indicator */}
              {isProcessing && (
                <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg flex items-center gap-3">
                  <Loader2 className="w-5 h-5 text-primary-600 animate-spin flex-shrink-0" />
                  <div>
                    <p className="font-medium text-primary-900">Processing documents...</p>
                    <p className="text-sm text-primary-700 mt-1">
                      Extracting text, generating embeddings, indexing to vector store
                    </p>
                  </div>
                </div>
              )}

              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium mb-1">How it works:</p>
                    <ul className="space-y-1 text-blue-800">
                      <li>• Documents are processed and split into semantic chunks</li>
                      <li>• Embeddings are generated and stored in Vector DB</li>
                      <li>• Internal Knowledge Agent can now query these documents</li>
                      <li>• Your data remains private and is not shared</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer - Fixed at bottom */}
          <div className="p-6 border-t border-neutral-200 flex justify-between flex-shrink-0 bg-neutral-50">
            <button
              onClick={() => setUploadedFiles([])}
              disabled={uploadedFiles.length === 0}
              className={cn(
                "px-4 py-2 rounded-lg transition-colors",
                uploadedFiles.length === 0
                  ? "text-neutral-400 cursor-not-allowed"
                  : "text-neutral-700 hover:bg-neutral-200"
              )}
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}