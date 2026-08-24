import React from 'react'
import {
    Card, CardContent, Box, Typography, TableContainer, Table, TableHead, TableBody, TableRow, TableCell,
    Avatar, Chip, IconButton, Select, MenuItem
} from '@mui/material'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import StatusBadge from '@/components/common/StatusBadge'

const AVATAR_COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];
const PAGE_LIMITS = [5, 10, 15, 25]
function colorForName(name) {
    const code = name?.charCodeAt(0) || 0;
    return AVATAR_COLORS[code % AVATAR_COLORS.length];
}


const DataQueueTable = ({ title,
    totalCount,
    rows,
    onApprove,
    onReject,
     }) => {

    // const totalPages = Math.ceil(pagination.totalEntries / pagination.perPage);
    // const startEntry = (pagination.page - 1) * pagination.perPage + 1;
    // const endEntry = Math.min(pagination.page * pagination.perPage, pagination.totalEntries);

    return (
        <Card>
            <CardContent>
                <Box sx={{ mb: 2 }}>
                    <Typography variant='h5'>
                        {title}
                        <Box component="span" sx={{ color: "primary.main" }}>
                            ({totalCount})
                        </Box>
                    </Typography>
                </Box>


                <Box>
                    <TableContainer sx={{
                        maxHeight: 420,
                        overflowY: "auto",
                        overflowX: "hidden",

                        // Firefox
                        scrollbarWidth: "thin",
                        scrollbarColor: "rgba(76,29,149,0.7) transparent",

                        // Chrome, Edge, Safari
                        "&::-webkit-scrollbar": {
                            width: "8px",
                        },

                        "&::-webkit-scrollbar-track": {
                            background: "transparent",
                            margin: "10px 0",
                        },

                        "&::-webkit-scrollbar-thumb": {
                            background: "rgba(255,255,255,0.28)",
                            borderRadius: "50px",
                            transition: "background 0.3s ease",
                        },

                        "&::-webkit-scrollbar-thumb:hover": {
                            background: "rgba(255,255,255,0.5)",
                        },
                    }}
                    >
                        <Table stickyHeader sx={{ borderRadius: '10px' }}>
                            <TableHead sx={{ bgcolor: "#F8F2FF" }}>
                                <TableRow>
                                    <TableCell>Customer</TableCell>
                                    <TableCell>Customer Code</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Account Type</TableCell>
                                    <TableCell>Submitted On</TableCell>
                                    <TableCell align="right">Actions</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {rows.map((row) => (
                                    <TableRow key={row.id} hover>

                                        <TableCell>
                                            <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 2 }}>
                                                <Avatar sx={{ width: 32, height: 32, bgcolor: colorForName(row.customerName), fontSize: '0.85rem' }}>
                                                    {row.customerName?.[0]}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                        {row.customerName}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>

                                        <TableCell>{row.customerCode}</TableCell>
                                        <TableCell>{row.customerEmail}</TableCell>
                                        <TableCell><StatusBadge value={row.requestType.charAt(0).toUpperCase() + row.requestType.slice(1)} /></TableCell>
                                        <TableCell>{row.submittedOn}</TableCell>
                                        <TableCell align="center" sx={{ gap: 2}}>
                                            <IconButton
                                                size="small"
                                                onClick={() => onApprove(row)}
                                                sx={{ color: 'success.main', bgcolor: 'success.lighter', mr: 1, border: '1px solid', borderColor: 'success.dark' }}
                                            >
                                                <CheckIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={() => onReject(row)}
                                                sx={{ color: 'error.main', bgcolor: 'error.lighter', border: '1px solid', borderColor: 'error.dark' }}
                                            >
                                                <CloseIcon fontSize="small" />
                                            </IconButton>
                                        </TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>


                        </Table>
                    </TableContainer>


                    {/* Pagination footer */}
                    {/*
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, flexWrap: 'wrap', gap: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing {startEntry} to {endEntry} of {pagination.totalEntries} entries
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <IconButton
                                size="small"
                                disabled={pagination.page <= 1}
                                onClick={() => pagination.onPageChange(pagination.page - 1)}
                            >
                                <ChevronLeftIcon fontSize="small" />
                            </IconButton>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <IconButton
                                    key={pageNum}
                                    size="small"
                                    onClick={() => pagination.onPageChange(pageNum)}
                                    sx={{
                                        width: 32, height: 32, borderRadius: '8px',
                                        bgcolor: pagination.page === pageNum ? 'primary.main' : 'transparent',
                                        color: pagination.page === pageNum ? '#fff' : 'text.primary',
                                        '&:hover': { bgcolor: pagination.page === pageNum ? 'primary.dark' : 'action.hover' },
                                    }}
                                >
                                    {pageNum}
                                </IconButton>
                            ))}

                            <IconButton
                                size="small"
                                disabled={pagination.page >= totalPages}
                                onClick={() => pagination.onPageChange(pagination.page + 1)}
                            >
                                <ChevronRightIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" color="text.secondary">Show</Typography>
                            <Select
                                size="small"
                                value={pagination.perPage}
                                defaultValue={5}
                                onChange={(e) => pagination.onPerPageChange(Number(e.target.value))}
                            >
                                {PAGE_LIMITS.map((n) => (
                                    <MenuItem key={n} value={n}>{n}</MenuItem>
                                ))}
                            </Select>
                            <Typography variant="body2" color="text.secondary">per page</Typography>
                        </Box>
                    </Box>
*/}
                </Box>
            </CardContent>
        </Card >
    )

}

export default DataQueueTable;