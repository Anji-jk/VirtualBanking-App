import { Box, Container, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Reveal } from "./Reveal";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import styles from "./CTASection.module.css";

const CTASection = () => (
  <Box component="section" className={styles.section}>
    <Container>
      <Reveal variant="scale">
        <div className={styles.banner} data-testid="cta-banner">
          <div className={styles.mesh} aria-hidden />
          <div className={styles.grain} aria-hidden />
          <Typography variant="overline" className={styles.kicker}>
            Get started today
          </Typography>
          <Typography variant="h2" className={styles.title}>
            Start Your Digital Banking Journey with VTBank
          </Typography>
          <Typography className={styles.sub}>
            Register in minutes, complete your KYC and unlock secure savings,
            loans and transactions — all in one modern platform.
          </Typography>
          <div className={styles.actions}>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              className={styles.registerBtn}
              data-testid="cta-register-btn"
            >
              Register
            </Button>
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              size="large"
              className={styles.loginBtn}
              data-testid="cta-login-btn"
            >
              Login
            </Button>
          </div>
        </div>
      </Reveal>
    </Container>
  </Box>
);

export default CTASection;
