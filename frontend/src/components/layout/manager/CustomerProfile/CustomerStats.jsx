import Box from "@mui/material/Box";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import SavingsOutlinedIcon from "@mui/icons-material/SavingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import StatsCards from "@/components/common/StatCards";

const CustomerStats = ({ accounts }) => {
    const safeAccounts = Array.isArray(accounts) ? accounts : [];

    // 1. Calculate dynamic account counts
    const totalAccountsCount = safeAccounts.length;

    const savingsAccountsCount = safeAccounts.filter(
        (acc) => acc?.accountType?.toLowerCase() === "savings" || acc?.SavingsAccount
    ).length;

    const loanAccountsCount = safeAccounts.filter(
        (acc) => acc?.accountType?.toLowerCase() === "loan" || acc?.LoanAccount
    ).length;

    // 2. Calculate dynamic sum for Total Balance
    const totalBalance = safeAccounts.reduce((sum, acc) => {
        // Extract balance from root or nested object safely
        const rawBalance =
            acc?.SavingsAccount?.currentBalance ?? acc?.currentBalance ?? 0;
        return sum + (parseFloat(rawBalance) || 0);
    }, 0);
    const stats = [
        {
            key: "total-accounts",
            title: "Total Accounts",
            value: totalAccountsCount,
            icon: AccountBalanceWalletOutlinedIcon,
            iconBg: "#f3e8ff",
            iconColor: "#7e22ce",
        },
        {
            key: "savings-accounts",
            title: "Savings Accounts",
            value: savingsAccountsCount,
            icon: SavingsOutlinedIcon,
            iconBg: "#dcfce7",
            iconColor: "#15803d",
        },
        {
            key: "loan-accounts",
            title: "Loan Accounts",
            value: loanAccountsCount,
            icon: PersonOutlinedIcon,
            iconBg: "#ffedd5",
            iconColor: "#c2410c",
        },
        {
            key: "total-balance",
            title: "Total Balance",
            value: totalBalance,
            icon: AccountBalanceWalletOutlinedIcon,
            iconBg: "#dbeafe",
            iconColor: "#1d4ed8",
        },

    ];

    return (
        <Box data-testid="customer-stats">
            <StatsCards cards={stats} />
        </Box>

    )
}

export default CustomerStats;