import { Box, Container, Typography, Link, IconButton } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import styles from "./Footer.module.css";

const quickLinks = ["Home", "About VTBank", "Features", "Security", "Contact"];
const serviceLinks = [
  "Savings Account",
  "Loan Account",
  "Fund Transfer",
  "KYC Verification",
  "Transaction History",
];

const Footer = () => (
  <Box component="footer" id="footer" className={styles.footer}>
    <Container>
      <Box className={styles.grid}>
        <Box className={styles.brandCol}>
          <Box className={styles.logo}>
            <span className={styles.logoMark}>
              <AccountBalanceIcon fontSize="small" />
            </span>
            <span className={styles.logoText}>
              VT<span className={styles.logoAccent}>Bank</span>
            </span>
          </Box>
          <Typography className={styles.brandText}>
            A modern digital banking platform delivering secure registration,
            savings and loan management, KYC verification and transaction
            services — built for a fully digital banking experience.
          </Typography>
          <Box className={styles.socials}>
            {[FacebookIcon, TwitterIcon, LinkedInIcon, InstagramIcon].map(
              (Icon, i) => (
                <IconButton
                  key={i}
                  className={styles.social}
                  aria-label={`VTBank social ${i + 1}`}
                >
                  <Icon fontSize="small" />
                </IconButton>
              )
            )}
          </Box>
        </Box>

        <Box className={styles.col}>
          <Typography className={styles.colTitle}>Quick Links</Typography>
          {quickLinks.map((l) => (
            <Link key={l} href="#hero" className={styles.link}>
              {l}
            </Link>
          ))}
        </Box>

        <Box className={styles.col}>
          <Typography className={styles.colTitle}>Services</Typography>
          {serviceLinks.map((l) => (
            <Link key={l} href="#services" className={styles.link}>
              {l}
            </Link>
          ))}
        </Box>

        <Box className={styles.col}>
          <Typography className={styles.colTitle}>Contact</Typography>
          <Box className={styles.contactRow}>
            <EmailIcon fontSize="small" className={styles.contactIcon} />
            <span>support@vtbank.com</span>
          </Box>
          <Box className={styles.contactRow}>
            <PhoneIcon fontSize="small" className={styles.contactIcon} />
            <span>+91 1800 200 4000</span>
          </Box>
          <Box className={styles.contactRow}>
            <LocationOnIcon fontSize="small" className={styles.contactIcon} />
            <span>VTBank Tower, Financial District, Bengaluru 560103</span>
          </Box>
        </Box>
      </Box>

      <Box className={styles.bottom}>
        <Typography className={styles.copy}>
          © {new Date().getFullYear()} VTBank. All rights reserved.
        </Typography>
        <Box className={styles.legal}>
          <Link component={RouterLink} to="/" className={styles.link}>
            Privacy Policy
          </Link>
          <Link component={RouterLink} to="/" className={styles.link}>
            Terms of Service
          </Link>
        </Box>
      </Box>
    </Container>
  </Box>
);

export default Footer;
