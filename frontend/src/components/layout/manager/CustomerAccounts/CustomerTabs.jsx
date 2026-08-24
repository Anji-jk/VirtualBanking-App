import React from "react";
import { Paper, Box, Tabs, Tab } from "@mui/material";

const TABS = [
  { value: 1, label: "Accounts" },
  { value: 2, label: "Loans" },
  { value: 3, label: "Transactions" },
];

const CustomerTabs = ({ activeTab = 1, onChange }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #eaeaea",
        mb: 2.5,
        overflow: "hidden",
      }}
    >
      <Box sx={{ px: 2 }}>
        <Tabs
          value={activeTab}
          onChange={(e, val) => onChange(val)}
          textColor="primary"
          indicatorColor="primary"
          sx={{
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: 13,
              minWidth: "auto",
              px: 2,
            },
          }}
        >
          {TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>
      </Box>
    </Paper>
  );
};

export default CustomerTabs;