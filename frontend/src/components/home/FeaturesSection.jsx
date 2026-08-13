import { Box, Container, Typography } from "@mui/material";
import LockPersonIcon from "@mui/icons-material/LockPerson";
import BadgeIcon from "@mui/icons-material/Badge";
import SavingsIcon from "@mui/icons-material/Savings";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ApprovalIcon from "@mui/icons-material/Approval";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import TimelineIcon from "@mui/icons-material/Timeline";
import DevicesIcon from "@mui/icons-material/Devices";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { motion } from "framer-motion";
import styles from "./FeaturesSection.module.css";

const features = [
  { icon: <LockPersonIcon />, title: "Secure Authentication", desc: "Protected sign-in keeps every customer and manager account safe from unauthorized access." },
  { icon: <BadgeIcon />, title: "Digital KYC", desc: "Upload identity documents and complete verification entirely online — no branch visit needed." },
  { icon: <SavingsIcon />, title: "Savings Account Management", desc: "Create, view and manage savings accounts with clear balances and activity." },
  { icon: <RequestQuoteIcon />, title: "Loan Processing", desc: "Submit loan applications and track them through approval to disbursal." },
  { icon: <CalendarMonthIcon />, title: "EMI Management", desc: "View structured EMI schedules and stay on top of every loan repayment." },
  { icon: <ApprovalIcon />, title: "Manager Approval Workflow", desc: "Managers review and approve KYC, accounts and loan requests in a controlled flow." },
  { icon: <ManageAccountsIcon />, title: "Customer Profile Management", desc: "Maintain accurate personal and banking details from a single profile." },
  { icon: <TimelineIcon />, title: "Transaction Tracking", desc: "Follow every transaction with detailed, transparent history and status." },
  { icon: <DevicesIcon />, title: "Responsive Experience", desc: "A seamless banking interface that adapts to desktop, tablet and mobile." },
  { icon: <AdminPanelSettingsIcon />, title: "Role-based Access", desc: "Distinct customer and manager roles ensure the right access for every user." },
];

const FeaturesSection = () => (
  <Box component="section" id="features" className={styles.section}>
    <Container>
      <Reveal className={styles.head}>
        <Typography variant="overline" className={styles.kicker}>
          Platform capabilities
        </Typography>
        <Typography variant="h2" className={styles.title}>
          Powerful features, thoughtfully engineered
        </Typography>
        <Typography className={styles.lead}>
          Every feature in VTBank is built around security, clarity and a smooth
          digital banking journey for customers and managers alike.
        </Typography>
      </Reveal>

      <RevealStagger className={styles.grid} delayStep={0.07}>
        {features.map((f) => (
          <motion.div key={f.title} variants={staggerItem}>
            <div className={styles.card} data-testid={`feature-card-${f.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <span className={styles.icon}>{f.icon}</span>
              <div>
                <Typography variant="h6" className={styles.cardTitle}>
                  {f.title}
                </Typography>
                <Typography className={styles.cardDesc}>{f.desc}</Typography>
              </div>
            </div>
          </motion.div>
        ))}
      </RevealStagger>
    </Container>
  </Box>
);

export default FeaturesSection;
