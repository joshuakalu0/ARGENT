'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

type AnimatedTextProps = {
  text: string;
  as?: React.ElementType;
  className?: string;
};

const sentenceVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
        ease: [0.22, 1, 0.36, 1],
        duration: 1
    }
  },
};

export const AnimatedText = ({ text, as: Tag = 'h1', className }: AnimatedTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <Tag className={cn('font-headline', className)} ref={ref}>
      <motion.span
        variants={sentenceVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        aria-label={text}
      >
        {text.split('').map((char, index) => (
          <motion.span
            key={char + '-' + index}
            variants={letterVariants}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
};
