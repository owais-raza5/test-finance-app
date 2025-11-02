import dayjs from "dayjs";

export const generateRandomID = (charlength) => {
  let ID = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz";
  for (var i = 0; i < charlength; i++) {
    ID += characters.charAt(Math.floor(Math.random() * 36));
  }
  return ID;
};

export const calculateAmountAfterTransactions = (
  accountId,
  allAcounts,
  allRecords
) => {
  let currentAccount = allAcounts.find(
    (account) => account.accountId === accountId
  );
  if (currentAccount) {
    let totalAmount = currentAccount?.amount;
    allRecords.forEach((record) => {
      if (record.accountId === currentAccount.accountId) {
        totalAmount += record.amount;
      }
    });
    return totalAmount;
  } else {
    return 0;
  }
};

export const getLast30Days = (inputDate) => {
  const datesArray = [];
  const startDate = dayjs(inputDate);

  for (let i = 0; i < 30; i++) {
    datesArray.push(startDate.subtract(i, "day").format("DD/MM")); // Subtract days and format
  }

  return datesArray;
};

export const getAllDaysOfMonth = (inputDate) => {
  const startDate = dayjs(inputDate).startOf("month"); // First day of the month
  const endDate = dayjs(inputDate).endOf("month"); // Last day of the month
  const datesArray = [];

  let currentDate = startDate;

  while (currentDate.isBefore(endDate) || currentDate.isSame(endDate)) {
    datesArray.push(currentDate.format("DD/MM")); // Format as needed, e.g., '01/08'
    currentDate = currentDate.add(1, "day"); // Move to the next day
  }

  return datesArray;
};