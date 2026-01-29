import { Box, Button, Card, CardContent, Divider, Grid, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ChecklistIcon from "@mui/icons-material/Checklist";
import { gradientPrimary } from "../../theme/theme";
import React from "react";
import Chip from "@mui/material/Chip";
import EditIcon from "@mui/icons-material/Edit";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

const initialValues = {
  projectCode: "",
  projectName: "",
  poNumber: "",
  invoiceDate: "",
  invoiceAmount: "",
  invoiceProgramme: "",
  bankName: "",
  bankAccountHolder: "",
  branchCode: "",
  bankAccountNumber: "",
  vendorClassification: "",
  organisationName: "",
  cipcNumber: "",
  taxNumber: "",
  checklist: {
    invoiceDoc: false,
    poDoc: false,
    bankLetter: false
  }
};

const validationSchema = Yup.object({
  projectCode: Yup.string().required("Required"),
  projectName: Yup.string().required("Required"),
  poNumber: Yup.string().required("Required"),
  invoiceDate: Yup.string().required("Required"),
  invoiceAmount: Yup.string().required("Required"),
  invoiceProgramme: Yup.string().required("Required"),
  bankName: Yup.string().required("Required"),
  bankAccountHolder: Yup.string().required("Required"),
  branchCode: Yup.string().required("Required"),
  bankAccountNumber: Yup.string().required("Required"),
  vendorClassification: Yup.string().required("Required"),
  organisationName: Yup.string().required("Required"),
  cipcNumber: Yup.string().required("Required"),
  taxNumber: Yup.string(),
  checklist: Yup.object({
    invoiceDoc: Yup.boolean().oneOf([true], "Invoice document required"),
    poDoc: Yup.boolean().oneOf([true], "PO document required"),
    bankLetter: Yup.boolean().oneOf([true], "Bank letter required")
  })
});

const TextFieldWrapper = ({ field, form, ...props }) => (
  <FormControl
    fullWidth
    error={form.touched[field.name] && Boolean(form.errors[field.name])}
    margin="normal"
  >
    <TextField {...field} {...props} />
    {form.touched[field.name] && form.errors[field.name] && (
      <FormHelperText>{form.errors[field.name]}</FormHelperText>
    )}
  </FormControl>
);

const AddEditInvoice = () => {
  return (
    <Box maxWidth="900px" mx="auto" mt={3}>
      <Card sx={{
        borderRadius: 2,
        boxShadow: 3
      }}>
        <CardContent>
          <Typography variant="h5" mb={2}>
            Add Invoice
          </Typography>
          <Stack
            height={60}
            direction="row"
            alignItems="center"
            padding={2}
            spacing={2}
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              mb: 3
            }}
          >
            <Typography fontSize={20} fontWeight="bolder">
              Edit Invoice:{" "}
            </Typography>
            <Typography fontWeight="lighter" fontSize={18}>
              #100001
            </Typography>

            <Chip variant="outlined" color="success" label="Approved" />
          </Stack>
          <Stack padding={2} direction="row" spacing={2} mb={3}>
            <Button
              variant="contained"
              sx={{
                backgroundImage: gradientPrimary,
                color: "#FFFFFF"
              }}
              startIcon={<EditIcon />}
            >
              Edit Invoice
            </Button>
            <Button variant="contained" color="warning" sx={{ color: "#FFFFFF" }}>
              View History
            </Button>
          </Stack>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <Form>
                <Grid container spacing={4}>
                  {/* Project Details */}
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Project Details
                    </Typography>
                    <Field
                      name="projectCode"
                      label="Project Code"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="projectName"
                      label="Project Name"
                      component={TextFieldWrapper}
                    />
                  </Grid>

                  {/* Invoice Details */}
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Invoice Details
                    </Typography>
                    <Field
                      name="poNumber"
                      label="PO Number"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="invoiceDate"
                      label="Invoice Date"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="invoiceAmount"
                      label="Invoice Amount"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="invoiceProgramme"
                      label="Invoice Programme"
                      component={TextFieldWrapper}
                    />
                  </Grid>

                  {/* Bank Details */}
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Bank Details
                    </Typography>
                    <Field
                      name="bankName"
                      label="Bank Name"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="bankAccountHolder"
                      label="Bank Account Holder"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="branchCode"
                      label="Branch Code"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="bankAccountNumber"
                      label="Bank Account Number"
                      component={TextFieldWrapper}
                    />
                  </Grid>

                  {/* Service Provider Details */}
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Service Provider Details
                    </Typography>
                    <Field
                      name="vendorClassification"
                      label="Vendor Classification"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="organisationName"
                      label="Organisation Name"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="cipcNumber"
                      label="CIPC Number"
                      component={TextFieldWrapper}
                    />
                    <Field
                      name="taxNumber"
                      label="Tax Number"
                      component={TextFieldWrapper}
                    />
                  </Grid>

                  {/* Invoice Checklist */}
                  <Grid item xs={12}>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Invoice Checklist
                    </Typography>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={values.checklist.invoiceDoc}
                          onChange={(event) =>
                            setFieldValue("checklist.invoiceDoc", event.target.checked)}
                        />
                      }
                      label="Invoice Document"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={values.checklist.poDoc}
                          onChange={(event) =>
                            setFieldValue("checklist.poDoc", event.target.checked)}
                        />
                      }
                      label="PO Document"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={values.checklist.bankLetter}
                          onChange={(event) =>
                            setFieldValue("checklist.bankLetter", event.target.checked)}
                        />
                      }
                      label="Bank Letter"
                    />
                  </Grid>

                  {/* Actions */}
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      sx={{
                        backgroundImage: gradientPrimary,
                        color: "#FFFFFF"
                      }}
                      type="submit"
                      disabled={isSubmitting}
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddEditInvoice;
