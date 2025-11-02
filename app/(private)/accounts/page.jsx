"use client";

import { Button, Col, Input, Row, Select, Typography } from "antd";
import {
  AccountsContainerStyled,
  FilterSidebar,
  TableDisplayArea,
} from "./styled";
import { Banknote, CreditCard, Plus, Search } from "lucide-react";
import { ACCOUNT_FILTER_OPTIONS } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { setOpenAddAccountModal } from "app/redux/features/account/accountSlice";
import { AccountIcon } from "@/components/accountIcon";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { calculateAmountAfterTransactions } from "@/utils/functions";

const { Title, Text } = Typography;

const Accounts = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { allAccounts } = useSelector((state) => state.account);
  const { allRecords } = useSelector((state) => state.records);
  const [filteredAccounts, setFilteredAccounts] = useState([]);

  useEffect(() => {
    setFilteredAccounts(allAccounts);
  }, [allAccounts]);

  const searchAccounts = (e) => {
    const inputValue = e.target.value.toLowerCase();
    if (inputValue.trim() === "") {
      setFilteredAccounts(allAccounts);
    } else {
      const matchedAccounts = filteredAccounts.filter(({ accountName }) =>
        accountName.toLowerCase().includes(inputValue)
      );
      setFilteredAccounts(matchedAccounts);
    }
  };

  const applyFilter = (filterValue) => {
    let sortedArray = [...filteredAccounts];

    switch (filterValue) {
      case "a-z":
        sortedArray.sort((a, b) => a.accountName.localeCompare(b.accountName));
        break;
      case "z-a":
        sortedArray.sort((a, b) => b.accountName.localeCompare(a.accountName));
        break;
      case "balanceLowest":
        sortedArray.sort((a, b) => a.amount - b.amount);
        break;
      case "balanceHighest":
        sortedArray.sort((a, b) => b.amount - a.amount);
        break;
      default:
        sortedArray = [...allAccounts];
    }

    setFilteredAccounts(sortedArray);
  };

  return (
    <AccountsContainerStyled>
      <FilterSidebar>
        <Title className="sidebar-title">Accounts</Title>
        <Button
          className="sidebar-btn"
          icon={<Plus size={18} />}
          type="primary"
          onClick={() => dispatch(setOpenAddAccountModal(true))}
        >
          Add
        </Button>
        <Input
          className="sidebar-search"
          prefix={<Search size={16} color="#d3d3d3" />}
          placeholder="Search"
          onChange={searchAccounts}
        />
        <Text className="sidebar-select-label">Sort by</Text>
        <Select
          className="sidebar-select"
          options={ACCOUNT_FILTER_OPTIONS}
          defaultValue={ACCOUNT_FILTER_OPTIONS[0]}
          onChange={applyFilter}
        />
      </FilterSidebar>
      <TableDisplayArea>
        {filteredAccounts.map(
          ({
            labelColor,
            amount,
            currency,
            accountName,
            accountType,
            accountId,
          }) => (
            <Row
              className="table-row"
              align={"middle"}
              onClick={() => router.push(`/accounts/${accountId}`)}
            >
              <Col xs={4} sm={3}>
                <div
                  className="account-icon"
                  style={{ background: labelColor }}
                >
                  <AccountIcon type={accountType} size={30} color="#fff" />
                </div>
              </Col>
              <Col xs={7} sm={6} className="account-name">
                {accountName}
              </Col>
              <Col xs={7} sm={7} className="account-category">
                {accountType}
              </Col>
              <Col xs={6} sm={8} className="account-amount">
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
              </Col>
            </Row>
          )
        )}
      </TableDisplayArea>
    </AccountsContainerStyled>
  );
};

export default Accounts;
