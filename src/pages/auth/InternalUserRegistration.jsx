import { Button, Grid, TextField } from "@mui/material";
import { Field, Form, Formik } from "formik";
import React from "react";
import TextFieldWrapper from "../../components/form-inputs/TextFieldWrapper";
import { gradientPrimary } from "../../theme/theme";
import * as Yup from "yup";
import SelectFieldWrapper from "../../components/form-inputs/SelectFieldWrapper";

const InternalUserRegistration = () => {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  return (
    <>
      {/* <Typography
        variant="h4"
        mb={2}
        color="primary"
      >
        Internal User Registration
      </Typography> */}
      <Formik
        initialValues={{
          title: "",
          firstName: "",
          lastName: "",
          email: "",
          cellphone: "",
          password: "",
          confirmPassword: "",
          department: "",
          role: "",
          signatureFile: null
        }}
        validationSchema={Yup.object().shape({
          title: Yup.string().required("Title required"),
          firstName: Yup.string()
            .required("First Name required")
            .max(30, "First Name must exceed 30 characters"),
          lastName: Yup.string()
            .required("Last Name required")
            .max(30, "Last Name must exceed 30 characters"),
          email: Yup.string()
            .required("Email required")
            .email("Please prodive a valid email format"),
          cellphone: Yup.string()
            .required("Cellphone number required")
            .matches(
              /^(?:\+27|0)[1-9][0-9]{8}$/,
              "Invalid South African phone number"
            ),
          password: Yup.string()
            .required("Password number required")
            .min(8, "Password must contain at least 8 characters"),
          confirmPassword: Yup.string()
            .required("Confirm password required")
            .oneOf([Yup.ref("password"), null], "Passwords do not match"),
          department: Yup.string().required("Department required"),
          role: Yup.string().required("Role required"),
          signatureFile: Yup.string()
            .required("Signature file required")
            .test(
              "fileSize",
              "File size must be less than 5MB",
              (value) => value && value.size <= MAX_FILE_SIZE
            )
        })}
        enableReinitialize
      >
        {() => {
          return (
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12} md={12}>
                  <SelectFieldWrapper
                    name="title"
                    label="Title"
                    options={[
                      { value: "Mr", label: "Mr" },
                      { value: "Mrs", label: "Mrs" },
                      { value: "Dr", label: "Dr" }
                    ]}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="firstName"
                    label="FirstName"
                    placeholder="FirstName"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="lastName"
                    label="LastName"
                    placeholder="LastName"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="email"
                    label="Email"
                    placeholder="user@test.com"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="cellphone"
                    label="Cellphone Number"
                    placeholder="eg. +27797216016"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="password"
                    label="Password"
                    type="password"
                    placeholder="********"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    placeholder="********"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <SelectFieldWrapper
                    name="department"
                    label="Department"
                    options={[
                      { value: "Mr", label: "Mr" },
                      { value: "Mrs", label: "Mrs" },
                      { value: "Dr", label: "Dr" }
                    ]}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SelectFieldWrapper
                    name="role"
                    label="Role"
                    options={[
                      { value: "Mr", label: "Mr" },
                      { value: "Mrs", label: "Mrs" },
                      { value: "Dr", label: "Dr" }
                    ]}
                  />
                </Grid>
                <Grid item xs={12} md={12}>
                  <Field name="signatureFile">
                    {({ field, form, meta }) => (
                      <TextField
                        type="file"
                        label="Upload Signature"
                        InputLabelProps={{
                          shrink: true
                        }}
                        // inputProps={{
                        //   accept:
                        //     ".doc, .docx, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        // }}
                        error={meta.touched && meta.error}
                        helperText={meta.touched && meta.error && meta.error}
                        fullWidth
                        onChange={(event) => {
                          form.setFieldValue(
                            field.name,
                            event.currentTarget.files[0]
                          );
                        }}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} md={12}>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ backgroundImage: gradientPrimary }}
                    type="submit"
                  >
                    Register
                  </Button>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

export default InternalUserRegistration;
