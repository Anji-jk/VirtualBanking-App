import { Box, Grid, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import styles from "./StatCards.module.css";

const MotionPaper = motion(Paper);

const StatsCards = ({ cards = [] }) => {
    const cardCount = cards.length;

    return (
        <Grid container spacing={2} sx={{ mb: 3, width: "100%" }}>
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: cardCount === 6 ? 2 : cardCount === 5 ? 2.4 : 12 / cardCount,
                        }}
                        key={card.key || index}
                    >
                        <MotionPaper
                            elevation={0}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: index * 0.05,
                                duration: 0.3,
                                ease: [0.2, 0.7, 0.2, 1],
                            }}
                            whileHover={{ y: -3, cursor: "pointer" }}
                            onClick={card.onClick}
                            className={styles.paper}
                        >
                            {Icon && (
                                <Box
                                    className={styles.iconBox}
                                    sx={{
                                        bgcolor: card.iconBg,
                                        color: card.iconColor,
                                    }}
                                >
                                    <Icon sx={{ fontSize: 22 }} />
                                </Box>
                            )}

                            <Box className={styles.contentBox}>
                                <Typography className={styles.title}>
                                    {card.title}
                                </Typography>
                                {card.value && (
                                    <Typography className={styles.value}>
                                        {card.value}
                                    </Typography>
                                )}
                            </Box>
                        </MotionPaper>
                    </Grid>
                );
            })}
        </Grid>
    );
};

export default StatsCards;