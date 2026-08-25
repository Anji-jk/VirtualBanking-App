import React from 'react';
import { Box, Typography } from '@mui/material';
import { useLoanRequestQueue } from '@/hooks/admin/useLoanRequestQueue';

import QueueFilters from '@/components/layout/manager/QueueFilters';
import PaginationBar from '@/components/common/PaginationBar';
import DataQueueTable from '@/components/layout/manager/DataQueueTable';
import LoadingTab from '@/components/common/LoadingTab';
import LoadingScreen from '@/components/common/LoadingScreen';

const STATUS_OPTIONS = [
    { key: 'pending', value: 'pending', label: 'Pending' },
    { key: 'approved', value: 'approved', label: 'Approved' },
    { key: 'rejected', value: 'rejected', label: 'Rejected' },
    { key: 'all', value: 'all', label: 'All Statuses' },
];

const DATE_OPTIONS = [
    { key: 'all', value: 'All', label: 'All Dates' },
    { key: 'today', value: 'Today', label: 'Today' },
    { key: 'yesterday', value: 'Yesterday', label: 'Yesterday' },
    { key: 'week', value: 'ThisWeek', label: 'This Week' },
    { key: 'month', value: 'ThisMonth', label: 'This Month' },
];

const LoanRequestQueue = () => {
    const queue = useLoanRequestQueue();

    return (
        <Box>
            {/* Page Title & Header */}
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Loan Requests Queue
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Review, approve, or reject incoming customer loan applications.
            </Typography>

            {/* Filter Bar Component */}
            <QueueFilters
                searchValue={queue.filters.search}
                onSearchChange={(val) => queue.setFilters((prev) => ({ ...prev, search: val }))}
                dateOptions={DATE_OPTIONS}
                dateValue={queue.filters.dateFilter}
                onDateChange={(val) => queue.setFilters((prev) => ({ ...prev, dateFilter: val }))}
                accountTypeOptions={STATUS_OPTIONS}
                accountTypeValue={queue.filters.status}
                onAccountTypeChange={(val) => queue.setFilters((prev) => ({ ...prev, status: val }))}
                onReset={queue.handleReset}
            />

            {/* Main Data Queue Content */}
            {queue.isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <LoadingTab />
                </Box>
            ) : queue.loadError ? (
                <Box sx={{ color: 'error.main', py: 2 }}>{queue.loadError}</Box>
            ) : (
                <Box>
                    <DataQueueTable
                        title="Pending Loan Requests"
                        totalCount={queue.totalEntries}
                        rows={queue.rows}
                        onApprove={queue.handleApprove}
                        onReject={queue.handleReject}
                    />

                    {/* Footer Pagination */}
                    <PaginationBar
                        page={queue.page}
                        rowsPerPage={queue.perPage}
                        totalCount={queue.totalEntries}
                        onPageChange={queue.setPage}
                        onRowsPerPageChange={queue.setPerPage}
                    />
                </Box>
            )}

            {/* Full-screen Loading Overlay for Actions */}
            <LoadingScreen open={queue.actionLoading} />
        </Box>
    );
};

export default LoanRequestQueue;