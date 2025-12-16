import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';

export default function MessageBubble({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
        isUser 
          ? 'bg-accent text-white' 
          : 'bg-primary text-white'
      }`}>
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <Sparkles className="w-4 h-4" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-3xl ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-accent text-white'
            : 'bg-white shadow-soft border border-neutral-200 text-neutral-900'
        }`}>
          <p className="text-sm leading-relaxed">{message.text}</p>
        </div>
        
        {!isUser && message.timestamp && (
          <span className="text-xs text-neutral-500 px-1">
            {message.timestamp}
          </span>
        )}
      </div>
    </motion.div>
  );
}