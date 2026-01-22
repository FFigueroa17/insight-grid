import type { MotionProps } from 'motion/react';

/**
 * Animation configurations for dashboard canvas transitions
 */

export const containerAnimation: MotionProps = {
  initial: {
    opacity: 0,
    transform: 'translateY(12px)',
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    transform: 'translateY(0px)',
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    transform: 'translateY(-12px)',
    filter: 'blur(4px)',
  },
  transition: {
    duration: 0.2,
    ease: [0.215, 0.61, 0.355, 1],
  },
};

export const widgetItemAnimation: MotionProps = {
  initial: {
    opacity: 0,
    transform: 'translateY(12px)',
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    transform: 'translateY(0px)',
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    transform: 'translateY(-12px)',
    filter: 'blur(4px)',
  },
  transition: {
    type: 'spring',
    stiffness: 320,
    damping: 28,
  },
};
