import React from 'react';
import { Card, Box, TextField, MenuItem, Button, InputAdornment } from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

const QueueFilters = ({ searchValue, onSearchChange, accountTypeValue,
    onAccountTypeChange,
    accountTypeOptions,
    dateValue,
    onDateChange,
    dateOptions,
    onReset }) => {
    return (
        <Card sx={{ p: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', mb:3 }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2, flexWrap: 'wrap'
            }}>
                <TextField
                    placeholder='Search by name,email or phone...'
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    sx={{ flex: '1 1 260px', minWidth: 220 }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: 'text.secondary' }} />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <TextField
                    select
                    label="Account Type"
                    sx={{ minWidth: 160 }}
                    value={accountTypeValue}
                    onChange={(e) => onAccountTypeChange(e.target.value)}
                    defaultValue={accountTypeOptions[0].value}

                >
                    {accountTypeOptions.map((acc) => (
                        <MenuItem key={acc.key} value= {acc.value}>{acc.label} </MenuItem>
                    ))}

                </TextField>

                <TextField
                    select
                    label="Submitted On"
                    value={dateValue}
                    onChange={(e) => onDateChange(e.target.value)}
                    sx={{ minWidth: 160 }}
                    defaultValue={dateOptions[0].value}
                >
                    {dateOptions.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                    ))}
                </TextField>

                <Button
                    variant="outlined"
                    startIcon={<RestartAltIcon />}
                    onClick={onReset}
                    sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
                >
                    Reset Filters
                </Button>


            </Box>
        </Card>
    )
}

export default QueueFilters