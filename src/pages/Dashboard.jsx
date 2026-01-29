import { Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import StatCard from "../theme/customazations/StatCard";
import HighlightedCard from "../theme/customazations/HighlightedCard";
import SessionsChart from "../theme/customazations/SessionChart";
import PageViewsBarChart from "../theme/customazations/PageViewsBarChart";
import ChartUserByCountry from "../theme/customazations/ChartUserByCountry";

const Dashboard = () => {
  const data = [
    {
      title: "Service Providers",
      value: "14k",
      interval: "Last 30 days",
      trend: "up",
      data: [
        200, 24, 220, 260, 240, 380, 100, 240, 280, 240, 300, 340, 320, 360,
        340, 380, 360, 400, 380, 420, 400, 640, 340, 460, 440, 480, 460, 600,
        880, 920
      ]
    },
    {
      title: "Rejected Invoices",
      value: "325",
      interval: "Last 30 days",
      trend: "down",
      data: [
        1640, 1250, 970, 1130, 1050, 900, 720, 1080, 900, 450, 920, 820, 840,
        600, 820, 780, 800, 760, 380, 740, 660, 620, 840, 500, 520, 480, 400,
        360, 300, 220
      ]
    },
    {
      title: "Onhold Invoices",
      value: "200k",
      interval: "Last 30 days",
      trend: "neutral",
      data: [
        500, 400, 510, 530, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620,
        510, 530, 520, 410, 530, 520, 610, 530, 520, 610, 530, 420, 510, 430,
        520, 510
      ]
    },
    {
      title: "Event count",
      value: "200k",
      interval: "Last 30 days",
      trend: "neutral",
      data: [
        500, 400, 510, 530, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620,
        510, 530, 520, 410, 530, 520, 610, 530, 520, 610, 530, 420, 510, 430,
        520, 510
      ]
    }
  ];

  return (
    <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, py: 4 }}>
      <Typography
        component="h1"
        variant="h4"
        sx={{ mb: 4, fontWeight: "bold" }}
      >
        Dashboard Overview
      </Typography>

      <Grid container spacing={4}>
        {/* Top Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            {data.map((card, index) => (
              <Grid item key={index} xs={12} sm={6} md={3}>
                <StatCard {...card} />
              </Grid>
            ))}
            <Grid item xs={12} sm={6} md={3}>
              <HighlightedCard />
            </Grid>
          </Grid>
        </Grid>

        {/* Charts */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <SessionsChart />
            </Grid>
            <Grid item xs={12} md={6}>
              <PageViewsBarChart />
            </Grid>
          </Grid>
        </Grid>

        {/* TreeView and Country Chart */}
        <Grid item xs={12} md={6}>
          <Stack gap={2} direction={{ xs: "column", sm: "row" }}>
            {/* <CustomizedTreeView /> */}
            <ChartUserByCountry />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
