import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="flex items-center gap-3"
    >
      {/* Avatar */}
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-soft relative">
        <Sparkles className="w-5 h-5 text-white" />
        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success-500 border-2 border-white rounded-full" />
      </div>

      {/* Thinking bubble */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass border border-neutral-200/50 rounded-2xl px-5 py-4 shadow-soft"
      >
        <div className="flex items-center gap-3">
          {/* Animated dots */}
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-primary-500 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 text-primary-600 animate-spin" />
            <span className="text-sm text-neutral-700 font-medium">
              AI agents analyzing...
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}