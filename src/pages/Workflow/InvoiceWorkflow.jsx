import { Button, Stack } from "@mui/material";
import React from "react";
// import BreadCrumpsHeader from "../../components/BreadCrumpsHeader";
import CustomDataGrid from "../../theme/customazations/CustomDataGrid";
// import { useNavigate } from "react-router-dom";

const Workflow = () => {
  // const navigate = useNavigate();

  function renderActionButtons() {
    return (
      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        alignItems="center"
        p={1}
      >
        <Button variant="outlined" color="primary">
          Edit
        </Button>
        <Button variant="outlined" color="error">
          Delete
        </Button>
        <Button variant="outlined" color="secondary">
          View Workflow
        </Button>
      </Stack>
    );
  }

  const columns = [
    {
      field: "invoiceType",
      headerName: "Invoice Type",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "invoiceDescription",
      headerName: "Invoice Description",
      headerAlign: "center",
      align: "center",
      flex: 1,
      minWidth: 80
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
      invoiceType: "Benefiary Grants",
      invoiceDescription: "Description here",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString()
    },
    {
      id: 1,
      invoiceType: "Board Member",
      invoiceDescription: "Description here",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString()
    },
    {
      id: 2,
      invoiceType: "Third Party",
      invoiceDescription: "Description here",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString()
    }
  ];

  return (
    <Stack spacing={2}>
      {/* <BreadCrumpsHeader /> */}
      <CustomDataGrid columns={columns} rows={rows} />
    </Stack>
  );
};

export default Workflow;
