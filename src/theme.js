import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: { main: "#1976d2" }, // clean blue
            background: {
              default: "#f4f6fb",
              paper: "#ffffff",
            },
            text: {
              primary: "#1e1e1e",
              secondary: "#555",
            },
          }
        : {
            primary: { main: "#64b5f6" }, // glowing blue
            background: {
              default: "#0d1117",
              paper: "#161b22",
            },
            text: {
              primary: "#f0f0f0",
              secondary: "#9ea9b3",
            },
          }),
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: "Poppins, Roboto, sans-serif",
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: "10px 18px",
            boxShadow: "0px 3px 6px rgba(0,0,0,0.1)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0px 6px 20px rgba(0,0,0,0.15)",
            },
          },
        },
      },
    },
  });
