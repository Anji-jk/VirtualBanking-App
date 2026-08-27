import React from 'react'
import { Box, Typography } from '@mui/material'

import DashboardStats from '@/components/layout/manager/DashboardStats'
import ApprovalQueueTable from '@/components/layout/manager/ApprovalQueueTable';

import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload';
import NoAccountsIcon from '@mui/icons-material/NoAccounts';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';


import { useApprovalQueue } from '@/hooks/admin/useApprovalQueue';
import { useLoanRequests } from '../../hooks/admin/useLoanRequests';

// Placeholder — Steps 3–8 (StatCards, ApprovalQueueTable, etc.) will
// replace this content. This exists purely to verify Sidebar + ManagerTopbar
// render correctly around real page content before building the rest.

const ManagerDashboardPage = () => {
    const approvalQueue = useApprovalQueue();

    

    const stats = [
        {
            key: 'pending-registrations',
            icon: <PersonAddAltIcon />,
            label: "Pending Registrations",
            value: approvalQueue.tabs.find((t) => t.key === 'registration')?.count ?? 0,
        },
        {
            key: 'pending-loans',
            icon: <AssuredWorkloadIcon />,
            label: "Pending Loans",
            value: 0,
        },
        {
            key: 'pending-closures',
            icon: <NoAccountsIcon />,
            label: "Pending Closures",
            value: 0,
        },
        {
            key: 'today-customers',
            icon: <PeopleAltIcon />,
            label: "Today's Customers",
            value: 0,
        }
    ]



    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Manager Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Overview of today's activities and pending tasks
            </Typography>

            <Box>
                <DashboardStats stats={stats} />
            </Box>

            <Box>
                {approvalQueue.loadError ? (
                    <div>
                        {approvalQueue.loadError}
                    </div>
                ) :
                    (
                        <ApprovalQueueTable 
                        tabs={approvalQueue.tabs} 
                        isLoading={approvalQueue.isLoading} 
                        onApprove ={approvalQueue.handleApprove} 
                        onReject={approvalQueue.handleReject}
                        onViewAll={approvalQueue.handleViewAll} />
                    )}
            </Box>


        </Box>
    )
}

export default ManagerDashboardPage