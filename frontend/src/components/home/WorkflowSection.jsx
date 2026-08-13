import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import SavingsIcon from "@mui/icons-material/Savings";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import { Reveal } from "./Reveal";
import styles from "./WorkflowSection.module.css";

const steps = [
  { icon: <PersonAddAlt1Icon />, title: "Customer Registration", desc: "A new customer signs up and creates their secure VTBank profile." },
  { icon: <UploadFileIcon />, title: "KYC Upload", desc: "Identity documents are submitted through the digital KYC workflow." },
  { icon: <FactCheckIcon />, title: "Manager Verification", desc: "A manager reviews and verifies the customer's KYC details." },
  { icon: <SavingsIcon />, title: "Savings Account Creation", desc: "Once verified, a savings account is created and activated." },
  { icon: <RequestQuoteIcon />, title: "Loan Application", desc: "The customer applies for a loan directly from their dashboard." },
  { icon: <ThumbUpAltIcon />, title: "Loan Approval", desc: "The manager reviews and approves the loan request." },
  { icon: <AccountBalanceWalletIcon />, title: "Loan Account Creation", desc: "An approved loan is opened with its EMI schedule in place." },
  { icon: <PhoneIphoneIcon />, title: "Digital Banking Services", desc: "The customer enjoys full digital banking — transfers, tracking and more." },
];

const WorkflowSection = () => (
  <Box component="section" className={styles.section}>
    <Container>
      <Reveal className={styles.head}>
        <Typography variant="overline" className={styles.kicker}>
          How it works
        </Typography>
        <Typography variant="h2" className={styles.title}>
          The VTBank journey, end to end
        </Typography>
        <Typography className={styles.lead}>
          From first registration to full digital banking, every step is
          secure, guided and transparent.
        </Typography>
      </Reveal>

      <div className={styles.timeline}>
        <span className={styles.spine} aria-hidden />
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            className={`${styles.row} ${i % 2 ? styles.right : styles.left}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className={styles.node}>
              <span className={styles.nodeIcon}>{s.icon}</span>
            </div>
            <div className={styles.card}>
              <span className={styles.chapter}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <Typography variant="h6" className={styles.cardTitle}>
                  {s.title}
                </Typography>
                <Typography className={styles.cardDesc}>{s.desc}</Typography>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Box>
);

export default WorkflowSection;
