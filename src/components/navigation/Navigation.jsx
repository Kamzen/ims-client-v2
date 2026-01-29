import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Outlet, useNavigate } from "react-router-dom";
import { Stack } from "@mui/material";
import bgWhiteLogo from "../../assets/images/hr_white_tranparent_blue_bg.png";
import bgBlueLogo from "../../assets/images/hr_logo_white_text_no_bg.png";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import InsightsIcon from "@mui/icons-material/Insights";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NotificationsIcon from "@mui/icons-material/Notifications";

const drawerWidth = 300;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: "hidden"
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open"
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen
        })
      }
    }
  ]
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open"
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme)
      }
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme)
      }
    }
  ]
}));

export default function Navigation({ userTheme, setUserTheme }) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const navigate = useNavigate();

  // Example: get user role from context, redux, or props
const userRole = localStorage.getItem("userRole") || "service-provider";

const adminMenu = [
  { name: "Admin Dashboard", icon: DashboardIcon, url: "/admin/dashboard" },
  { name: "Service Providers", icon: ManageAccountsIcon, url: "/admin/service-providers" },
  { name: "Internal Users", icon: VerifiedUserIcon, url: "/admin/internal-users" },
  { name: "Workflow Config", icon: StickyNote2Icon, url: "/workflow" },
  { name: "Reports", icon: InsightsIcon, url: "/reports" },
  { name: "Notifications", icon: NotificationsIcon, url: "/notifications" }
];

const spMenu = [
  { name: "Dashboard", icon: DashboardIcon, url: "/service-provider/dashboard" },
  { name: "My Invoices", icon: ReceiptIcon, url: "/invoices" },
  { name: "Profile", icon: AccountCircleIcon, url: "/service-provider/profile" },
  { name: "Notifications", icon: NotificationsIcon, url: "/notifications" }
];

const internalMenu = [
  { name: "Dashboard", icon: DashboardIcon, url: "/internal-user/dashboard" },
  { name: "Assigned Invoices", icon: ReceiptIcon, url: "/invoices" },
  { name: "Profile", icon: AccountCircleIcon, url: "/internal-user/profile" },
  { name: "Notifications", icon: NotificationsIcon, url: "/notifications" }
];

const menu =
  userRole === "admin"
    ? adminMenu
    : userRole === "internal"
    ? internalMenu
    : spMenu;

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        position="fixed"
        open={open}
        color="default"
        elevation={0}
        sx={(theme) => ({
          width: "100%",
          // backgroundColor: "#f5f6fa",
          border: 1,
          borderColor: theme.palette.divider
        })}
      >
        <Toolbar>
          {open ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerClose}
              sx={(theme) => ({
                marginRight: 1,
                borderRadius: 2,
                border: 1,
                borderColor: theme.palette.divider
                // backgroundImage: gradientPrimary
              })}
            >
              <MenuOpenIcon sx={{ fontSize: "26px", color: "primary.main" }} />
            </IconButton>
          ) : (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={(theme) => ({
                marginRight: 1,
                borderRadius: 2,
                border: 1,
                borderColor: theme.palette.divider
                // backgroundImage: gradientPrimary
              })}
            >
              <MenuIcon sx={{ fontSize: "26px", color: "primary.main" }} />
            </IconButton>
          )}

          <img
            src={userTheme ? bgWhiteLogo : bgBlueLogo}
            alt="Logo"
            height={50}
          />

          <Stack
            height={60}
            width="100%"
            direction="row"
            justifyContent="end"
            alignItems="center"
            spacing={2}
          >
            {userTheme ? (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                sx={(theme) => ({
                  marginRight: 1,
                  borderRadius: 2,
                  border: 1,
                  borderColor: theme.palette.divider
                  // backgroundImage: gradientPrimary
                })}
                onClick={() => setUserTheme(false)}
              >
                <DarkModeIcon
                  sx={{ fontSize: "26px", color: "primary.main" }}
                />
              </IconButton>
            ) : (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                sx={(theme) => ({
                  marginRight: 1,
                  borderRadius: 2,
                  border: 1,
                  borderColor: theme.palette.divider
                  // backgroundImage: gradientPrimary
                })}
                onClick={() => setUserTheme(true)}
              >
                <WbSunnyIcon
                  sx={{
                    fontSize: "26px",
                    color: "primary.main"
                  }}
                />
              </IconButton>
            )}

            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              sx={(theme) => ({
                marginRight: 1,
                borderRadius: 2,
                border: 1,
                borderColor: theme.palette.divider
                // backgroundImage: gradientPrimary
              })}
              onClick={() => setUserTheme(true)}
            >
              <NotificationsIcon
                sx={{
                  fontSize: "26px",
                  color: "primary.main"
                }}
              />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          [`& .MuiDrawer-paper`]: {
            borderTop: 0,
            boxSizing: "border-box",
            marginTop: "64px"
          }
        }}
      >
        <Stack
          height="100%"
          // sx={{ backgroundColor: "#FFFFFF" }}
          justifyContent="space-between"
          pb="64px"
        >
          <List>
            {menu?.map((link, index) => (
              <React.Fragment key={index}>
                <ListItem
                  disablePadding
                  sx={{ display: "block" }}
                  onClick={() => navigate(`${link.url}`)}
                >
                  <ListItemButton
                    sx={[
                      {
                        minHeight: 48,
                        px: 2.5
                      },
                      open
                        ? {
                            justifyContent: "initial"
                          }
                        : {
                            justifyContent: "center"
                          }
                    ]}
                  >
                    <ListItemIcon
                      sx={[
                        {
                          minWidth: 0,
                          justifyContent: "center"
                        },
                        open
                          ? {
                              mr: 3
                            }
                          : {
                              mr: "auto"
                            }
                      ]}
                    >
                      <link.icon
                        sx={{ fontSize: "22px", fontWeight: "bolder" }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={link.name}
                      sx={[
                        open
                          ? {
                              opacity: 1,
                              fontWeight: "bolder"
                            }
                          : {
                              opacity: 0
                            }
                      ]}
                    />
                  </ListItemButton>
                </ListItem>
              </React.Fragment>
            ))}
          </List>
          <Stack
            direction="row"
            justifyContent={open ? "space-between" : "center"}
            alignItems="center"
            height={60}
            px={2}
            sx={{ borderTop: 1, borderColor: theme.palette.divider }}
          >
            <IconButton>
              <AccountCircleIcon sx={{ fontSize: "55px" }} />
            </IconButton>
            {open && (
              <IconButton>
                <MoreVertIcon sx={{ fontSize: "22px" }} />
              </IconButton>
            )}
          </Stack>
        </Stack>
      </Drawer>
      <Box
        component="main"
        sx={{ flexGrow: 1, 
          py: 3, px: { xs: 3, md: 2, lg: 2, xl: 15 } 
        }}
      >
        <DrawerHeader />
        <Outlet />
      </Box>
    </Box>
  );
}
