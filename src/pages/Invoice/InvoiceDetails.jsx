import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import InvoiceDetailView from "../../components/invoice/InvoiceDetailView";

export default function InvoiceDetails() {
  // const [activeStep, setActiveStep] = React.useState(0);

  const activeStep = 0;

  // const handleNext = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep + 1);
  // };

  // const handleBack = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep - 1);
  // };

  const steps = [
    "Project Admistrator",
    "Project Specialist",
    "Project Manager",
    "Finance Manager",
    "CFO",
    "CEO"
  ];

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label) => {
            return (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === 0 && <InvoiceDetailView />}
      </Box>
    </>
  );
}
