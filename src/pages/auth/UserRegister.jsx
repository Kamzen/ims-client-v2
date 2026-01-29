import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography
} from "@mui/material";
import React from "react";
import { gradientPrimary, gradientSecondary } from "../../theme/theme";
import whiteLogo from "../../assets/images/white_bg_white_color.png";
import ServiceProviderRegister from "./ServiceProviderRegister";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import PersonIcon from "@mui/icons-material/Person";
import PhotoCameraFrontIcon from "@mui/icons-material/PhotoCameraFront";
import InternalUserRegistration from "./InternalUserRegistration";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`
  };
}

const UserRegister = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Stack
      width="100%"
      height={"98vh"}
      justifyContent="center"
      alignItems="center"
    >
      <Stack
        width="75%"
        direction="row"
        margin="auto"
        minHeight="50vh"
        component={Card}
        // spacing={2}
        borderRadius={6}
        elevation={1}
      >
        <Stack
          width="60%"
          justifyContent="center"
          alignItems="center"
          padding={5}
        >
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
                indicatorColor="secondary"
                sx={{
                  backgroundImage: gradientPrimary,

                  borderRadius: 2,
                  ".MuiTab-root": {
                    transition: "background-color 0.3s ease",
                    color: "#FFFFFF"
                  },
                  ".Mui-selected": {
                    backgroundImage: gradientSecondary,
                    color: "#FFFFFF",
                    fontWeight: "bolder"
                  }
                }}
              >
                <Tab
                  label="Service Provider"
                  {...a11yProps(0)}
                  icon={<ContactMailIcon fontSize="large" />}
                  iconPosition="start"
                />
                <Tab
                  label="Internal User"
                  {...a11yProps(1)}
                  icon={<PersonIcon fontSize="large" />}
                  iconPosition="start"
                />
                <Tab
                  label="Board Member"
                  {...a11yProps(2)}
                  icon={<PhotoCameraFrontIcon fontSize="large" />}
                  iconPosition="start"
                />
              </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
              <ServiceProviderRegister />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <InternalUserRegistration />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <InternalUserRegistration />
            </CustomTabPanel>
          </Box>
        </Stack>

        <Stack
          width="40%"
          justifyContent="center"
          alignItems="center"
          sx={{
            backgroundImage: gradientPrimary,
            // borderTopRightRadius: 10,
            // borderBottomRightRadius: 10,
            // borderTopLeftRadius: 100,
            // borderBottomLeftRadius: 100
          }}
          spacing={1}
        >
          <img src={whiteLogo} alt="Logo" width={150} height={150} />
          <Typography
            variant="h4"
            sx={{ color: "#FFFFFF", fontWeight: "bolder" }}
          >
            Hello, Stakeholder
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#FFFFFF", fontWeight: "bolder" }}
          >
            Welcome back, Sign in to continue to FASSET Invoice Management
            System
          </Typography>
          <Divider>CENTER</Divider>
          <Button
            variant="outlined"
            sx={{
              color: "#FFFFFF",
              fontWeight: "bolder",
              borderColor: "#FFFFFF"
            }}
          >
            Register
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default UserRegister;
