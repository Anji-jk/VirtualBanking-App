import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Button,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PaginationBar from '@/components/common/PaginationBar';
import EmiStatusChip from './EmiStatusChip';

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

const EmiScheduleTable = ({ emis = [], loanAccountId, requestId, onPayEmi }) => {

    console.log("emis",emis)
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();

  const safeEmis = Array.isArray(emis) ? emis : [];
  const totalCount = safeEmis.length;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedEmis = safeEmis.slice(startIndex, endIndex);

  const handleViewEmi = (emi) => {
    navigate(`/manager/loan-accounts/${loanAccountId}/requests/${requestId}/emis/${emi.scheduleId}`);
  };

  return (
    <Box sx={{ borderTop: '1px solid #eaeaea' }}>
      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: '#fcfcfd' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>EMI No.</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Due Date</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Principal</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Interest</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>EMI Amount</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Payment Date</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: '#6c757d', fontSize: 12 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedEmis.length > 0 ? (
              paginatedEmis.map((emi) => (
                <TableRow key={emi.scheduleId} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 500, fontSize: 13 }}>
                    {emi.installmentNumber}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>
                    {formatDate(emi.dueDate)}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 500 }}>
                    {formatCurrency(emi.principal)}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 500 }}>
                    {formatCurrency(emi.interest)}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>
                    {formatCurrency(emi.emiAmount)}
                  </TableCell>
                  <TableCell>
                    <EmiStatusChip status={emi.status} />
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>
                    {formatDate(emi.paidAt)}
                  </TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
                      {emi.status === 'pending' && onPayEmi && (
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => onPayEmi(emi.scheduleId)}
                          sx={{
                            textTransform: 'none',
                            fontSize: 12,
                            fontWeight: 600,
                            borderRadius: 1.5,
                            borderColor: '#059669',
                            color: '#059669',
                            '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669' },
                          }}
                        >
                          Pay
                        </Button>
                      )}
                      <Tooltip title="View EMI">
                        <IconButton
                          size="small"
                          onClick={() => handleViewEmi(emi)}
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
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No EMI schedule found.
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

export default EmiScheduleTable;