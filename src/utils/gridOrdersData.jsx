import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
// import { SparkLineChart } from "@mui/x-charts/SparkLineChart";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { IconButton, Stack } from "@mui/material";


// function getDaysInMonth(month, year) {
//   const date = new Date(year, month, 0);
//   const monthName = date.toLocaleDateString("en-US", {
//     month: "short"
//   });
//   const daysInMonth = date.getDate();
//   const days = [];
//   let i = 1;
//   while (days.length < daysInMonth) {
//     days.push(`${monthName} ${i}`);
//     i += 1;
//   }
//   return days;
// }

// function renderSparklineCell(params) {
//   const data = getDaysInMonth(4, 2024);
//   const { value, colDef } = params;

//   if (!value || value.length === 0) {
//     return null;
//   }

//   return (
//     <div style={{ display: "flex", alignItems: "center", height: "100%" }}>
//       <SparkLineChart
//         data={value}
//         width={colDef.computedWidth || 100}
//         height={32}
//         plotType="bar"
//         showHighlight
//         showTooltip
//         colors={["hsl(210, 98%, 42%)"]}
//         xAxis={{
//           scaleType: "band",
//           data
//         }}
//       />
//     </div>
//   );
// }

function renderStatus(status) {
  const colors = {
    Approved: "success",
    Rejected: "error",
    Submitted: "default",
    Resubmitted: "info"
  };

  return <Chip label={status} color={colors[status]} size="small" />;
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
          return (window.location = `/invoice/${params.row.id}`);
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

export function renderAvatar(params) {
  if (params.value == null) {
    return "";
  }

  return (
    <Avatar
      sx={{
        backgroundColor: params.value.color,
        width: "24px",
        height: "24px",
        fontSize: "0.85rem"
      }}
    >
      {params.value.name.toUpperCase().substring(0, 1)}
    </Avatar>
  );
}

export const columns = [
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

export const rows = [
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
