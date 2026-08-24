import { createTheme } from "@mui/material/styles";

// VTBank — Deep Violet premium banking theme
const palette = {
  primary: {
    main: "#5B21B6",
    dark: "#3B0F73",
    light: "#8B5CF6",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#FFFFFF",
    dark: "#F1EDFF",
    light: "#FFFFFF",
    contrastText: "#2A1B54",
  },
  accent: {
    main: "#C4B5FD",
    soft: "#EDE7FF",
  },
  background: {
    default: "#F6F3FF",
    paper: "#FFFFFF",
  },
  text: {
    primary: "#1B123A",
    secondary: "#6B6392",
  },
  success: {
    lighter: "#F0FDF4",
    light: "#BBF7D0",
    main: "#22C55E",
    dark: "#15803D",
  },
  error: {
    lighter: "#FEF2F2",
    light: "#FECACA",
    main: "#EF4444",
    dark: "#B91C1C",
  },
  divider: "rgba(91, 33, 182, 0.12)",
};

const theme = createTheme({
  palette,
  shape: { borderRadius: 18 },
  spacing: 8,
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    h1: {
      fontFamily: '"Sora", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1.02,
    },
    h2: {
      fontFamily: '"Sora", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.08,
    },
    h3: {
      fontFamily: '"Sora", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontFamily: '"Sora", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h5: { fontFamily: '"Sora", sans-serif', fontWeight: 600 , fontSize:"1.2rem"},
    h6: { fontFamily: '"Sora", sans-serif', fontWeight: 600, fontSize:"1.1rem" },
    subtitle1: { fontWeight: 600 },
    button: { fontWeight: 700, textTransform: "none", letterSpacing: "0" },
    body1: { fontWeight: 400, lineHeight: 1.7 },
    body2: { fontWeight: 400, lineHeight: 1.7 },
    overline: {
      fontWeight: 700,
      letterSpacing: "0.22em",
      fontSize: "0.72rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "::selection": { background: "#5B21B6", color: "#fff" },
        body: { backgroundColor: palette.background.default },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
      styleOverrides: {
        root: {
          paddingLeft: 24,
          paddingRight: 24,
          "@media (min-width:900px)": { paddingLeft: 40, paddingRight: 40 },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: "12px 26px",
          fontSize: "0.98rem",
          transition:
            "transform .28s cubic-bezier(.2,.7,.2,1), box-shadow .28s ease, background-color .28s ease",
          "&:hover": { transform: "translateY(-2px)" },
        },
        containedPrimary: {
          background: "linear-gradient(120deg,#6D28D9 0%,#4C1D95 100%)",
          boxShadow: "0 12px 30px -12px rgba(76,29,149,.7)",
          "&:hover": { boxShadow: "0 18px 40px -12px rgba(76,29,149,.8)" },
        },
        outlinedPrimary: {
          borderWidth: 1.5,
          borderColor: "rgba(91,33,182,.35)",
          "&:hover": {
            borderWidth: 1.5,
            backgroundColor: "rgba(91,33,182,.06)",
          },
        },
        sizeLarge: { padding: "15px 34px", fontSize: "1.02rem" },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
        rounded: { borderRadius: 22 },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 24,
          border: "1px solid rgba(91,33,182,.08)",
          boxShadow: "0 22px 50px -30px rgba(45,20,90,.30)",
          backgroundColor: "#FFFFFF",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 700,
          fontFamily: '"Manrope", sans-serif',
        },
        outlined: { borderColor: "rgba(91,33,182,.25)" },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundImage: "none", color: palette.text.primary },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
      styleOverrides: { root: { "& .MuiOutlinedInput-root": { borderRadius: 14 } } },
    },
    MuiLink: {
      defaultProps: { underline: "none" },
      styleOverrides: {
        root: {
          color: palette.text.secondary,
          transition: "color .2s ease",
          "&:hover": { color: palette.primary.main },
        },
      },
    },
  },
});

export default theme;
