
'use client';
import { motion } from 'framer-motion';

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.2,
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: [0.22, 1, 0.36, 1],
      duration: 1,
    },
  },
};

const icon = {
    hidden: { opacity: 0, scale: 0.5},
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delay: 0.8,
            duration: 0.5,
            ease: "easeOut",
        }
    }
}

const slideUp = {
  initial: {
    y: 0,
  },
  exit: {
    y: '-100vh',
    transition: {
      duration: 1,
      ease: [0.76, 0, 0.24, 1],
    }
  }
}

export const PageLoader = () => {
  const logoText = "ARGENT";

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[101] flex items-center justify-center bg-background"
      onAnimationStart={() => document.body.classList.add('overflow-hidden')}
      onAnimationComplete={(definition) => {
        if (definition === 'exit') {
            document.body.classList.remove('overflow-hidden')
        }
      }}
    >
        <div className="flex items-center gap-2">
            <motion.div
                variants={icon}
                initial="hidden"
                animate="visible"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-label="Argent Diamond"
                    >
                    <path d="M12 2L2 8.5L12 22L22 8.5L12 2Z" />
                    <path d="M2 8.5L12 15L22 8.5" />
                    <path d="M12 2V22" />
                </svg>
            </motion.div>
             <motion.div
                className="font-headline text-3xl font-semibold tracking-widest"
                aria-label={logoText}
                variants={sentence}
                initial="hidden"
                animate="visible"
            >
                {logoText.split("").map((char, index) => (
                <motion.span key={char + "-" + index} variants={letter}>
                    {char}
                </motion.span>
                ))}
            </motion.div>
        </div>
    </motion.div>
  );
};
