import { useState } from "react";
import {
    TableRow,
    TableCell,
    Box,
    Typography,
    Stack,
    Avatar,
    Badge,
    Chip,
    IconButton,
    Tooltip,
} from "@mui/material";
import {
    SavingsOutlined,
    AccountBalanceOutlined,
    VisibilityOutlined,
    EditOutlined,
    AcUnitOutlined,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import ConfirmFreezeModal from "./ConfirmFreezeModal";
import styles from "./CustomerRow.module.css";

const MotionTableRow = motion(TableRow);

const statusColorMap = {
    active: "#22C55E",
    restricted: "#F59E0B",
    suspended: "#EF4444",
};

const formatDate = (iso) => {
    const d = new Date(iso);
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-US", { month: "short" });
    return `${day} ${month} ${d.getFullYear()}`;
};

const CustomerRow = ({ customer, onViewCustomer, onFreezeCustomer }) => {
    const dotColor = statusColorMap[customer.status] || "#22C55E";
    const [freezeModalState, setFreezeModalState] = useState({
        open: false,
        customerData: null,
    });

    // Open Modal on icon click
    const handleOpenFreezeModal = (cust) => {
        setFreezeModalState({
            open: true,
            customerData: cust,
        });
    };

    // Close Modal
    const handleCloseFreezeModal = () => {
        setFreezeModalState({
            open: false,
            customerData: null,
        });
    };

    // Confirm Freeze action
    const handleConfirmFreeze = () => {
        const targetId = freezeModalState.customerData?.id;
        if (targetId) {
            onFreezeCustomer(targetId);
        }
        handleCloseFreezeModal();
    };

    return (
        <>
            <MotionTableRow
                className={styles.row}
                data-testid={`customer-row-${customer.customerId}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <TableCell className={styles.cell}>
                    <Stack direction="row" spacing={1.5} alignItems="center" className={styles.customer}>
                        <Box className={styles.avatarWrap}>
                            <Badge
                                overlap="circular"
                                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                variant="dot"
                                sx={{
                                    "& .MuiBadge-badge": {
                                        backgroundColor: dotColor,
                                        color: dotColor,
                                        boxShadow: `0 0 0 2px #FFFFFF`,
                                    },
                                }}
                            >
                                <Avatar
                                    alt={customer.customerName}
                                    className={styles.avatar}
                                />
                            </Badge>
                        </Box>
                        <Typography component="span" className={styles.name}>
                            {customer.customerName}
                        </Typography>
                    </Stack>
                </TableCell>

                <TableCell className={styles.cell}>
                    <Typography component="span" className={styles.customerId}>
                        {customer.customerCode}
                    </Typography>
                </TableCell>

                <TableCell className={styles.cell}>
                    <Typography component="span" className={styles.email}>
                        {customer.customerEmail}
                    </Typography>
                </TableCell>

                {/* <TableCell className={styles.cell}>
          <Stack direction="row" spacing={1} className={styles.chips}>
            <Chip
              variant="outlined"
              size="small"
              icon={<SavingsOutlined sx={{ fontSize: 14 }} />}
            //   label={`Savings: ${customer.accounts?.savings ?? 0}`}
              className={`${styles.chip} ${styles.chipSavings}`}
            />
            <Chip
              variant="outlined"
              size="small"
              icon={<AccountBalanceOutlined sx={{ fontSize: 14 }} />}
            //   label={`Loan: ${customer.accounts?.loan ?? 0}`}
              className={`${styles.chip} ${styles.chipLoan}`}
            />
          </Stack>
        </TableCell> */}

                <TableCell className={styles.cell}>
                    <Typography component="span" className={styles.date}>
                        {customer.submittedOn}
                    </Typography>
                </TableCell>

                <TableCell className={styles.cell} align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end" className={styles.actions}>
                        <Tooltip title="View">
                            <IconButton
                                className={`${styles.actionBtn} ${styles.viewBtn}`}
                                data-testid={`action-view-${customer.customerId}`}
                                onClick={() => onViewCustomer(customer.id)}
                                size="small"
                            >
                                <VisibilityOutlined fontSize="small" />
                            </IconButton>
                        </Tooltip>

                        {/* <Tooltip title="Edit">
              <IconButton
                className={`${styles.actionBtn} ${styles.editBtn}`}
                data-testid={`action-edit-${customer.customerId}`}
                size="small"
              >
                <EditOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
   */}

                        <Tooltip title="Freeze">
                            <span>
                                <IconButton
                                    className={`${styles.actionBtn} ${styles.freezeBtn}`}
                                    data-testid={`action-freeze-${customer.customerId}`}
                                    onClick={() => handleOpenFreezeModal(customer)}
                                    size="small"
                                    disabled={customer.status === 'suspended'}
                                    sx={{
                                        opacity:customer.status === 'suspended'? 0.4 : 1
                                    }}
                                >
                                    <AcUnitOutlined fontSize="small" />
                                </IconButton>
                            </span>
                        </Tooltip>

                    </Stack>
                </TableCell>
            </MotionTableRow>

            {/* Confirmation Modal Render */}
            <ConfirmFreezeModal
                open={freezeModalState.open}
                onClose={handleCloseFreezeModal}
                onConfirm={handleConfirmFreeze}
                customerName={
                    freezeModalState.customerData
                        ? `${freezeModalState.customerData.customerName || ''}`.trim()
                        : ''
                }
            />
        </>
    );
};

export default CustomerRow;