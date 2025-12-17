import { motion } from 'framer-motion';
import { User, Sparkles, Clock } from 'lucide-react';
import { cn } from '../utils/cn';

export default function MessageBubble({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "flex gap-3 group",
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Enhanced Avatar */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={cn(
          "relative flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-soft",
          isUser 
            ? 'bg-gradient-to-br from-accent-400 to-accent-600' 
            : 'bg-gradient-to-br from-primary-500 to-primary-700'
        )}
      >
        {/* Glow effect */}
        <div className={cn(
          "absolute inset-0 rounded-xl blur-md opacity-50",
          isUser ? 'bg-accent-400' : 'bg-primary-500'
        )} />
        
        <div className="relative">
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : (
            <Sparkles className="w-5 h-5 text-white" />
          )}
        </div>
        
        {/* Online indicator for AI */}
        {!isUser && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success-500 border-2 border-white rounded-full" />
        )}
      </motion.div>

      {/* Message Content */}
      <div className={cn(
        "flex-1 max-w-3xl flex flex-col gap-2",
        isUser ? 'items-end' : 'items-start'
      )}>
        {/* Message bubble */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className={cn(
            "px-5 py-3.5 rounded-2xl shadow-soft relative overflow-hidden",
            "transition-all duration-200",
            isUser
              ? 'bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-glow-accent'
              : 'bg-white border border-neutral-200 text-neutral-900 hover:shadow-medium'
          )}
        >
          {/* Subtle background pattern for AI messages */}
          {!isUser && (
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-transparent" />
            </div>
          )}
          
          <p className="text-sm leading-relaxed relative z-10">
            {message.text}
          </p>
        </motion.div>
        
        {/* Timestamp with icon */}
        {message.timestamp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-1.5 px-2"
          >
            <Clock className="w-3 h-3 text-neutral-400" />
            <span className="text-xs text-neutral-500 font-medium">
              {message.timestamp}
            </span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}