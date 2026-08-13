import { motion } from "framer-motion";

const variants = {
  up: { hidden: { opacity: 0, y: 42 }, show: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
};

/** Reusable scroll-reveal wrapper used across home sections. */
export const Reveal = ({
  children,
  variant = "up",
  delay = 0,
  once = true,
  as = "div",
  ...rest
}) => {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
      variants={variants[variant]}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export const RevealStagger = ({ children, delayStep = 0.1, ...rest }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
    transition={{ staggerChildren: delayStep }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const staggerItem = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } },
};

export default Reveal;
