import { Box, Container, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const AuthPlaceholder = ({ mode = "login" }) => {
  const isLogin = mode === "login";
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
        py: 12,
      }}
    >
      <Box
        sx={{
          width: 68,
          height: 68,
          borderRadius: "20px",
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(135deg,#6D28D9,#4C1D95)",
          color: "#fff",
          mb: 1,
        }}
      >
        <AccountBalanceIcon fontSize="large" />
      </Box>
      <Typography variant="overline" color="primary">
        VTBank Secure Portal
      </Typography>
      <Typography variant="h3">
        {isLogin ? "Sign in to VTBank" : "Open your VTBank account"}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
        This is the public landing preview. The {isLogin ? "login" : "registration"}{" "}
        experience is delivered by the secure banking module.
      </Typography>
      <Button
        component={RouterLink}
        to="/"
        startIcon={<ArrowBackRoundedIcon />}
        variant="outlined"
        color="primary"
        sx={{ mt: 2 }}
        data-testid="auth-back-home-btn"
      >
        Back to home
      </Button>
    </Container>
  );
};

export default AuthPlaceholder;
