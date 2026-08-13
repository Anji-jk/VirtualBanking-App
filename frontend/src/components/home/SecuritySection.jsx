import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import LockPersonIcon from "@mui/icons-material/LockPerson";
import EnhancedEncryptionIcon from "@mui/icons-material/EnhancedEncryption";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import GppGoodIcon from "@mui/icons-material/GppGood";
import ShieldIcon from "@mui/icons-material/Shield";
import styles from "./SecuritySection.module.css";
import securityShield from '@/assets/securityShield.jpeg'

// const SECURITY_IMG =
//   "https://static.prod-images.emergentagent.com/jobs/455dadc2-5ae1-4ae4-9692-7650f9673052/images/deab0bbe4f659e8000d3909183e10858d0862ecb5f161d9846957217b1d114a6.jpeg";

const items = [
  { icon: <LockPersonIcon />, title: "Secure Authentication", desc: "Protected sign-in ensures only verified users access their accounts." },
  { icon: <EnhancedEncryptionIcon />, title: "Encrypted Data", desc: "Sensitive information is encrypted to keep customer data private." },
  { icon: <VerifiedUserIcon />, title: "KYC Verification", desc: "Identity is confirmed through a rigorous digital KYC process." },
  { icon: <GppGoodIcon />, title: "Protected Transactions", desc: "Every transaction is safeguarded and fully traceable." },
  { icon: <ShieldIcon />, title: "Safe Customer Information", desc: "Personal and banking details are stored and handled responsibly." },
];

const SecuritySection = () => (
  <Box component="section" className={styles.section}>
    <div className={styles.bgGlow} aria-hidden />
    <Container>
      <div className={styles.layout}>
        <Reveal variant="scale" className={styles.visual}>
          <div className={styles.frame}>
            <img src={securityShield} alt="VTBank security shield" loading="lazy" />
            <div className={styles.badge}>
              <ShieldIcon fontSize="small" />
              <div>
                <strong>Bank-grade</strong>
                <span>Security by design</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className={styles.content}>
          <Reveal>
            <Typography variant="overline" className={styles.kicker}>
              Security first
            </Typography>
            <Typography variant="h2" className={styles.title}>
              Your money and data, protected end to end
            </Typography>
            <Typography className={styles.lead}>
              Security is built into every layer of VTBank — from authentication
              and encryption to KYC and transaction protection.
            </Typography>
          </Reveal>

          <div className={styles.list}>
            {items.map((it, i) => (
              <motion.div
                key={it.title}
                className={styles.row}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-testid={`security-item-${i + 1}`}
              >
                <span className={styles.icon}>{it.icon}</span>
                <div>
                  <Typography variant="subtitle1" className={styles.rowTitle}>
                    {it.title}
                  </Typography>
                  <Typography className={styles.rowDesc}>{it.desc}</Typography>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </Box>
);

export default SecuritySection;
