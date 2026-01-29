import { createTheme } from "@mui/material";

const gradientPrimary = "linear-gradient(135deg, #163683 30%, #1ccaff 100%)";
const gradientSecondary = "linear-gradient(135deg, #0FFFB3 30%, #14a37f 100%)";
const gradientInfo = "linear-gradient(135deg, #1e88e5 30%, #42a5f5 100%)";
const gradientError = "linear-gradient(135deg, #d32f2f 30%, #f44336 100%)";
const gradientWarning = "linear-gradient(135deg, #ffa000 30%, #ffb300 100%)";
export const themeDark = createTheme({
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          border: "1px solid #202020ff",
          borderRadius: 0
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #202020ff",
          borderRadius: "5px"
        }
      }
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          color: "#FFFFFF"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          height: 40,
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0
        }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "#1ccaff"
        }
      }
    }
  },
  palette: {
    mode: "dark",
    primary: {
      main: "#1ccaff"
    },
    secondary: {
      main: "#0FFFB3"
    },
    error: {
      light: "#e57373",
      main: "#f44336",
      dark: "#d32f2f",
      contrastText: "#333"
    },
    background: {
      // paper: "#444444da",
      paper: "#0c1017",
      default: "#05070a"
    }
  },
  typography: {
    fontSize: 12,
    fontFamily: "Roboto, Reenie Beanie"
  }
});

export const themeLight = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          height: 40
        }
      }
    }
  },
  palette: {
    mode: "light",
    primary: {
      main: "#163683"
    },
    secondary: {
      main: "#14a37f"
    },
    info: {
      main: "#1e88e5"
    },
    error: {
      main: "#d32f2f"
    },
    warning: {
      main: "#ffa000"
    },
    background: {
      paper: "#fbfbfb",
      default: "#f3f3f3"
    }
  },
  typography: {
    fontSize: 11,
    fontFamily: "Roboto, sans-serif"
  }
});

export {
  gradientPrimary,
  gradientSecondary,
  gradientWarning,
  gradientError,
  gradientInfo
};
