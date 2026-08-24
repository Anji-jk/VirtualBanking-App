import { Paper, Box, Typography, IconButton, Stack, Divider } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import { motion } from "framer-motion";
import styles from "./AddressCard.module.css";

const AddressCard = ({ customer }) => {
    const formatAddressMultiLine = (customer) => {
        if (!customer) return "N/A";

        // Filter out any undefined, null, or empty string values
        const line1 = customer.address;
        const line2 = [customer.city, customer.state, customer.postalCode]
            .filter(Boolean)
            .join(", ");
        const line3 = customer.country;

        return [line1, line2, line3].filter(Boolean).join("\n");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.2, 0.7, 0.2, 1] }}
        >
            <Paper className={styles.card} data-testid="address-card">
                <Box className={styles.header}>
                    <Stack direction="row" spacing={1.2} alignItems="center">
                        <Box className={styles.iconWrap}>
                            <LocationOnOutlinedIcon fontSize="small" />
                        </Box>
                        <Typography variant="h6" className={styles.title}>
                            Address Information
                        </Typography>
                    </Stack>
                    <IconButton size="small" className={styles.moreBtn} data-testid="address-more">
                        <MoreHorizRoundedIcon />
                    </IconButton>
                </Box>

                <Box className={styles.section}>
                    <Typography className={styles.label}>Permanent Address</Typography>
                    <Typography className={styles.value}>{formatAddressMultiLine(customer)}</Typography>
                </Box>

                <Divider className={styles.divider} />

                <Box className={styles.section}>
                    <Typography className={styles.label}>Current Address</Typography>
                    <Typography className={styles.value}>{formatAddressMultiLine(customer)}</Typography>
                </Box>
            </Paper>
        </motion.div>
    );
}

export default AddressCard;
