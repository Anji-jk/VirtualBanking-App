import { Box, Container, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Reveal } from "./Reveal";
import SavingsIcon from "@mui/icons-material/Savings";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import styles from "./SavingsLoanSection.module.css";

const panels = [
  {
    tag: "Savings",
    icon: <SavingsIcon />,
    title: "Savings Accounts built for everyday banking",
    desc: "Open a savings account after quick KYC verification and manage your money with clarity — balances, deposits and transactions, all in real time.",
    points: [
      "Instant account creation after KYC approval",
      "Real-time balance and transaction history",
      "Secure fund transfers between accounts",
    ],
    cta: "Open Account",
    to: "/register",
    variant: "light",
  },
  {
    tag: "Loans",
    icon: <RequestQuoteIcon />,
    title: "Loan Services with fast, transparent approval",
    desc: "Apply for a loan in minutes and track it from application to manager approval and disbursal, with clear EMI schedules for confident repayment.",
    points: [
      "Simple digital loan application",
      "Manager-verified approval workflow",
      "Structured EMI management and tracking",
    ],
    cta: "Apply Loan",
    to: "/login",
    variant: "dark",
  },
];

const SavingsLoanSection = () => (
  <Box component="section" className={styles.section}>
    <Container>
      <div className={styles.grid}>
        {panels.map((p, i) => (
          <Reveal key={p.tag} delay={i * 0.1}>
            <div
              className={`${styles.panel} ${p.variant === "dark" ? styles.dark : styles.light}`}
              data-testid={`savingsloan-panel-${p.tag.toLowerCase()}`}
            >
              <div className={styles.panelTop}>
                <span className={styles.icon}>{p.icon}</span>
                <span className={styles.tag}>
                  <CurrencyRupeeIcon fontSize="inherit" /> {p.tag}
                </span>
              </div>
              <Typography variant="h4" className={styles.panelTitle}>
                {p.title}
              </Typography>
              <Typography className={styles.panelDesc}>{p.desc}</Typography>
              <ul className={styles.points}>
                {p.points.map((pt) => (
                  <li key={pt}>
                    <CheckCircleIcon fontSize="small" className={styles.check} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Button
                component={RouterLink}
                to={p.to}
                variant={p.variant === "dark" ? "contained" : "outlined"}
                color={p.variant === "dark" ? "secondary" : "primary"}
                endIcon={<ArrowForwardIcon />}
                className={styles.cta}
                data-testid={`savingsloan-cta-${p.tag.toLowerCase()}`}
              >
                {p.cta}
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  </Box>
);

export default SavingsLoanSection;
