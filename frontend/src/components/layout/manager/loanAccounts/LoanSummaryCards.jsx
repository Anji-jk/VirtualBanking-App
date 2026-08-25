import React from 'react';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PaymentsIcon from '@mui/icons-material/Payments';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import StatCards from '@/components/common/StatCards';

const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(parseFloat(amount) || 0);
};

const LoanSummaryCards = ({ loanAccount, emis = [] }) => {
  if (!loanAccount) return null;

  const totalPaid =
    parseFloat(loanAccount.totalLoanAmount || 0) -
    parseFloat(loanAccount.remainingBalance || 0);
  const pendingEmis = emis.filter((e) => e.status === 'pending').length;
  const nextEmi = emis.find((e) => e.status === 'pending');

  const cardsData = [
    {
      key: 'outstanding',
      icon: AccountBalanceWalletIcon,
      title: 'Total Outstanding',
      value: formatCurrency(loanAccount.remainingBalance),
      iconColor: '#7C3AED',
      iconBg: '#F3E8FF',
    },
    {
      key: 'total-paid',
      icon: PaymentsIcon,
      title: 'Total Paid',
      value: formatCurrency(totalPaid),
      iconColor: '#059669',
      iconBg: '#ECFDF5',
    },
    {
      key: 'emis-left',
      icon: TrendingDownIcon,
      title: 'EMIs Left',
      value: `${pendingEmis} / ${loanAccount.tenureMonths || 0}`,
      iconColor: '#D97706',
      iconBg: '#FFFBEB',
    },
    {
      key: 'next-due-date',
      icon: CalendarMonthIcon,
      title: 'Next Due Date',
      value: nextEmi
        ? new Date(nextEmi.dueDate).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : 'All Paid',
      iconColor: '#2563EB',
      iconBg: '#EFF6FF',
    },
  ];

  return <StatCards cards={cardsData} />;
};

export default LoanSummaryCards;