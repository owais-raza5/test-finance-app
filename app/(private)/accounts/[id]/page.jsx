"use client";

import { ChevronLeft, EllipsisVertical } from "lucide-react";
import { AccountDetailsContainerStyled } from "./styled";
import { Button, Col, Flex, Popover, Row, Tag, Typography } from "antd";
import { AccountIcon } from "@/components/accountIcon";
import { TableDisplayArea } from "./styled";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import RecordIcon from "@/components/recordIcon";
import { RECORD_CATEGORIES } from "@/utils/constants";
import { useRouter } from "next/navigation";
import {
  setOpenEditAccountModal,
  setOpenShareAccountModal,
} from "app/redux/features/account/accountSlice";
import { setSelectedAccount as setSelectedEditAccount } from "app/redux/features/account/accountSlice";
import {
  deleteRecord,
  setOpenEditRecordModal,
  setSelectedRecord,
} from "app/redux/features/records/recordsSlice";
const { Title, Text } = Typography;

const AccountDetails = ({ params }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [groupedRecords, setGroupedRecords] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const { allRecords, userCategories } = useSelector((state) => state.records);
  const { allAccounts } = useSelector((state) => state.account);
  const { allUsers } = useSelector((state) => state.auth);

  useEffect(() => {
    const matchedAccount = allAccounts.find(
      ({ accountId }) => accountId === params.id
    );
    setSelectedAccount(matchedAccount);
  }, [allAccounts]);

  useEffect(() => {
    const groupAndSortByDate = (records) => {
      const grouped = records
        .filter(({ accountId }) => accountId === params.id)
        .reduce((acc, transaction) => {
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
          ([dateA], [dateB]) =>
            dayjs(dateA, "MMMM DD") - dayjs(dateB, "MMMM DD")
        )
        .map(([date, { transactions, total }]) => ({
          date,
          records: transactions,
          total,
        }));

      setGroupedRecords(sortedGrouped);
    };

    groupAndSortByDate(allRecords);
  }, [allRecords]);

  const getUsersByAccountId = (accountId) => {
    const associatedUsers = allUsers.filter((user) =>
      user.accounts.includes(accountId)
    );
    const userEmails = associatedUsers.map((user) => user.email);

    return userEmails;
  };

  return (
    <AccountDetailsContainerStyled>
      <div className="account-details-banner">
        <div className="banner-header">
          <ChevronLeft
            size={35}
            className="back-btn"
            onClick={() => router.push("/accounts")}
          />
          <Title className="banner-header-title">Account Details</Title>
          <div className="action-btn">
            <Button
              type="primary"
              onClick={() => {
                dispatch(setSelectedEditAccount({ ...selectedAccount }));
                dispatch(setOpenEditAccountModal(true));
              }}
            >
              Edit
            </Button>
            <Button
              onClick={() => {
                dispatch(setSelectedEditAccount({ ...selectedAccount }));
                dispatch(setOpenShareAccountModal(true));
              }}
            >
              Share Account
            </Button>
          </div>
        </div>
        <div className="banner-body">
          <div
            className="icon"
            style={{
              backgroundColor: selectedAccount?.labelColor || "#d9d9d9",
            }}
          >
            {selectedAccount && (
              <AccountIcon
                type={selectedAccount?.accountType}
                size={60}
                color={"#fff"}
              />
            )}
          </div>
          <Flex vertical>
            <Flex align="center" gap={10}>
              <Title className="details-title">Name:</Title>
              <Text className="details-text">
                {selectedAccount?.accountName}
              </Text>
            </Flex>
            <Flex align="center" gap={10}>
              <Title className="details-title">Type:</Title>
              <Text className="details-text">
                {selectedAccount?.accountType}
              </Text>
            </Flex>
          </Flex>
        </div>
        <div className="banner-section">
          <Title className="banner-section-title">Users Associated:</Title>
          {getUsersByAccountId(selectedAccount?.accountId)?.map((e) => (
            <Text>{e}</Text>
          ))}
        </div>
        <div className="banner-footer">
          <Title className="banner-footer-title">Records</Title>
        </div>
      </div>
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
                    <Col xs={5} sm={3} className="record-name">
                      {mainCategory}
                    </Col>
                    <Col xs={4} sm={5} className="record-category">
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
    </AccountDetailsContainerStyled>
  );
};

export default AccountDetails;
