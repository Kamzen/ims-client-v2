import {
  Avatar,
  Box,
  Button,
  Grid,
  InputLabel,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField
} from "@mui/material";
import { Field, Form, Formik } from "formik";
import React, { useState } from "react";
import TextFieldWrapper from "../../components/form-inputs/TextFieldWrapper";
import { gradientPrimary } from "../../theme/theme";
import ReCaptcha from "../../components/form-inputs/ReCaptcha";
import { v4 as uuidv4 } from "uuid";
import * as Yup from "yup";
import SelectFieldWrapper from "../../components/form-inputs/SelectFieldWrapper";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RadioButtonGroupWrapper from "../../components/form-inputs/RadioButtonGroupWrapper";
import OTPInputModal from "../../components/modals/OTPInputModal";

function generateKey() {
  return uuidv4().slice(0, 6);
}

const PersonalInformation = ({ handleNextStep, formData, setFormData }) => {
  return (
    <>
      {/* <Typography variant="h4" mb={2}>
        Personal Information
      </Typography> */}
      <Formik
        initialValues={{
          title: formData?.title || "",
          firstName: formData?.firstName || "",
          lastName: formData?.lastName || "",
          email: formData?.email || "",
          cellphone: formData?.cellphone || "",
          password: formData?.password || "",
          confirmPassword: formData?.confirmPassword || ""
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
            .oneOf([Yup.ref("password"), null], "Passwords do not match")
        })}
        onSubmit={(values) => {
          setFormData((prevData) => {
            return {
              ...prevData,
              ...values
            };
          });

          handleNextStep();
        }}
        enableReinitialize
      >
        {({ handleSubmit }) => {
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

                <Grid item xs={12} md={12}>
                  <Stack width="100%" alignItems="end">
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleSubmit}
                    >
                      <ArrowForwardIcon fontSize="large" />
                    </Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

const OrganisationInformation = ({
  handleNextStep,
  handleBackStep,
  formData,
  setFormData
}) => {
  const cipcRegex = /^\d{4}\/\d{7}\/\d{2}$/;

  return (
    <>
      {/* <Typography variant="h4" mb={2}>
            Personal Information
          </Typography> */}
      <Formik
        initialValues={{
          organisationName: formData?.organisationName || "",
          cipcNumber: formData?.cipcNumber || "",
          sdlNumber: formData?.sdlNumber || "",
          venderClassification: formData?.venderClassification || "",
          programme: formData?.programme || "",
          confirmIncomeTax: formData?.confirmIncomeTax || "",
          incomeTax: formData?.incomeTax || ""
        }}
        validationSchema={Yup.object().shape({
          organisationName: Yup.string().required("Organisation name required"),
          cipcNumber: Yup.string()
            .required("CIPC number required")
            .matches(cipcRegex, "Invalid CIPC Number format (YYYY/#######/##)")
            .test(
              "valid-year",
              "Year cannot be greater than the currect year",
              (value) => {
                if (!value) return false;

                const year = value.split("/")[0];

                const currentYear = new Date().getFullYear();

                return parseInt(year) <= parseInt(currentYear);
              }
            )
            .test(
              "valid-type",
              "Last two digits must be between 06 and 31",
              (value) => {
                if (!value) return false;

                const lastTwonumbers = value.split("/")[2];

                if (!lastTwonumbers) return false;

                return lastTwonumbers >= 6 && lastTwonumbers <= 31;
              }
            ),
          sdlNumber: Yup.string()
            .required("SDL number required")
            .matches(
              /^[LN]\d{7}$/,
              "Invalid SDL Number format (L####### or N#######)"
            ),
          venderClassification: Yup.string().required(
            "Vendor classification required"
          ),
          programme: Yup.string().when("venderClassification", {
            is: "Bursary Benefiary",
            then: () => Yup.string().required("Programme required")
          }),
          confirmIncomeTax: Yup.string().required("Please select yes or no"),
          incomeTax: Yup.string().when("confirmIncomeTax", {
            is: "Yes",
            then: () =>
              Yup.string()
                .required("Income tax number required")
                .matches(
                  /^\d{10}$/,
                  "Income Tax Number must be exactly 10 digits"
                )
          })
        })}
        onSubmit={(values) => {
          setFormData((prevData) => {
            return {
              ...prevData,
              ...values
            };
          });
          handleNextStep();
        }}
        enableReinitialize
      >
        {({ values, handleSubmit }) => {
          return (
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12} md={12}>
                  <RadioButtonGroupWrapper
                    name="venderClassification"
                    label="Vender Classification"
                    options={[
                      "Bursary Benefiary",
                      "Board Member",
                      "Third Party"
                    ]}
                  />
                </Grid>

                {values.venderClassification === "Bursary Benefiary" && (
                  <Grid item xs={12} md={12}>
                    <SelectFieldWrapper
                      name="programme"
                      label="Programme"
                      options={[
                        { value: "Promgramme 1", label: "Promgramme 1" },
                        { value: "Promgramme 2", label: "Promgramme 2" },
                        { value: "Promgramme 3", label: "Promgramme 3" }
                      ]}
                    />
                  </Grid>
                )}

                <Grid item xs={12} md={12}>
                  <TextFieldWrapper
                    name="organisationName"
                    label="Name of Organisation"
                    placeholder="Name of Organisation"
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <TextFieldWrapper
                    name="cipcNumber"
                    label="CIPC Number"
                    placeholder="CIPC Number"
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <TextFieldWrapper
                    name="sdlNumber"
                    label="SDL Number"
                    placeholder="L#######/N#######"
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <RadioButtonGroupWrapper
                    name="confirmIncomeTax"
                    label="Do you have income tax number?"
                    options={["Yes", "No"]}
                  />

                  {values.confirmIncomeTax === "Yes" && (
                    <Grid item xs={12} md={12}>
                      <TextFieldWrapper
                        name="incomeTax"
                        label="Income Tax"
                        placeholder="Income Tax"
                      />
                    </Grid>
                  )}
                </Grid>

                <Grid item xs={12} md={12}>
                  <Stack
                    width="100%"
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleBackStep}
                    >
                      <ArrowBackIcon fontSize="large" />
                    </Avatar>
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleSubmit}
                    >
                      <ArrowForwardIcon fontSize="large" />
                    </Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

const BankingDetails = ({
  handleNextStep,
  handleBackStep,
  formData,
  setFormData
}) => {
  return (
    <>
      {/* <Typography variant="h4" mb={2}>
            Personal Information
          </Typography> */}
      <Formik
        initialValues={{
          bankName: formData?.bankName || "",
          branchName: formData.branchName || "",
          branchCode: formData?.branchCode || generateKey() || "",
          accountHolder: formData?.accountHolder || "",
          accountNumber: formData?.accountNumber || "",
          confirmAccountNumber: formData?.confirmAccountNumber || ""
        }}
        validationSchema={Yup.object().shape({
          bankName: Yup.string().required("Bank name required"),
          branchName: Yup.string().required("Branch name required"),
          branchCode: Yup.string().required("Branch code required"),
          accountHolder: Yup.string().required("Account holder required"),
          accountNumber: Yup.string().required("Account number required"),
          confirmAccountNumber: Yup.string()
            .required("Confirm account number required")
            .oneOf(
              [Yup.ref("accountNumber"), null],
              "Account numbers do not match"
            )
        })}
        onSubmit={(values) => {
          setFormData((prevData) => {
            return {
              ...prevData,
              ...values
            };
          });
          handleNextStep();
        }}
        enableReinitialize
      >
        {({ handleSubmit }) => {
          return (
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <SelectFieldWrapper
                    name="bankName"
                    label="Bank Name"
                    options={[
                      { value: "Capitec Bank", label: "Capitec Bank" },
                      { value: "Nedbank", label: "Nedbank" },
                      { value: "Standard Bank", label: "Standard Bank" }
                    ]}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <SelectFieldWrapper
                    name="branchName"
                    label="Branch Name"
                    options={[
                      { value: "Capitec Bank", label: "Capitec Bank" },
                      { value: "Nedbank", label: "Nedbank" },
                      { value: "Standard Bank", label: "Standard Bank" }
                    ]}
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <TextFieldWrapper
                    name="branchCode"
                    label="Branch Code"
                    placeholder="Branch Code"
                    disabled
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <TextFieldWrapper
                    name="accountHolder"
                    label="Account Holder"
                    placeholder="Account Holder"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="accountNumber"
                    label="Account Number"
                    placeholder="Account Number"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextFieldWrapper
                    name="confirmAccountNumber"
                    label="Confirm Account Number"
                    placeholder="Confirm Account Number"
                  />
                </Grid>

                <Grid item xs={12} md={12}>
                  <Stack
                    width="100%"
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleBackStep}
                    >
                      <ArrowBackIcon fontSize="large" />
                    </Avatar>
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleSubmit}
                    >
                      <ArrowForwardIcon fontSize="large" />
                    </Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

const SupportingDocuments = ({ handleBackStep, formData, setFormData }) => {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const [open, setOpen] = React.useState(false);

  function generateKey() {
    return uuidv4().slice(0, 6);
  }

  return (
    <>
      {/* <Typography variant="h4" mb={2}>
            Personal Information
          </Typography> */}
      <Formik
        initialValues={{
          userAgreementFile: formData?.userAgreementFile || null,
          bankLetterFile: formData?.bankLetterFile || null,
          captchakey: generateKey() || "",
          verifyCaptchaKey: ""
        }}
        validationSchema={Yup.object().shape({
          userAgreementFile: Yup.mixed()
            .required("Signed user agreement required")
            .test(
              "userAgreementFile",
              "File size must be less than 5MB",
              (value) => {
                return value?.size <= MAX_FILE_SIZE;
              }
            ),
          bankLetterFile: Yup.mixed()
            .required("Bank letter required")
            .test(
              "fileSize",
              "File size must be less than 5MB",
              (value) => value?.size <= MAX_FILE_SIZE
            ),
          verifyCaptchaKey: Yup.string()
            .required("Please enter the key")
            .oneOf([Yup.ref("captchakey"), null], "Invalid key")
        })}
        onSubmit={(values) => {
          setFormData((prevData) => {
            return {
              ...prevData,
              ...values
            };
          });

          setOpen(true);
        }}
        enableReinitialize
      >
        {({ handleSubmit }) => {
          //   console.log(values);
          return (
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12} md={12}>
                  <InputLabel sx={{ mb: 1 }}>
                    Upload Signed User Agreement
                  </InputLabel>
                  <Field name="userAgreementFile">
                    {({ field, form, meta }) => (
                      <TextField
                        type="file"
                        label="User Agreement"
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
                  <InputLabel sx={{ mb: 1 }}>
                    Upload Bank Confirmation Letter
                  </InputLabel>
                  <Field name="bankLetterFile">
                    {({ field, form, meta }) => (
                      <TextField
                        type="file"
                        label="Bank Letter"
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
                  <ReCaptcha name="captchakey" />
                </Grid>

                <OTPInputModal open={open} setOpen={setOpen} />

                <Grid item xs={12} md={12}>
                  <Stack
                    width="100%"
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Avatar
                      sx={{
                        borderRadius: "8px",
                        width: 80,
                        height: 40,
                        backgroundImage: gradientPrimary
                      }}
                      onClick={handleBackStep}
                    >
                      <ArrowBackIcon fontSize="large" />
                    </Avatar>
                    <Button
                      variant="contained"
                      sx={{ backgroundImage: gradientPrimary, width: 80 }}
                      onClick={handleSubmit}
                    >
                      Register
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

const ServiceProviderRegister = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState();

  const steps = [
    "Personal Information",
    "Organisation Information",
    "Banking Details",
    "Supporting Documents"
  ];

  const handleNextStep = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBackStep = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  return (
    <>
      <Box sx={{ width: "100%", mb: 2, mt: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      {activeStep === 0 && (
        <PersonalInformation
          handleNextStep={handleNextStep}
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {activeStep === 1 && (
        <OrganisationInformation
          handleNextStep={handleNextStep}
          handleBackStep={handleBackStep}
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {activeStep === 2 && (
        <BankingDetails
          handleNextStep={handleNextStep}
          handleBackStep={handleBackStep}
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {activeStep === 3 && (
        <SupportingDocuments
          handleBackStep={handleBackStep}
          formData={formData}
          setFormData={setFormData}
        />
      )}
    </>
  );
};

export default ServiceProviderRegister;
