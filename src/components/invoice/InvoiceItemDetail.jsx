import { Paper, Stack, Typography } from "@mui/material";
import React from "react";

const InvoiceItemDetail = ({ title, detail }) => {
  return (
    <Stack
      component={Paper}
      width="100%"
      borderRadius={3}
      padding={2}
      sx={(theme) => ({ bgcolor: theme.palette.background })}
    >
      <Typography sx={{ fontWeight: "lighter" }}>{title}</Typography>
      <Typography fontWeight="bolder" fontSize={15}>
        {detail}
      </Typography>
    </Stack>
  );
};

export default InvoiceItemDetail;
