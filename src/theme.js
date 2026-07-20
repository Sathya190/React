import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#8e0e2c", contrastText: "#fff" },
    secondary: { main: "#ffc107" },
    background: { default: "#f7f7f9" },
    dark: { main: "#1a1a1a" },
  },
  typography: {
    fontFamily: "'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 8, paddingLeft: 20, paddingRight: 20 } },
    },
    MuiCard: {
      styleOverrides: { root: { boxShadow: "0 4px 18px rgba(0,0,0,0.08)" } },
    },
  },
});

export default theme;