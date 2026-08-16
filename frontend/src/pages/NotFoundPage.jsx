import React from 'react'
import { Container, Box, Typography, Button, Card, CardContent, Stack, Chip, Divider, Grid, TextField, Link } from '@mui/material'
import { useNavigate } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PageNotFound from '@/assets/page-not-found.png'

const NotFoundPage = () => {

    const navigate = useNavigate();

    const goToHome = () =>{
        navigate("/");
    }


    return (
        <Container
            sx={{
                minHeight: "72vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 2,
                py: 3
            }}>
            <Box sx={{ width: '100%', maxWidth: 650 }}>
                <Card sx={{ width: '100%' }}>
                    <img
                        src={PageNotFound}
                        alt="Floating VTBank digital banking cards"
                        sx={{
                            width: '70%',
                            height: '70%'
                        }}
                        loading="eager"
                    />

                    <Stack spacing={3} sx={{justifyContent: 'center', alignItems: 'center', mt: 3, mb: 5}}>

                        <Typography
                            component="h1"
                            variant='h3'
                            sx={{
                                textAlign: "center",
                                lineHeight: 1.1,
                                mb: 2,
                                fontWeight: 700
                            }}>
                            <span style={{ display: "inline-block" }}>
                                Oops! Page{" "}
                                <Box
                                    component="span"
                                    sx={{
                                        background: "linear-gradient(120deg,#6D28D9,#4C1D95)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    Not Found
                                </Box>
                            </span>
                        </Typography>

                        <Typography
                            variant='body2'
                            color='text.secondary'
                            sx={{ maxWidth: 450 }}>
                            The Page you are looking for does not exist or has been removed.<br />Let's get you back on track.
                        </Typography>

                        <Button
                            variant='contained'
                            size='large'
                            startIcon={<HomeOutlinedIcon />}
                            onClick={goToHome}
                            sx={{
                                borderRadius: "15px",
                            }}>
                            Go To HomePage
                        </Button>


                    </Stack>


                </Card>
            </Box>


        </Container>

    )
}

export default NotFoundPage