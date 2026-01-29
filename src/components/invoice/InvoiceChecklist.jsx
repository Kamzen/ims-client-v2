import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Paper } from "@mui/material";

export default function InvoiceChecklist() {
  return (
    <Accordion
      variant="outlined"
      sx={{
        border: "none",
        borderRadius: 3,
        overflow: "hidden"
      }}
      component={Paper}
    >
      <AccordionSummary
        expandIcon={
          <ExpandMoreIcon fontSize="large" sx={{ fontWeight: "bolder" }} />
        }
        sx={{
          minHeight: 75,
          borderRadius: 3,
          border: "none",
          "& .MuiAccordionSummary-content": {
            margin: 0,
            alignItems: "center",
          }
        }}
      >
        <Typography fontSize={15} fontWeight="bolder">
          Invoice Checklist
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
        malesuada lacus ex, sit amet blandit leo lobortis eget.
      </AccordionDetails>
    </Accordion>
  );
}
