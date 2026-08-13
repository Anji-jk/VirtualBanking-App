import { useRef } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Button, Chip } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SavingsIcon from "@mui/icons-material/Savings";
import PaymentsIcon from "@mui/icons-material/Payments";
import SecurityIcon from "@mui/icons-material/Security";
import BoltIcon from "@mui/icons-material/Bolt";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import styles from "./HeroSection.module.css";

import cardsStack from '@/assets/cards-stack.jpeg';

// const HERO_IMG =
//   "https://static.prod-images.emergentagent.com/jobs/455dadc2-5ae1-4ae4-9692-7650f9673052/images/bea64e036ae2a2ab4a801a82a1c5546d8c4e4c1625f9ed695480e1c01864dd45.jpeg";

const headline = [
  "Banking, reimagined",
  "for the fully",
  "digital generation.",
];

const lineVariants = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const floatCards = [
  { icon: <SavingsIcon />, label: "Savings", cls: styles.fc1, d: 0 },
  { icon: <PaymentsIcon />, label: "Loan", cls: styles.fc2, d: 0.15 },
  { icon: <SecurityIcon />, label: "Security", cls: styles.fc3, d: 0.3 },
  { icon: <BoltIcon />, label: "Fast Banking", cls: styles.fc4, d: 0.45 },
];

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <Box component="section" id="hero" className={styles.hero} ref={ref}>
      <div className={styles.mesh} aria-hidden />
      <motion.div className={styles.blob} style={{ y: glowY }} aria-hidden />
      <div className={styles.grain} aria-hidden />

      <Container className={styles.inner}>
        <Box className={styles.left}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Chip
              icon={<VerifiedUserIcon />}
              label="Secure • KYC-verified • Digital-first"
              className={styles.eyebrow}
              variant="outlined"
              color="primary"
            />
          </motion.div>

          <h1 className={styles.headline} data-testid="hero-heading">
            {headline.map((line, i) => (
              <span className={styles.lineMask} key={i}>
                <motion.span
                  className={styles.line}
                  custom={i}
                  variants={lineVariants}
                  initial="hidden"
                  animate="show"
                >
                  {i === 2 ? (
                    <span className={styles.gradientText}>{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className={styles.sub}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            VTBank is a modern digital banking platform providing secure customer
            registration, savings account management, loan services, KYC
            verification, transaction management and complete digital banking —
            all in one intuitive experience.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              data-testid="hero-open-account-btn"
            >
              Open Account
            </Button>
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              color="primary"
              size="large"
              data-testid="hero-apply-loan-btn"
            >
              Apply Loan
            </Button>
          </motion.div>

          <motion.div
            className={styles.trust}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
          >
            <div>
              <strong>256-bit</strong>
              <span>Encrypted data</span>
            </div>
            <div>
              <strong>Digital</strong>
              <span>KYC in minutes</span>
            </div>
            <div>
              <strong>Role-based</strong>
              <span>Secure access</span>
            </div>
          </motion.div>
        </Box>

        <Box className={styles.right}>
          <motion.div
            className={styles.visualWrap}
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={cardsStack}
              alt="Floating VTBank digital banking cards"
              className={styles.heroImg}
              loading="eager"
            />
            {floatCards.map((c) => (
              <motion.div
                key={c.label}
                className={`${styles.floatCard} ${c.cls}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + c.d }}
              >
                <span className={styles.fcIcon}>{c.icon}</span>
                <span className={styles.fcLabel}>{c.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </Box>
      </Container>

      <div className={styles.marquee} aria-hidden>
        <div className={styles.marqueeTrack}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className={styles.marqueeGroup}>
              {[
                "Savings Accounts",
                "Loan Processing",
                "Fund Transfer",
                "KYC Verification",
                "EMI Management",
                "Transaction Tracking",
                "Manager Approval",
              ].map((t) => (
                <span key={t + k} className={styles.marqueeItem}>
                  {t} <em>✦</em>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </Box>
  );
};

export default HeroSection;
