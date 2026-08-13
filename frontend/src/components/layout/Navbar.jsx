import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Container,
    Box,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
    { label: "Home", target: "hero" },
    { label: "Services", target: "services" },
    { label: "Features", target: "features" },
    { label: "About", target: "why-choose" },
    { label: "Contact", target: "footer" },
];

const Logo = () => (
    <Box className={styles.logo} component={RouterLink} to="/" aria-label="VTBank home">
        <span className={styles.logoMark}>
            <AccountBalanceIcon fontSize="small" />
        </span>
        <span className={styles.logoText}>
            VT<span className={styles.logoAccent}>Bank</span>
        </span>
    </Box>
);

const Navbar = () => {

    console.log(styles);
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const goToSection = (id) => {
        setOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            navigate("/");
        }
    };

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                className={`${styles.appbar} ${scrolled ? styles.scrolled : ""}`}
                sx={{
                    background: "rgba(246, 243, 255, 0.72)",
                    color: "#1B123A",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)",
                    borderBottom: "1px solid transparent",
                    boxShadow: "none",
                }}
            >
                <Container>
                    <Toolbar disableGutters className={styles.toolbar}>
                        <Logo />

                        <Box component="nav" className={styles.navLinks} aria-label="Primary">
                            {NAV_LINKS.map((link) => (
                                <button
                                    key={link.label}
                                    className={styles.navLink}
                                    onClick={() => goToSection(link.target)}
                                    data-testid={`nav-link-${link.target}`}
                                >
                                    {link.label}
                                </button>
                            ))}
                        </Box>

                        <Box className={styles.actions}>
                            <Button
                                component={RouterLink}
                                to="/login"
                                color="primary"
                                className={styles.loginBtn}
                                data-testid="nav-login-btn"
                            >
                                Login
                            </Button>
                            <Button
                                component={RouterLink}
                                to="/register"
                                variant="contained"
                                color="primary"
                                data-testid="nav-register-btn"
                            >
                                Register
                            </Button>
                        </Box>

                        <IconButton
                            className={styles.menuBtn}
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            data-testid="nav-menu-btn"
                        >
                            <MenuIcon />
                        </IconButton>
                    </Toolbar>
                </Container>
            </AppBar>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{ className: styles.drawer }}
                data-testid="nav-drawer"
            >
                <Box className={styles.drawerHead}>
                    <Logo />
                    <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
                        <CloseRoundedIcon />
                    </IconButton>
                </Box>
                <Divider />
                <List>
                    {NAV_LINKS.map((link) => (
                        <ListItem key={link.label} disablePadding>
                            <ListItemButton onClick={() => goToSection(link.target)}>
                                <ListItemText
                                    primaryTypographyProps={{ fontWeight: 600 }}
                                    primary={link.label}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
                <Box className={styles.drawerActions}>
                    <Button
                        component={RouterLink}
                        to="/login"
                        variant="outlined"
                        color="primary"
                        fullWidth
                        onClick={() => setOpen(false)}
                    >
                        Login
                    </Button>
                    <Button
                        component={RouterLink}
                        to="/register"
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={() => setOpen(false)}
                    >
                        Register
                    </Button>
                </Box>
            </Drawer>
        </>
    );
};

export default Navbar;
