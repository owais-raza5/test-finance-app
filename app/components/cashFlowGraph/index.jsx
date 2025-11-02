"use client";

import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, registerables } from "chart.js";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

ChartJS.register(...registerables);

const CashFlowGraph = () => {
  const { allAccounts } = useSelector((state) => state.account);
  const { allRecords } = useSelector((state) => state.records);

  // Process Data for Cash Flow
  const getCashFlowData = () => {
    let income = 0;
    let expense = 0;

    const allNonExcludedRecords = allRecords.filter(({ accountId }) => {
      const recordAccount = allAccounts.find(
        (account) => account.accountId === accountId
      );

      return !recordAccount?.exclude;
    });

    console.log("allNonExcludedRecords", allNonExcludedRecords);

    allNonExcludedRecords.forEach((record) => {
      if (record.transactionType === "Income") {
        income += record.amount;
      } else if (record.transactionType === "Expense") {
        expense += record.amount;
      }
    });

    return {
      labels: ["Income", "Expense"],
      datasets: [
        {
          label: "Cash Flow",
          data: [income, expense],
          backgroundColor: ["#4caf50", "#f44336"],
        },
      ],
    };
  };

  const cashFlowData = getCashFlowData();

  return (
    <Bar
      data={cashFlowData}
      options={{ maintainAspectRatio: false, responsive: true }}
    />
  );
};

export default CashFlowGraph;
