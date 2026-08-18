import React from 'react'
import { Card, CardContent, Typography, Box } from '@mui/material'

const Statcard = ({ icon, label, value }) => {
    return (
        <Card sx={{
            width:'100%',
            height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' 
            
        }}>
            <CardContent sx={{width:'100%',height:'100%'}}>
                <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, mb:3}}>
                    <Box
                        sx={{
                            width: 70, height: 50, borderRadius: '10px',
                            bgcolor: 'primary.main',
                            color:'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            
                        }}
                    >
                        {icon}
                    </Box>

                    <Typography variant='h5' sx={{fontSize: '20px'}} >
                        {label}
                    </Typography>
                </Box>

                <Typography variant='h3'>
                    {value}
                </Typography>
            </CardContent>

        </Card>
    )
}

export default Statcard