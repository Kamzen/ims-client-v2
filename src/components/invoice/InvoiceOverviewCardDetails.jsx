import { Divider, Grid, IconButton, Stack, Typography } from "@mui/material";
import React from "react";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import CallMadeIcon from "@mui/icons-material/CallMade";

const InvoiceOverviewCardDetails = ({ icon, title, total, increase }) => {
  return (
    <Grid item xs={12} md={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack
          justifyContent="center"
          alignItems="center"
          padding={2}
          width="100%"
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <IconButton
              sx={(theme) => ({
                border: 1,
                borderColor: theme.palette.divider
              })}
            >
              {icon}
            </IconButton>
            <Typography>{title}</Typography>
          </Stack>
          <Stack width="90%">
            <Typography
              fontSize={40}
              textAlign="center"
              letterSpacing={0.3}
            //   color="primary"
              fontWeight="bolder"
            >
              {total}
            </Typography>
            <Stack direction="row" alignItems="center" justifyContent="center">
              <CallMadeIcon sx={{ color: "success.main" }} />
              <Typography fontSize={10} color="success" fontWeight="lighter">
                {`+ ${increase} this month`}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
        <Divider
          orientation="vertical"
          // flexItem
          sx={{
            borderColor: "#ccc",
            height: 80,
            alignSelf: "center"
          }}
        />
      </Stack>
    </Grid>
  );
};

export default InvoiceOverviewCardDetails;
