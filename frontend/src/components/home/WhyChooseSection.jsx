import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import styles from "./WhyChooseSection.module.css";

const reasons = [
  { title: "Secure & Reliable", desc: "Protected authentication and safeguarded data keep every customer's banking dependable and trustworthy." },
  { title: "Truly Digital Banking", desc: "Register, verify, save, borrow and transact — a complete banking experience that lives entirely online." },
  { title: "Fast Loan Processing", desc: "A streamlined application and manager-approval flow moves loans from request to disbursal quickly." },
  { title: "Easy Account Management", desc: "Manage savings and loan accounts, balances and profiles from one clear, intuitive interface." },
  { title: "Role-based System", desc: "Purpose-built customer and manager roles give everyone exactly the access they need — nothing more." },
  { title: "Modern Technology", desc: "Built on a modern React and Material UI stack for a fast, polished and dependable experience." },
  { title: "Responsive Interface", desc: "A seamless layout that adapts beautifully across desktop, laptop, tablet and mobile." },
  { title: "Professional Support", desc: "Guided workflows and clear communication support customers at every step of their journey." },
];

const WhyChooseSection = () => (
  <Box component="section" id="why-choose" className={styles.section}>
    <Container>
      <div className={styles.layout}>
        <div className={styles.sticky}>
          <Reveal>
            <Typography variant="overline" className={styles.kicker}>
              Why VTBank
            </Typography>
            <Typography variant="h2" className={styles.title}>
              A banking platform people actually trust
            </Typography>
            <Typography className={styles.lead}>
              VTBank brings together security, speed and simplicity into one
              modern digital banking experience — for customers and managers.
            </Typography>
          </Reveal>
        </div>

        <div className={styles.list}>
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className={styles.item}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
              data-testid={`why-item-${i + 1}`}
            >
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <Typography variant="h6" className={styles.itemTitle}>
                  {r.title}
                </Typography>
                <Typography className={styles.itemDesc}>{r.desc}</Typography>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  </Box>
);

export default WhyChooseSection;
