import { Box, Container, Typography, Avatar } from "@mui/material";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";
import styles from "./TestimonialsSection.module.css";

const testimonials = [
  {
    quote:
      "Opening my savings account was effortless. The digital KYC took minutes and I was banking the same day. VTBank feels genuinely modern.",
    name: "Ananya Sharma",
    role: "Savings Account Holder",
    initials: "AS",
  },
  {
    quote:
      "The loan application and approval flow was transparent from start to finish. I could track every step and my EMI schedule was crystal clear.",
    name: "Rahul Verma",
    role: "Loan Customer",
    initials: "RV",
  },
  {
    quote:
      "As a branch manager, the approval workflow makes verifying KYC and loan requests simple and organised. Role-based access keeps everything secure.",
    name: "Priya Nair",
    role: "Branch Manager",
    initials: "PN",
  },
];

const TestimonialsSection = () => (
  <Box component="section" className={styles.section}>
    <Container>
      <Reveal className={styles.head}>
        <Typography variant="overline" className={styles.kicker}>
          Trusted by customers
        </Typography>
        <Typography variant="h2" className={styles.title}>
          What people say about VTBank
        </Typography>
      </Reveal>

      <div className={styles.grid}>
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            className={styles.card}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            data-testid={`testimonial-${i + 1}`}
          >
            <FormatQuoteIcon className={styles.quoteIcon} />
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, s) => (
                <StarIcon key={s} fontSize="small" />
              ))}
            </div>
            <Typography className={styles.quote}>{t.quote}</Typography>
            <div className={styles.person}>
              <Avatar className={styles.avatar}>{t.initials}</Avatar>
              <div>
                <Typography className={styles.name}>{t.name}</Typography>
                <Typography className={styles.role}>{t.role}</Typography>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Box>
);

export default TestimonialsSection;
