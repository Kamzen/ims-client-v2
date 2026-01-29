import {
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import React from "react";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import InvoiceItemDetail from "./InvoiceItemDetail";
import GroupIcon from "@mui/icons-material/Group";
import ChecklistIcon from "@mui/icons-material/Checklist";
import InvoiceChecklist from "./InvoiceChecklist";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from '@mui/icons-material/Edit';
import {
  gradientError,
  gradientPrimary,
} from "../../theme/theme";

const InvoiceDetailView = () => {
  return (
    <Stack width="100%" justifyContent="center" alignItems="center" mt={3}>
      <Stack
        component={Paper}
        width="90%"
        borderRadius={3}
        elevation={0}
        sx={(theme) => ({
          borderWidth: "1px",
          borderColor: theme.palette.divider
        })}
        // spacing={2}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={(theme) => ({
            borderBottom: 1,
            borderColor: theme.palette.divider
          })}
        >
          <Stack
            height={60}
            direction="row"
            alignItems="center"
            padding={2}
            spacing={2}
          >
            <Typography fontSize={20} fontWeight="bolder">
              Invoice:{" "}
            </Typography>
            <Typography fontWeight="lighter" fontSize={18}>
              #100001
            </Typography>

            <Chip variant="outlined" color="success" label="Approved" />
          </Stack>
          <Stack padding={2} direction="row" spacing={2}>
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
            <Button
              variant="contained"
              color="warning"
              sx={{ color: "#FFFFFF" }}
            >
              View History
            </Button>
          </Stack>
        </Stack>
        <Grid container spacing={2} p={2}>
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <ShoppingBagIcon
                fontSize="large"
                sx={{ color: "primary.main" }}
              />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Project Details
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              {/* <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Invoice Date" detail="26/02/2025" />
              </Grid> */}
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Project Code" detail="PRJ-2024-001" />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Project Name"
                  detail="Bursary Project"
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="PO Number" detail="PO-2024-0123" />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <LocalAtmIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Invoice Details
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Invoice Date" detail="26/02/2025" />
              </Grid>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Invoice Amount" detail="R200000.78" />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Invoice Programe" detail="Bursary" />
              </Grid>
            </Grid>
          </Grid>

          {/* <Grid
            item
            xs={12}
            md={12}
            sx={(theme) => ({
              borderBottom: 1,
              borderColor: theme.palette.
            })}
          ></Grid> */}

          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <AccountBalanceIcon
                fontSize="large"
                sx={{ color: "primary.main" }}
              />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Bank Details
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Bank Name" detail="Capitec Bank" />
              </Grid>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Bank Account Holder Name"
                  detail="TT Makamu"
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail title="Branch Code" detail="4710010" />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Bank Account Number"
                  detail="1234567890"
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <GroupIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Service Provider Details
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Vender Classification"
                  detail="Third Party"
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Organisation Name"
                  detail="SmartPro Solutions"
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="CIPC Number"
                  detail="2025/2017027/03"
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <InvoiceItemDetail
                  title="Tax Number (Optional)"
                  detail="1234567890"
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} md={12}>
            <Stack direction="row" spacing={2} alignItems="center" mb={1}>
              <ChecklistIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Invoice Checklist
              </Typography>
            </Stack>

            <InvoiceChecklist />
          </Grid>

          <Grid item xs={12} md={12}>
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              mb={1}
              justifyContent="end"
            >
              <Button
                variant="outlined"
                color="error"
                sx={{
                  backgroundImage: gradientError,
                  color: "#FFFFFF",
                  width: 200
                }}
              >
                Reject Invoice
              </Button>
              <Button
                variant="outlined"
                color="primary"
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "#FFFFFF",
                  width: 200
                }}
              >
                Approve Invoice
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  );
};

export default InvoiceDetailView;
