import { useEffect,useState } from "react";
import { Paper, Box, Avatar, Typography, Chip, Stack, Grid, TextField,IconButton, MenuItem, Select, FormControl,InputAdornment } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { motion } from "framer-motion";
import styles from "./CustomerInfo.module.css";
import { InfoField } from "./InfoField";
import StatusBadge from "@/components/common/StatusBadge";


const formatDate = (iso) => {
    if (!iso) return "N/A";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-US", { month: "short" });
    return `${day} ${month} ${d.getFullYear()}`;
};

const formatDateTime = (iso) => {
    if (!iso) return "N/A";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${formatDate(iso)}, ${hours}:${minutes}`;
};

const CustomerInfo = ({ customer, isEditing, formData, onFormChange }) => {

    const [showAadhaar, setShowAadhaar] = useState(false);

    const toggleAadhaarVisibility = () => {
        setShowAadhaar((prev) => !prev);
    };

    // Format the full 12 digits into 4-digit chunks if available
    const formatFullAadhaar = (id) => {
        return id.replace(/(\d{4})/g, '$1 ').trim();
    };

    const getAadhaarDisplayValue = () => {
        if (!customer?.aadhaarId) return "[Aadhaar Redacted]";

        return showAadhaar
            ? `${customer.aadhaarId}`
            : `•••• •••• ${customer.aadhaarId.slice(-4)}`;
    };
    useEffect(() => {
        if (customer && onFormChange) {
            onFormChange({
                email: customer.email || "",
                phoneNumber: customer.phoneNumber || "",
                occupation: customer.occupation || "",
                gender: customer.gender || "",
                maritalStatus: customer.maritalStatus || "",
            });
        }
    }, [customer]);

    if (!customer) return null;

    const isKycVerified = Boolean(customer?.kycFilePath);

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        >
            <Paper className={styles.card} data-testid="customer-header-card" elevation={0}>
                <Grid container spacing={3} alignItems="center">
                    {/* Left: Avatar & Identity Header */}
                    <Grid size={{ xs: 12, md: 4.5 }}>
                        <Stack direction="row" spacing={2.5} alignItems="center">
                            <Box className={styles.avatarWrap}>
                                <Avatar src={customer?.avatarUrl} className={styles.avatar}>
                                    {customer?.firstName?.[0]?.toUpperCase()}
                                </Avatar>
                            </Box>

                            <Box className={styles.identity}>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <Typography variant="h5" className={styles.name}>
                                        {customer?.firstName} {customer?.lastName}
                                    </Typography>
                                    <StatusBadge value={customer?.status} />
                                </Stack>

                                <Typography className={styles.subLabel}>Customer ID</Typography>
                                <Typography className={styles.custId} data-testid="customer-code">
                                    {customer?.customerCode || "N/A"}
                                </Typography>

                                <Stack direction="row" spacing={3} className={styles.metaRow}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <EventNoteOutlinedIcon className={styles.metaIcon} />
                                        <Box>
                                            <Typography className={styles.metaLabel}>Customer Since</Typography>
                                            <Typography className={styles.metaValue}>{formatDate(customer?.createdAt)}</Typography>
                                        </Box>
                                    </Stack>

                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <LoginOutlinedIcon className={styles.metaIcon} />
                                        <Box>
                                            <Typography className={styles.metaLabel}>Last Login</Typography>
                                            <Typography className={styles.metaValue}>{formatDateTime(customer?.lastLoginAt)}</Typography>
                                        </Box>
                                    </Stack>
                                </Stack>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Middle: Personal Details Grid */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Grid container spacing={2}>
                            <Grid size={6}>
                                <InfoField
                                    icon={EmailOutlinedIcon}
                                    label="Email"
                                    name="email"
                                    value={formData?.email}
                                    isEditing={isEditing}
                                    onChange={onFormChange}
                                />
                            </Grid>
                            <Grid size={6}>
                                <InfoField
                                    icon={PhoneOutlinedIcon}
                                    label="Phone"
                                    name="phoneNumber"
                                    value={formData?.phoneNumber}
                                    isEditing={isEditing}
                                    onChange={onFormChange}
                                />
                            </Grid>
                            <Grid size={6}>
                                <InfoField
                                    icon={BadgeOutlinedIcon}
                                    label="Aadhaar"
                                    value={getAadhaarDisplayValue()}
                                    isEditing={false}
                                    onClick={toggleAadhaarVisibility}
                                    
                                />
                            </Grid>
                            <Grid size={6}>
                                <InfoField icon={CakeOutlinedIcon} label="Date of Birth" value={formatDate(customer?.dateOfBirth)} isEditing={false} />
                            </Grid>
                            <Grid size={6}>
                                <InfoField
                                    icon={WorkOutlineOutlinedIcon}
                                    label="Occupation"
                                    name="occupation"
                                    value={formData?.occupation}
                                    isEditing={isEditing}
                                    onChange={onFormChange}
                                />
                            </Grid>
                            <Grid size={6}>
                                <InfoField
                                    icon={WcOutlinedIcon}
                                    label="Gender"
                                    name="gender"
                                    value={formData?.gender}
                                    isEditing={isEditing}
                                    onChange={onFormChange}
                                    options={["Male", "Female", "Other"]}
                                />
                            </Grid>
                            <Grid size={6}>
                                <InfoField
                                    icon={FavoriteBorderOutlinedIcon}
                                    label="Marital Status"
                                    name="maritalStatus"
                                    value={formData?.maritalStatus}
                                    isEditing={isEditing}
                                    onChange={onFormChange}
                                    options={["Single", "Married", "Divorced", "Widowed"]}
                                />
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Right: Branch & Verification Info */}
                    <Grid size={{ xs: 12, md: 2.5 }}>
                        <Stack spacing={2}>
                            <InfoField icon={ApartmentOutlinedIcon} label="Branch" value={customer?.branch || "Main Branch, Bengaluru"} isEditing={false} />
                            <Stack direction="row" alignItems="center" spacing={1.5} className={styles.infoRow}>
                                <Box className={styles.iconWrap}>
                                    <VerifiedOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                                </Box>
                                <Box className={styles.infoText}>
                                    <Typography className={styles.label}>KYC Status</Typography>
                                    <Chip
                                        label={isKycVerified ? "Verified" : "Not verified"}
                                        size="small"
                                        className={isKycVerified ? styles.verifiedChip : styles.unverifiedChip}
                                    />
                                </Box>
                            </Stack>
                        </Stack>
                    </Grid>
                </Grid>
            </Paper>
        </motion.div>
    );
};

export default CustomerInfo;