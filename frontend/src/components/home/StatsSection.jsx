import { useEffect, useRef, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import { useInView } from "framer-motion";
import GroupsIcon from "@mui/icons-material/Groups";
import SavingsIcon from "@mui/icons-material/Savings";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import ApartmentIcon from "@mui/icons-material/Apartment";
import styles from "./StatsSection.module.css";

const stats = [
  { icon: <GroupsIcon />, value: 250000, suffix: "+", label: "Customers" },
  { icon: <SavingsIcon />, value: 180000, suffix: "+", label: "Savings Accounts" },
  { icon: <AccountBalanceWalletIcon />, value: 64000, suffix: "+", label: "Loan Accounts" },
  { icon: <SwapHorizIcon />, value: 9, suffix: "M+", label: "Transactions" },
  { icon: <ApartmentIcon />, value: 320, suffix: "+", label: "Branches Served" },
];

const format = (n) =>
  n >= 1000 ? Math.round(n).toLocaleString("en-IN") : Math.round(n).toString();

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {format(display)}
      {suffix}
    </span>
  );
};

const StatsSection = () => (
  <Box component="section" className={styles.section}>
    <div className={styles.glow} aria-hidden />
    <Container>
      <div className={styles.band}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat} data-testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}>
            <span className={styles.icon}>{s.icon}</span>
            <Typography variant="h3" className={styles.value}>
              <Counter value={s.value} suffix={s.suffix} />
            </Typography>
            <Typography className={styles.label}>{s.label}</Typography>
          </div>
        ))}
      </div>
    </Container>
  </Box>
);

export default StatsSection;
