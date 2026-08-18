import React from 'react';
import { Grid } from '@mui/material';
import Statcard from '@/components/common/Statcard';

const DashboardStats = ({ stats }) => {
    return (
        <Grid container spacing={3}>
            {stats.map((stat) => (
                <Grid key={stat.key} size={{ xs: 12, sm: 6, md: 3 }}>
                    <Statcard
                        icon={stat.icon}
                        label={stat.label}
                        value={stat.value} />
                </Grid>
            ))}

        </Grid>
    )
}

export default DashboardStats