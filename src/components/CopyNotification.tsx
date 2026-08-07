import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CopyNotificationProps {
  message: string | null;
}

export const CopyNotification: React.FC<CopyNotificationProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-neutral-950 font-bold px-5 py-3.5 rounded-xl shadow-[0_0_25px_rgba(234,179,8,0.5)] border border-yellow-200/50"
        >
          <Sparkles className="w-5 h-5 text-neutral-950 animate-pulse" />
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-neutral-900" />
            <span className="text-sm md:text-base">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
