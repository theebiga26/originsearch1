import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

interface AccordionProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

export const Accordion: React.FC<AccordionProps> = ({ item, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-200 py-4 last:border-none">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/20 rounded-md transition-colors"
        aria-expanded={isOpen}
        aria-controls={`faq-content-${item.id}`}
        id={`faq-btn-${item.id}`}
      >
        <span className="font-display font-bold text-gray-950 text-sm md:text-base leading-snug tracking-tight hover:text-forest transition-colors">
          {item.question}
        </span>
        <div className={`ml-4 w-7 h-7 rounded-full bg-forest/5 flex items-center justify-center text-forest transition-all duration-300 ${isOpen ? 'bg-forest text-lime rotate-180' : 'hover:bg-forest hover:text-white'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-content-${item.id}`}
            role="region"
            aria-labelledby={`faq-btn-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-4 pr-10 text-xs md:text-sm text-gray-600 leading-relaxed font-sans">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
