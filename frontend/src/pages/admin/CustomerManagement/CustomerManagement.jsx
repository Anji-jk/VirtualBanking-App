import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Toast from "@/components/common/Toast";
import {
    PeopleAltOutlined,
    PersonOutlineOutlined,
    AcUnitOutlined,
    PersonAddAltOutlined,
    TrendingUp,
} from "@mui/icons-material";

import { Box, Typography, Container } from "@mui/material";

import StatsCards from "@/components/common/StatCards";
import FilterBar from "@/components/layout/manager/CustomerManagement/FilterBar";
import CustomerTable from "@/components/layout/manager/CustomerManagement/CustomerTable";
import PaginationBar from "@/components/common/PaginationBar";
import { useCustomerManagement } from "@/hooks/admin/useCustomerManagement";
import LoadingTab from "@/components/common/LoadingTab";

const MotionBox = motion(Box);

const CustomerManagement = () => {
    const queue = useCustomerManagement();

    const cards = [
        {
            key: "total",
            title: "Total Customers",
            value: queue.customers.length,
            icon: PeopleAltOutlined,
            iconBg: "#EDE7FF",
            iconColor: "#5B21B6",
        },
        {
            key: "active",
            title: "Active Customers",
            value: queue.customers.filter(
                (customer) => customer.status?.toLowerCase() === "active"
            ).length,
            icon: PersonOutlineOutlined,
            iconBg: "#DCFCE7",
            iconColor: "#15803D",
        },
        {
            key: "frozen",
            title: "Frozen Customers",
            value: queue.customers.filter(
                (customer) => customer.status?.toLowerCase() === "suspended"
            ).length,

            icon: AcUnitOutlined,
            iconBg: "#FFEDD5",
            iconColor: "#EA580C",
        },
        {
            key: "new",
            title: "New This Month",
            value: queue.customers.filter((customer) => {
                if (!customer.createdAt && !customer.submittedOnRaw) return false;
                const regDate = new Date(customer.createdAt || customer.submittedOnRaw);
                const now = new Date();
                return (
                    regDate.getMonth() === now.getMonth() &&
                    regDate.getFullYear() === now.getFullYear()
                );
            }).length,
            icon: PersonAddAltOutlined,
            iconBg: "#DBEAFE",
            iconColor: "#2563EB",
        },
    ];

    const handleExport = () => {
        Toast.success("Export started");
    };

    return (
        <Box
            data-testid="customer-management-page"
            sx={{
                width: "100%",
                minHeight: "100vh",
                bgcolor: "#F9FAFB",
                p: { xs: 2, sm: 3, md: 4 },
            }}
        >
            {/* Header Section */}
            <MotionBox
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                sx={{ mb: 3 }}
            >
                <Typography
                    variant="h4"
                    component="h1"
                    data-testid="page-title"
                    sx={{
                        fontWeight: 700,
                        color: "#111827",
                        fontSize: { xs: "1.5rem", sm: "1.875rem" },
                        mb: 0.5,
                    }}
                >
                    Customer Management
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ color: "#6B7280", fontSize: { xs: "0.875rem", sm: "1rem" } }}
                >
                    View, manage and take actions on all customers.
                </Typography>
            </MotionBox>

            {/* Responsive StatCards Wrapper */}
            <Box
                sx={{
                    mb: 3,
                    width: "100%",
                    //   overflowX: "auto",
                }}
            >
                <StatsCards cards={cards} />
            </Box>

            {/* Filter Section */}
            <FilterBar
                search={queue.filters.search}
                onSearchChange={(val) =>
                    queue.setFilters((prev) => ({ ...prev, search: val }))
                }
                status={queue.filters.status}
                onStatusChange={(val) =>
                    queue.setFilters((prev) => ({ ...prev, status: val }))
                }
                dateRange={queue.filters.dateFilter}
                onDateRangeChange={(val) =>
                    queue.setFilters((prev) => ({ ...prev, dateFilter: val }))
                }
                startDate={queue.filters.startDate}
                onStartDateChange={(val) =>
                    queue.setFilters((prev) => ({ ...prev, startDate: val }))
                }
                endDate={queue.filters.endDate}
                onEndDateChange={(val) =>
                    queue.setFilters((prev) => ({ ...prev, endDate: val }))
                }
                onReset={queue.handleReset}
                onExport={handleExport}
            />

            {/* Main Content / Table Area */}
            {queue.isLoading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                    <LoadingTab />
                </Box>
            ) : queue.loadError ? (
                <Box
                    sx={{
                        p: 3,
                        bgcolor: "#FEF2F2",
                        borderRadius: 2,
                        border: "1px solid #FCA5A5",
                    }}
                >
                    <Typography sx={{ color: "#991B1B", fontWeight: 500 }}>
                        {queue.loadError}
                    </Typography>
                </Box>
            ) : (
                <Box
                    sx={{
                        bgcolor: "#FFFFFF",
                        borderRadius: 0.5,
                        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
                        overflow: "hidden",
                    }}
                >
                    <CustomerTable
                        customers={queue.customers}
                        onViewCustomer={queue.handleViewCustomer}
                        onFreezeCustomer={queue.handleFreezeCustomer} />

                    <PaginationBar
                        page={queue.page}
                        rowsPerPage={queue.perPage}
                        totalCount={queue.totalEntries}
                        onPageChange={queue.setPage}
                        onRowsPerPageChange={queue.setPerPage}
                    />
                </Box>
            )}
        </Box>
    );
};

export default CustomerManagement;