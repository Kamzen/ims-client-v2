import {
  Button,
  Card,
  Grid,
  InputLabel,
  Stack,
  Typography
} from "@mui/material";
import { Form, Formik } from "formik";
import React from "react";
import TextFieldWrapper from "../../components/form-inputs/TextFieldWrapper";
import { gradientPrimary } from "../../theme/theme";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import whiteLogo from "../../assets/images/white_bg_white_color.png";
import { v4 as uuidv4 } from "uuid";
import * as Yup from "yup";

const ResetPassword = () => {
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
        width={{ xs: "100%", md: "40%", xl: "35%" }}
        margin="auto"
        minHeight="55vh"
        component={Card}
        // spacing={2}
      >
        <Stack
          sx={{ backgroundImage: gradientPrimary, width: "100%" }}
          padding={2}
          alignItems="center"
        >
          <img src={whiteLogo} alt="Logo" width={165} height={165} />
        </Stack>
        <Stack justifyContent="center" alignItems="center" padding={5}>
          <Typography variant="h4" textAlign="center" color="primary">
            Reset Password
          </Typography>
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
                      <InputLabel>New Password</InputLabel>
                      <TextFieldWrapper
                        type="password"
                        name="password"
                        label="New Password"
                        placeholder="********"
                        sx={{ mt: 2 }}
                        icon={<LockOpenIcon />}
                      />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <InputLabel>Confirm Password</InputLabel>
                      <TextFieldWrapper
                        type="password"
                        name="confirmPassword"
                        label="Confirm Password"
                        placeholder="********"
                        sx={{ mt: 2 }}
                        icon={<LockOpenIcon />}
                      />
                    </Grid>
                    <Grid item xs={12} md={12}>
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{ backgroundImage: gradientPrimary }}
                        type="submit"
                      >
                        Reset Password
                      </Button>
                    </Grid>
                  </Grid>
                </Form>
              );
            }}
          </Formik>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ResetPassword;
