import { Stack, Box, FormControl, MenuItem, Select, Icon, Typography, TextField } from "@mui/material";
import styles from "./CustomerInfo.module.css";

export const InfoField = ({ icon: Icon, label, name, value, isEditing, onChange, onClick, options = [], type = "text" }) => {
    return (
        <Stack direction="row" spacing={1.5} onClick={onClick} className={styles.infoRow} sx={{
            alignItems: "center",
            cursor: onClick ? "pointer" : "default"
        }} >
            <Box className={styles.iconWrap}>
                <Icon fontSize="small" sx={{ color: "#6b21a8" }} />
            </Box>
            <Box className={styles.infoText} sx={{ width: "100%" }}>
                <Typography className={styles.label}>{label}</Typography>
                {isEditing && name ? (
                    options.length > 0 ? (
                        <FormControl fullWidth size="small" variant="outlined">
                            <Select
                                name={name}
                                value={value || ""}
                                onChange={(e) => onChange({ [e.target.name]: e.target.value })}
                                sx={{ backgroundColor: "#fff", borderRadius: 1.5, fontSize: "0.875rem" }}
                            >
                                {options.map((opt) => (
                                    <MenuItem key={opt} value={opt}>
                                        {opt}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    ) : (
                        <TextField
                            name={name}
                            type={type}
                            value={value || ""}
                            onChange={(e) => onChange({ [e.target.name]: e.target.value })}
                            size="small"
                            fullWidth
                            variant="outlined"
                            sx={{ backgroundColor: "#fff", borderRadius: 1.5, fontSize: "0.875rem" }}
                        />
                    )
                ) : (
                    <Typography className={styles.value}>{value || "N/A"}</Typography>
                )}
            </Box>
        </Stack>
    );
};
