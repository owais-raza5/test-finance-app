"use client";

import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, registerables } from "chart.js";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

ChartJS.register(...registerables);

const BalanceTrendGraph = () => {
  const { allAccounts } = useSelector((state) => state.account);
  const { allRecords } = useSelector((state) => state.records);

  const getBalanceTrendData = () => {
    const dates = [];
    const amounts = [];

    const allNonExcludedRecords = allRecords.filter(({ accountId }) => {
      const recordAccount = allAccounts.find(
        (account) => account.accountId === accountId
      );

      return !recordAccount?.exclude;
    });

    allNonExcludedRecords.forEach((record) => {
      const formattedDate = dayjs.unix(record.date.seconds).format("MM/DD");
      dates.push(formattedDate);
      amounts.push(record.amount);
    });

    return {
      labels: dates,
      datasets: [
        {
          label: "Balance Trend",
          data: amounts,
          fill: true,
          backgroundColor: "rgba(75,192,192,0.2)",
          borderColor: "rgba(75,192,192,1)",
          tension: 0.4,
        },
      ],
    };
  };

  const balanceTrendData = getBalanceTrendData();

  return (
    <Line
      data={balanceTrendData}
      options={{ maintainAspectRatio: false, responsive: true }}
    />
  );
};

export default BalanceTrendGraph;
