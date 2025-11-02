"use client";

import { ArrowUpRight, Pencil, Plus } from "lucide-react";
import { AccountTab, AddAccountTab, DashboardContainerStyled } from "./styled";
import { Card, Col, Flex, Row, Tooltip, Typography } from "antd";
import {
  setOpenAddAccountModal,
  setOpenEditAccountModal,
} from "app/redux/features/account/accountSlice";
import { useDispatch, useSelector } from "react-redux";
import { AccountIcon } from "@/components/accountIcon";
import {
  calculateAmountAfterTransactions,
  getAllDaysOfMonth,
} from "@/utils/functions";
import { setSelectedAccount } from "app/redux/features/account/accountSlice";
import { useEffect, useState } from "react";
import BalanceTrendGraph from "@/components/balanceTrendGraph";
import CashFlowGraph from "@/components/cashFlowGraph";
import { useRouter } from "next/navigation";
const { Text, Title } = Typography;

const Dashboard = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [totalAmount, setTotalAmount] = useState("");
  const { allAccounts } = useSelector((state) => state.account);
  const { allRecords } = useSelector((state) => state.records);

  useEffect(() => {
    let totalAmountInNumber = 0;
    let totalAmountCurrency = "";

    allAccounts
      .filter(({ exclude }) => !exclude)
      .forEach(({ accountId, currency }) => {
        totalAmountInNumber += calculateAmountAfterTransactions(
          accountId,
          allAccounts,
          allRecords
        );
        totalAmountCurrency = currency;
      });

    if (totalAmountInNumber < 0) {
      setTotalAmount(
        `-${totalAmountCurrency} ${Math.abs(
          totalAmountInNumber
        ).toLocaleString()}`
      );
    } else {
      setTotalAmount(
        `${totalAmountCurrency} ${totalAmountInNumber.toLocaleString()}`
      );
    }
  }, [allAccounts, allRecords]);

  return (
    <DashboardContainerStyled>
      <div className="account-display-container">
        <div className="inner-container">
          {allAccounts.map((account) => {
            const {
              labelColor,
              accountId,
              currency,
              accountName,
              accountType,
            } = account;
            return (
              <AccountTab background={labelColor}>
                <AccountIcon type={accountType} size={35} color={"#fff"} />
                <div className="info-wrapper">
                  <Text className="title">{accountName}</Text>
                  <Text className="amount">
                    {calculateAmountAfterTransactions(
                      accountId,
                      allAccounts,
                      allRecords
                    ) < 0
                      ? `-${currency} ${Math.abs(
                          calculateAmountAfterTransactions(
                            accountId,
                            allAccounts,
                            allRecords
                          )
                        ).toLocaleString()}`
                      : `${currency} ${calculateAmountAfterTransactions(
                          accountId,
                          allAccounts,
                          allRecords
                        ).toLocaleString()}`}
                  </Text>
                </div>
                <div
                  className="edit-tab"
                  onClick={() => {
                    router.push(`/accounts/${accountId}`);
                  }}
                >
                  <Tooltip title="Account details">
                    <ArrowUpRight size={16} color="#fff" />
                  </Tooltip>
                </div>
              </AccountTab>
            );
          })}
          <AddAccountTab
            onClick={() => {
              dispatch(setOpenAddAccountModal(true));
            }}
          >
            <Plus size={16} />
            Add account
          </AddAccountTab>
        </div>
      </div>
      <div className="graphs-display-container">
        <Row>
          <Col span={24}>
            <Card
              hoverable
              title="Total Balance"
              style={{
                height: "fit-content",
                width: "100%",
              }}
            >
              <Title level={2}>{totalAmount}</Title>
            </Card>
          </Col>
        </Row>
        <Row className="inner-container" gutter={[16, 16]}>
          <Col sm={24} md={12}>
            <Card
              hoverable
              title="Balance Trend"
              style={{
                height: "fit-content",
              }}
            >
              <BalanceTrendGraph />
            </Card>
          </Col>
          <Col sm={24} md={12}>
            <Card
              hoverable
              title="Cash flow"
              style={{
                height: "fit-content",
              }}
            >
              <CashFlowGraph />
            </Card>
          </Col>
        </Row>
      </div>
    </DashboardContainerStyled>
  );
};

export default Dashboard;
