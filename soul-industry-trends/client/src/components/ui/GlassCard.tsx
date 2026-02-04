import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  delay?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  hoverEffect = false,
  delay = 0,
  ...props 
}) => {
  // Filter out event handlers that might conflict with motion.div
  const { onDrag, onDragStart, onDragEnd, onAnimationStart, ...validProps } = props as any;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={cn(
        "glass-card rounded-2xl p-6 md:p-8",
        hoverEffect && "glass-card-hover cursor-pointer",
        className
      )}
      {...validProps}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
