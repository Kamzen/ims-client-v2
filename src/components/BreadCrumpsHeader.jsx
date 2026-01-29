import { Divider, IconButton, Stack, Typography } from "@mui/material";
import React from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const BreadCrumpsHeader = () => {
  return (
    <Stack
      width="100%"
      direction="row"
      sx={(theme) => ({
        borderBottom: 2,
        borderColor: theme.palette.divider
      })}
      padding={2}
      spacing={2}
    >
      <IconButton
        sx={(theme) => ({ border: 1, borderColor: theme.palette.divider })}
      >
        <ArrowBackIosNewIcon
          sx={{
            fontSize: "30px",
            fontWeight: "bolder"
          }}
        />
      </IconButton>
      <Divider
        orientation="vertical"
        flexItem
        sx={(theme) => ({
          border: "0.5em",
          opacity: 0.8,
          borderColor: theme.palette.divider
        })}
      />
      <Stack direction="row" spacing={1} alignItems="center">
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: "bolder"
          }}
        >
          Invoice
        </Typography>
        <IconButton disableRipple>
          <ArrowForwardIosIcon />
        </IconButton>
        <Typography sx={{ color: "lightgray", fontWeight: "bolder" }}>
          Invoice #101
        </Typography>
      </Stack>
    </Stack>
  );
};

export default BreadCrumpsHeader;
