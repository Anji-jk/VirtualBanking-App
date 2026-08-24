import React from 'react'
import { Box, Typography, Chip } from '@mui/material'
import { useRegistrationQueue } from '@/hooks/admin/useRegistrationQueue';

import QueueFilters from '@/components/layout/manager/QueueFilters'
import StatusBadge from '@/components/common/StatusBadge';
import PaginationBar from '@/components/common/PaginationBar';
import DataQueueTable from '@/components/layout/manager/DataQueueTable';


import LoadingTab from '@/components/common/LoadingTab';
import LoadingScreen from '@/components/common/LoadingScreen';

const ACCOUNT_TYPE_OPTIONS = [
    { key: 'all', value: 'All', label: 'All Types' },
    { key: 'savings', value: 'Savings', label: 'Savings Account' },
    { key: 'loan', value: 'Loan', label: 'Loan Account' },
];

const DATE_OPTIONS = [
    { key: 'all', value: 'All', label: 'All Dates' },
    { key: 'today', value: 'Today', label: 'Today' },
    { key: 'week', value: 'ThisWeek', label: 'This Week' },
    { key: 'month', value: 'ThisMonth', label: 'This Month' },
];


const RegistrationQueue = () => {

    const queue = useRegistrationQueue();

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Registration Queue
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Review and approve new  customers registration requests.
            </Typography>


            <QueueFilters
                searchValue={queue.filters.search}
                onSearchChange={(val) => queue.setFilters((prev) => ({ ...prev, search: val }))}
                dateOptions={DATE_OPTIONS}
                dateValue={queue.filters.dateFilter}
                onDateChange={(val) => queue.setFilters((prev) => ({ ...prev, dateFilter: val }))}
                accountTypeOptions={ACCOUNT_TYPE_OPTIONS}
                accountTypeValue={queue.filters.accountType}
                onAccountTypeChange={(val) => queue.setFilters((prev) => ({ ...prev, accountType: val }))}
                onReset={queue.handleReset} />

            {queue.isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <LoadingTab />
                </Box>
            ) : queue.loadError ? (
                <Box>{queue.loadError}</Box>
            ) : (
                <Box>
                    <DataQueueTable
                        title="Pending Registrations"
                        totalCount={queue.totalEntries}
                        rows={queue.rows}
                        onApprove={queue.handleApprove}
                        onReject={queue.handleReject}
                        // pagination={{
                        //     page: queue.page,
                        //     totalEntries: queue.totalEntries,
                        //     perPage: queue.perPage,
                        //     onPageChange: queue.setPage,
                        //     onPerPageChange: queue.setPerPage,
                        // }}
                    />


                    <PaginationBar
                        page={queue.page}
                        rowsPerPage={queue.perPage}
                        totalCount={queue.totalEntries}
                        onPageChange={queue.setPage}
                        onRowsPerPageChange={queue.setPerPage}
                    />
                </Box>
            )}

            <LoadingScreen open={queue.actionLoading} />
        </Box>
    )
}

export default RegistrationQueue