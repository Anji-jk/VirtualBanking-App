import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    CircularProgress,
    Stack,
} from "@mui/material";
import { UnfoldMoreOutlined } from "@mui/icons-material";
import CustomerRow from "@/components/layout/manager/CustomerManagement/CustomerRow";

const columns = [
    { key: "customer", label: "Customer", sortable: true },
    { key: "customerId", label: "Customer ID", sortable: true },
    { key: "email", label: "Email" },
    // { key: "accounts", label: "Accounts" },
    { key: "registrationDate", label: "Registration Date" },
    { key: "actions", label: "Actions", align: "right" },
];

const CustomerTable = ({ customers = [], onViewCustomer, onFreezeCustomer }) => {

    return (

        <Box sx={{ px: 2 }}>

            <Typography variant="h6" sx={{ m: 2 }}>Customers</Typography>

            <TableContainer
                component={Paper}
                elevation={0}
                data-testid="customer-table"
                sx={{
                    width: "100%",
                    overflowX: "auto",
                    border: "1px solid #E9E5F5",
                    backgroundColor: "#FFFFFF",

                }}
            >
                <Table sx={{ minWidth: 650 }}>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#F9F8FC" }}>
                            {columns.map((col) => (
                                <TableCell
                                    key={col.key}
                                    align={col.align || "left"}
                                    sx={{
                                        color: "#6B6392",
                                        fontWeight: 600,
                                        fontSize: "0.875rem",
                                        py: 2,
                                        borderBottom: "1px solid #E9E5F5",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={0.5}
                                        sx={{
                                            alignItems: "center",
                                            justifyContent:
                                                col.align === "right"
                                                    ? "flex-end"
                                                    : col.align === "center"
                                                        ? "center"
                                                        : "flex-start",
                                        }}
                                    >
                                        <Typography
                                            component="span"
                                            variant="body2"
                                            sx={{ fontWeight: 600, color: "#6B6392" }}
                                        >
                                            {col.label}
                                        </Typography>
                                        {col.sortable && (
                                            <UnfoldMoreOutlined
                                                sx={{ fontSize: 16, color: "#9CA3AF" }}
                                            />
                                        )}
                                    </Stack>
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {
                            customers.map((customer) => (
                                <CustomerRow
                                    key={customer.id}
                                    customer={customer}
                                    onViewCustomer={onViewCustomer}
                                    onFreezeCustomer={onFreezeCustomer} />
                            ))
                        }
                    </TableBody>
                </Table>
            </TableContainer>

        </Box>
    );
};

export default CustomerTable;