/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Premium Easing Token: MasterClass + Apple style epic cinematic transition
export const EASE = [0.22, 1, 0.36, 1];

export const DURATIONS = {
  reveal: 0.6,
  hover: 0.25,
  zoom: 0.5,
  stagger: 0.08,
};

// motion/react animation variants
export const revealVariants = {
  hidden: {
    opacity: 0,
    y: 16
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.reveal,
      ease: EASE
    }
  }
};

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: DURATIONS.stagger
    }
  }
};

export const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE
    }
  }
};
