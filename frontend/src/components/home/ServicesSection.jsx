import { Box, Container, Typography } from "@mui/material";
import SavingsIcon from "@mui/icons-material/Savings";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import PaymentsIcon from "@mui/icons-material/Payments";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import AssessmentIcon from "@mui/icons-material/Assessment";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { motion } from "framer-motion";
import styles from "./ServicesSection.module.css";

const services = [
  { icon: <SavingsIcon />, title: "Savings Account", desc: "Open and manage secure savings accounts with real-time balance and interest tracking." },
  { icon: <AccountBalanceWalletIcon />, title: "Loan Account", desc: "Apply for loans and manage active loan accounts with structured EMI schedules." },
  { icon: <PaymentsIcon />, title: "Fund Transfer", desc: "Move money securely between accounts with instant, trackable digital transfers." },
  { icon: <ReceiptLongIcon />, title: "Transaction History", desc: "Access a complete, searchable record of every credit, debit and transfer." },
  { icon: <PersonAddAlt1Icon />, title: "Customer Registration", desc: "Fast, secure onboarding that gets new customers banking within minutes." },
  { icon: <VerifiedUserIcon />, title: "KYC Verification", desc: "Upload and verify identity documents through a fully digital KYC workflow." },
  { icon: <FactCheckIcon />, title: "Manager Approval", desc: "Role-based approval flow where managers verify KYC, accounts and loan requests." },
  { icon: <AssessmentIcon />, title: "Reports", desc: "Clear reporting on accounts, loans and transactions for confident decisions." },
];

const ServicesSection = () => (
  <Box component="section" id="services" className={styles.section}>
    <Container>
      <Reveal className={styles.head}>
        <Typography variant="overline" className={styles.kicker}>
          What we offer
        </Typography>
        <Typography variant="h2" className={styles.title}>
          Everything you need to bank digitally
        </Typography>
        <Typography className={styles.lead}>
          A complete suite of core banking services — from onboarding and KYC to
          savings, loans and transactions — unified in one secure platform.
        </Typography>
      </Reveal>

      <RevealStagger className={styles.grid}>
        {services.map((s) => (
          <motion.div key={s.title} variants={staggerItem}>
            <div className={styles.card} data-testid={`service-card-${s.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <span className={styles.icon}>{s.icon}</span>
              <Typography variant="h6" className={styles.cardTitle}>
                {s.title}
              </Typography>
              <Typography className={styles.cardDesc}>{s.desc}</Typography>
              <span className={styles.corner} aria-hidden />
            </div>
          </motion.div>
        ))}
      </RevealStagger>
    </Container>
  </Box>
);

export default ServicesSection;
