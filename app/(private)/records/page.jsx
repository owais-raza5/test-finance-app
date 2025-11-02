"use client";

import {
  Button,
  Col,
  DatePicker,
  Flex,
  Input,
  Popover,
  Row,
  Select,
  Switch,
  Tag,
  Typography,
} from "antd";
import {
  FilterSidebar,
  RecordsContainerStyled,
  TableDisplayArea,
} from "./styled";
import { EllipsisVertical, Plus, Search } from "lucide-react";
import { RECORDS_SORT_OPTIONS } from "@/utils/constants";
import {
  deleteRecord,
  setOpenAddRecordModal,
  setOpenEditRecordModal,
  setSelectedRecord,
} from "app/redux/features/records/recordsSlice";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import RecordIcon from "@/components/recordIcon";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Records = () => {
  const dispatch = useDispatch();
  const { allRecords, userCategories } = useSelector((state) => state.records);
  const { allAccounts } = useSelector((state) => state.account);
  const { allUsers } = useSelector((state) => state.auth);

  const [groupedRecords, setGroupedRecords] = useState([]);
  const [dateFilterType, setDateFilterType] = useState("");
  const [showExcludedRecords, setShowExcludedRecords] = useState(false);
  const [dateFilterValue, setDateFilterValue] = useState(null);

  console.log("allRecords", allRecords);

  // Function to filter out excluded records
  const filterNonExcludedRecords = (records) => {
    return records.filter(({ accountId }) => {
      const recordAccount = allAccounts.find(
        (account) => account.accountId === accountId
      );
      return recordAccount?.exclude === showExcludedRecords;
    });
  };

  const groupAndSortByDate = (records) => {
    const filteredRecords = filterNonExcludedRecords(records);

    const grouped = filteredRecords.reduce((acc, transaction) => {
      const dateObj = new Date(transaction.date.seconds * 1000);
      const dateStr = dayjs(dateObj).format("MMMM DD");

      if (!acc[dateStr]) {
        acc[dateStr] = { transactions: [], total: 0 };
      }

      acc[dateStr].transactions.push(transaction);
      acc[dateStr].total += transaction.amount;

      return acc;
    }, {});

    const sortedGrouped = Object.entries(grouped)
      .sort(
        ([dateA], [dateB]) => dayjs(dateA, "MMMM DD") - dayjs(dateB, "MMMM DD")
      )
      .map(([date, { transactions, total }]) => ({
        date,
        records: transactions,
        total,
      }));

    setGroupedRecords(sortedGrouped);
  };

  useEffect(() => {
    if (!allRecords || allRecords.length === 0) return;

    const filterRecordsByDate = (records) => {
      if (!dateFilterType || !dateFilterValue) return records;

      let filteredRecords = records;

      if (dateFilterType === "Range") {
        const [startDate, endDate] = dateFilterValue;
        if (startDate && endDate) {
          filteredRecords = records.filter((transaction) => {
            const transactionDate = dayjs(
              new Date(transaction.date.seconds * 1000)
            );
            return (
              transactionDate.isAfter(dayjs(startDate).startOf("day")) &&
              transactionDate.isBefore(dayjs(endDate).endOf("day"))
            );
          });
        }
      } else if (dateFilterType === "Week") {
        const selectedWeek = dateFilterValue.startOf("week");
        filteredRecords = records.filter((transaction) => {
          const transactionDate = dayjs(
            new Date(transaction.date.seconds * 1000)
          );
          return transactionDate.isSame(selectedWeek, "week");
        });
      } else if (dateFilterType === "Month") {
        const selectedMonth = dateFilterValue.startOf("month");
        filteredRecords = records.filter((transaction) => {
          const transactionDate = dayjs(
            new Date(transaction.date.seconds * 1000)
          );
          return transactionDate.isSame(selectedMonth, "month");
        });
      }

      return filteredRecords;
    };

    // First filter by date, then group and sort
    const filteredRecords = filterRecordsByDate(allRecords);
    groupAndSortByDate(filteredRecords);
  }, [allRecords, dateFilterType, dateFilterValue, showExcludedRecords]);

  const handleDateFilterChange = (value) => {
    setDateFilterType(value);
    setDateFilterValue(null);
  };

  const handleDateValueChange = (value) => {
    setDateFilterValue(value);
  };

  const searchAllRecords = (e) => {
    const inputValue = e.target.value.toLowerCase();

    if (inputValue.trim() === "") {
      groupAndSortByDate(allRecords);
    } else {
      const matchedGroups = groupedRecords
        .map((group) => {
          const filteredRecords = group.records.filter(({ category }) =>
            category[0].toLowerCase().includes(inputValue)
          );

          return {
            ...group,
            records: filteredRecords,
            total: filteredRecords.reduce(
              (sum, record) => sum + record.amount,
              0
            ),
          };
        })
        .filter((group) => group.records.length > 0);

      setGroupedRecords(matchedGroups);
    }
  };

  const searchAllRecordsByNotes = (e) => {
    const inputValue = e.target.value.toLowerCase();

    if (inputValue.trim() === "") {
      groupAndSortByDate(allRecords);
    } else {
      const matchedGroups = groupedRecords
        .map((group) => {
          const filteredRecords = group.records.filter(({ notes }) =>
            notes.toLowerCase().includes(inputValue)
          );

          return {
            ...group,
            records: filteredRecords,
            total: filteredRecords.reduce(
              (sum, record) => sum + record.amount,
              0
            ),
          };
        })
        .filter((group) => group.records.length > 0);

      setGroupedRecords(matchedGroups);
    }
  };

  const applyFilter = (filterValue) => {
    let sortedArray = [...groupedRecords];

    switch (filterValue) {
      case "timeNewest":
        sortedArray = sortedArray.sort((a, b) => {
          const dateA = dayjs(a.date, "MMMM DD");
          const dateB = dayjs(b.date, "MMMM DD");
          return dateB - dateA;
        });
        break;

      case "timeOldest":
        sortedArray = sortedArray.sort((a, b) => {
          const dateA = dayjs(a.date, "MMMM DD");
          const dateB = dayjs(b.date, "MMMM DD");
          return dateA - dateB;
        });
        break;

      case "amountLowest":
        sortedArray = sortedArray.sort((a, b) => a.total - b.total);
        break;

      case "amountHighest":
        sortedArray = sortedArray.sort((a, b) => b.total - a.total);
        break;

      default:
        sortedArray = [...groupedRecords];
    }

    setGroupedRecords(sortedArray);
  };

  const applyAccountFilter = (filterType) => {
    if (filterType === "all") {
      groupAndSortByDate(allRecords);
    } else {
      const filteredRecords = allRecords.filter(
        ({ accountId }) => accountId === filterType
      );
      groupAndSortByDate(filteredRecords);
    }
  };

  return (
    <RecordsContainerStyled>
      <div className="filter-header">
        <Select
          className="select-filter"
          onChange={handleDateFilterChange}
          options={[
            { label: "Range", value: "Range" },
            { label: "Week", value: "Week" },
            { label: "Month", value: "Month" },
          ]}
          placeholder={"Filter by date"}
        />
        {dateFilterType === "Range" && (
          <RangePicker
            className="select-filter"
            onChange={handleDateValueChange}
          />
        )}
        {dateFilterType === "Week" && (
          <DatePicker
            className="select-filter"
            picker="week"
            onChange={handleDateValueChange}
          />
        )}
        {dateFilterType === "Month" && (
          <DatePicker
            className="select-filter"
            picker="month"
            onChange={handleDateValueChange}
          />
        )}
      </div>
      <div className="inner-container">
        <FilterSidebar>
          <Title className="sidebar-title">Records</Title>
          <Button
            className="sidebar-btn"
            icon={<Plus size={18} />}
            type="primary"
            onClick={() => dispatch(setOpenAddRecordModal(true))}
          >
            Add
          </Button>
          <Input
            className="sidebar-search"
            prefix={<Search size={16} color="#d3d3d3" />}
            placeholder="Search"
            onChange={searchAllRecords}
          />
          <Text className="sidebar-select-label">Search by Notes</Text>
          <Input
            className="sidebar-search"
            prefix={<Search size={16} color="#d3d3d3" />}
            placeholder="Search"
            onChange={searchAllRecordsByNotes}
          />
          <Text className="sidebar-select-label">Sort by</Text>
          <Select
            className="sidebar-select"
            options={RECORDS_SORT_OPTIONS}
            defaultValue={RECORDS_SORT_OPTIONS[0]}
            onChange={applyFilter}
          />
          <Text className="sidebar-select-label">Show Excluded Records</Text>
          <Switch
            style={{ width: "fit-content", marginBottom: 20 }}
            onChange={(checked) => setShowExcludedRecords(checked)}
          />
          <Text className="sidebar-select-label">Accounts</Text>
          <Select
            className="sidebar-select"
            options={[
              { label: "All", value: "all" },
              ...allAccounts
                .filter(({ exclude }) => exclude === showExcludedRecords)
                .map(({ accountName, accountId }) => ({
                  label: accountName,
                  value: accountId,
                })),
            ]}
            defaultValue={"all"}
            onChange={applyAccountFilter}
          />
        </FilterSidebar>
        <TableDisplayArea>
          {groupedRecords.map(({ date, records, total }) => (
            <div key={date}>
              <Row className="record-row">
                <Title className="record-date">{date}</Title>
                <Text className="record-total-amount">
                  {total < 0
                    ? `-PKR ${Math.abs(total).toLocaleString()}`
                    : `PKR ${total.toLocaleString()}`}
                </Text>
                {records.map((record) => {
                  const accountName = allAccounts.find(
                    ({ accountId }) => accountId === record.accountId
                  )?.accountName;
                  const mainCategory = userCategories.find(
                    ({ value }) => value === record.category[0]
                  )?.label;
                   const userEmail = allUsers.find(
                     ({ uid }) => uid === record.uid
                   )?.email;
                  return (
                    <Row
                      className="table-row"
                      align={"middle"}
                      key={record.recordId}
                    >
                      <Col xs={24} className="added-by-col">
                        <Text strong>Added by:</Text>
                        <Text code>{userEmail}</Text>
                      </Col>
                      <Col xs={3} sm={2}>
                        <RecordIcon type={record.category[0]} />
                      </Col>
                      <Col xs={5} sm={4} className="record-name">
                        {mainCategory}
                      </Col>
                      <Col xs={4} sm={4} className="record-category">
                        <Tag style={{ whiteSpace: "normal", height: "auto" }}>
                          {accountName}
                        </Tag>
                      </Col>
                      <Col xs={5} sm={6} className="record-notes">
                        {record.notes?.length > 20
                          ? `${record.notes?.slice(0, 20)}...`
                          : record.notes}
                      </Col>
                      <Col
                        xs={6}
                        sm={7}
                        className="record-amount"
                        style={{
                          color: record.amount < 0 ? "#fe3b2c" : "#000",
                        }}
                      >
                        {record.amount < 0
                          ? `-PKR ${Math.abs(record.amount).toLocaleString()}`
                          : `PKR ${record.amount.toLocaleString()}`}
                      </Col>
                      <Col xs={1} sm={1} className="record-options">
                        <Popover
                          content={
                            <Flex vertical>
                              <Button
                                type="text"
                                onClick={() => {
                                  dispatch(setOpenEditRecordModal(true));
                                  dispatch(setSelectedRecord({ ...record }));
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                danger
                                type="text"
                                onClick={() =>
                                  dispatch(
                                    deleteRecord({ recordId: record.recordId })
                                  )
                                }
                              >
                                Delete
                              </Button>
                            </Flex>
                          }
                        >
                          <EllipsisVertical size={18} strokeWidth={2} />
                        </Popover>
                      </Col>
                    </Row>
                  );
                })}
              </Row>
            </div>
          ))}
        </TableDisplayArea>
      </div>
    </RecordsContainerStyled>
  );
};

export default Records;
