import {
  Button,
  Card,
  Chip,
  Grid,
  IconButton,
  LinearProgress,
  linearProgressClasses,
  Paper,
  Stack,
  styled,
  Typography
} from "@mui/material";
import React from "react";
import CustomDataGrid from "../../theme/customazations/CustomDataGrid";
import { useNavigate } from "react-router-dom";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import VerifiedIcon from "@mui/icons-material/Verified";
import ScheduleIcon from "@mui/icons-material/Schedule";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import InvoiceOverviewCardDetails from "../../components/invoice/InvoiceOverviewCardDetails";
import { gradientPrimary } from "../../theme/theme";

const Invoice = () => {
  const navigate = useNavigate();

  function renderStatus(status) {
    const colors = {
      Approved: "success",
      Rejected: "error",
      Submitted: "default",
      Resubmitted: "info"
    };

    return (
      <Chip
        label={status}
        variant="outlined"
        color={colors[status]}
        size="small"
      />
    );
  }

  function renderActionButtons(params) {
    return (
      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        alignItems="center"
      >
        <IconButton
          onClick={() => {
            navigate(`/invoice/${params.row.id}`);
          }}
        >
          <VisibilityIcon color="info" />
        </IconButton>
        <IconButton>
          <FileDownloadIcon color="secondary" />
        </IconButton>
        <IconButton>
          <DeleteForeverIcon color="error" />
        </IconButton>
      </Stack>
    );
  }

  const columns = [
    {
      field: "invoiceNumber",
      headerName: "Invoice NO#",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "PONumber",
      headerName: "PO Number",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 80
    },
    {
      field: "projectName",
      headerName: "Project Name",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 100
    },
    {
      field: "companyName",
      headerName: "Company Name",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 100
    },
    {
      field: "amount",
      headerName: "Amount",
      headerAlign: "center",
      align: "center",
      // flex: 1,
      minWidth: 50
    },
    {
      field: "status",
      headerName: "Status",
      headerAlign: "center",
      align: "center",
      // flex: 1,
      minWidth: 50,
      renderCell: (params) => renderStatus(params.value)
    },
    {
      field: "dateCreated",
      headerName: "Date Created",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 100
    },
    {
      field: "dateUpdated",
      headerName: "Date Updated",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 100
    },
    {
      field: "actions",
      headerName: "Action",
      flex: 1.5,
      minWidth: 100,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => renderActionButtons(params)
    }
  ];

  const rows = [
    {
      id: 1,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 2,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 3,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toLocaleDateString(),
      dateUpdated: new Date().toLocaleDateString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 4,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 5,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 6,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 7,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 8,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 9,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 10,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 11,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 12,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 13,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 14,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    },
    {
      id: 15,
      invoiceNumber: "1001",
      PONumber: "PO/30-12-2025",
      projectName: "Bursary WBE",
      companyName: "SmartPro Solutions",
      amount: "R 260 000",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      status: "Approved",
      dailyOrders: [
        65, 72, 68, 82, 75, 78, 88, 95, 89, 85, 92, 85, 88, 91, 87, 85, 89, 92,
        95, 88, 85, 90, 92, 89, 86, 88, 91, 94, 90, 87
      ]
    }
  ];

  const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
      backgroundColor: theme.palette.grey[200]
    },
    [`& .${linearProgressClasses.bar}`]: {
      borderRadius: 5,
      backgroundImage: `linear-gradient(
        to right,
        blue 0%,
        blue 30%,
        red 30%,
        red 80%,
        yellow 80%,
        yellow 100%
      )`
    }
  }));

  return (
    <Stack spacing={2}>
      <Grid container>
        <Grid xs={12} md={9}>
          <Stack
            component={Paper}
            borderRadius={3}
            direction="row"
            alignItems="center"
            height={150}
          >
            <Grid container>
              <InvoiceOverviewCardDetails
                title="Total Invoice"
                icon={<ReceiptLongIcon sx={{ color: "primary.main" }} />}
                increase={13}
                total={"200k"}
              />

              <InvoiceOverviewCardDetails
                title="Paid Invoice"
                icon={<VerifiedIcon sx={{ color: "success.main" }} />}
                increase={27}
                total={"987"}
              />

              <InvoiceOverviewCardDetails
                title="Pending Invoice"
                icon={<ScheduleIcon sx={{ color: "warning.main" }} />}
                increase={33}
                total={"657"}
              />

              <InvoiceOverviewCardDetails
                title="Rejected Invoice"
                icon={<ThumbDownOffAltIcon sx={{ color: "error.main" }} />}
                increase={33}
                total={"657"}
              />
            </Grid>
          </Stack>
        </Grid>
        <Grid xs={12} md={3} pl={2}>
          <Stack
            height={150}
            component={Paper}
            borderRadius={3}
            justifyContent="center"
            padding={2}
          >
            <Typography>Total Receivables</Typography>
            <BorderLinearProgress variant="determinate" value={50} />
          </Stack>
        </Grid>
      </Grid>
      <Stack spacing={2} component={Card} padding={2} justifyContent="center">
        <Stack
          height={60}
          sx={(theme) => ({
            borderBottom: 1,
            borderColor: theme.palette.divider
          })}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          padding={2}
          spacing={2}
          borderBottom={1}
          borderRadius={3}
        >
          <Typography fontSize={20} fontWeight="bolder">
            Invoices
          </Typography>
          <Button
            variant="contained"
            sx={{
              width: 200,
              backgroundImage: gradientPrimary,
              color: "#FFFFFF"
            }}
            onClick={() => navigate(`/addInvoice`)}
          >
            New Invoice
          </Button>
        </Stack>
        <CustomDataGrid columns={columns} rows={rows} />
      </Stack>
    </Stack>
  );
};

export default Invoice;
