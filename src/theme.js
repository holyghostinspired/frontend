import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#9c27b0",
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            margin: "1rem 0",
            padding: "1rem",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            padding: "1rem",
            margin: "1rem 0",
          },
        },
      },
    },
  });