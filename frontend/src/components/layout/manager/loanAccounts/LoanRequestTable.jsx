import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PaginationBar from '@/components/common/PaginationBar';
import StatusBadge from '@/components/common/StatusBadge';

const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(parseFloat(amount) || 0);
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const LoanRequestTable = ({ requests = [], loanAccountId }) => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();

  const safeRequests = Array.isArray(requests) ? requests : [];
  const totalCount = safeRequests.length;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedRequests = safeRequests.slice(startIndex, endIndex);

  const handleViewRequest = (request) => {
    navigate(`/manager/loan-accounts/${loanAccountId}/requests/${request.requestId}`);
  };

  return (
    <Box sx={{ borderTop: '1px solid #eaeaea' }}>
      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: '#fcfcfd' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Request No.</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Loan Type</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Requested Amount</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Approved Amount</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Applied Date</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRequests.length > 0 ? (
              paginatedRequests.map((req) => (
                <TableRow key={req.requestId} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 500, fontSize: 13, fontFamily: 'monospace' }}>
                    #{req.requestId}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 500 }}>
                    {req.LoanType?.typeName || 'N/A'}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>
                    {formatCurrency(req.requestedAmount)}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>
                    {req.status === 'approved'
                      ? formatCurrency(req.requestedAmount)
                      : '—'}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={req.status} />
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>
                    {formatDate(req.createdAt)}
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Request">
                      <IconButton
                        size="small"
                        onClick={() => handleViewRequest(req)}
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: '8px',
                          border: '1px solid #E2E8F0',
                          backgroundColor: '#FFFFFF',
                          color: '#7C3AED',
                          transition: 'all 0.2s ease-in-out',
                          '&:hover': {
                            backgroundColor: '#F3E8FF',
                            borderColor: '#C084FC',
                            transform: 'translateY(-1px)',
                          },
                        }}
                      >
                        <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No loan requests found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <PaginationBar
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={totalCount}
        onPageChange={setPage}
        onRowsPerPageChange={(newSize) => {
          setRowsPerPage(newSize);
          setPage(1);
        }}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Box>
  );
};

export default LoanRequestTable;