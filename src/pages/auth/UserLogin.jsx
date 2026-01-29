import {
  Button,
  Card,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  InputLabel,
  Link,
  Stack,
  Typography
} from "@mui/material";
import { Form, Formik } from "formik";
import React from "react";
import TextFieldWrapper from "../../components/form-inputs/TextFieldWrapper";
import { gradientPrimary } from "../../theme/theme";
import whiteLogo from "../../assets/images/white_bg_white_color.png";
import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import ReCaptcha from "../../components/form-inputs/ReCaptcha";
import { v4 as uuidv4 } from "uuid";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import LoginIcon from "@mui/icons-material/Login";

const UserLogin = () => {
  const navigate = useNavigate();

  function generateKey() {
    return uuidv4().slice(0, 6);
  }

  return (
    <Stack
      width="100%"
      height={"90vh"}
      justifyContent="center"
      alignItems="center"
    >
      <Stack
        width="60%"
        direction="row"
        margin="auto"
        minHeight="55vh"
        component={Card}
        borderRadius={6}
        elevation={1}
        // spacing={2}
      >
        <Stack
          width="50%"
          justifyContent="center"
          alignItems="center"
          padding={5}
        >
          <Typography variant="h4">Sign in</Typography>
          <Formik
            initialValues={{
              email: "",
              password: "",
              captchakey: generateKey() || "",
              verifyCaptchaKey: ""
            }}
            validationSchema={Yup.object().shape({
              email: Yup.string()
                .required("Email required")
                .email("Please prodive a valid email format"),
              password: Yup.string().required("Password required"),
              verifyCaptchaKey: Yup.string()
                .required("Please enter the key")
                .oneOf([Yup.ref("captchakey"), null], "Invalid key")
            })}
            enableReinitialize
          >
            {() => {
              return (
                <Form>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={12}>
                      <InputLabel>Email</InputLabel>
                      <TextFieldWrapper
                        name="email"
                        label="Email"
                        placeholder="user@email.com"
                        sx={{ mt: 2 }}
                        icon={<PersonIcon />}
                      />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <InputLabel>Password</InputLabel>
                        <Link
                          sx={{ textDecoration: "none", cursor: "pointer" }}
                          // onClick={() => navigate("/forgotPassword")}
                        >
                          Forgot Password
                        </Link>
                      </Stack>
                      <TextFieldWrapper
                        type="password"
                        name="password"
                        label="Password"
                        placeholder="********"
                        sx={{ mt: 2 }}
                        icon={<LockOpenIcon />}
                      />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <FormControlLabel
                        control={<Checkbox defaultChecked />}
                        label={
                          <Typography variant="body1">Remember Me</Typography>
                        }
                      />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <ReCaptcha name="captchakey" />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{ backgroundImage: gradientPrimary }}
                        startIcon={<LoginIcon />}
                        type="submit"
                      >
                        Login
                      </Button>
                    </Grid>
                  </Grid>
                </Form>
              );
            }}
          </Formik>
        </Stack>

        <Stack
          width="50%"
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
            onClick={() => navigate("/register")}
          >
            Register
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default UserLogin;
