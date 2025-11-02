import styled from "styled-components";

export const AccountsContainerStyled = styled.div`
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  max-width: 1366px;
  min-height: calc(100vh - 5.5rem);
  display: flex;
  gap: 24px;
  padding: 24px;
  @media screen and (max-width: 768px) {
    flex-direction: column;
  }
`;

export const FilterSidebar = styled.div`
  height: fit-content;
  width: 250px;
  border-radius: 10px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  padding: 24px 24px 40px 24px;
  @media screen and (max-width: 768px) {
    min-height: fit-content;
    width: 100%;
  }

  .sidebar-title {
    margin: 0;
    margin-bottom: 16px;
    font-size: 24px;
  }
  .sidebar-btn {
    border-radius: 20px;
    padding-top: 18px;
    padding-bottom: 18px;
    margin-bottom: 24px;
  }
  .sidebar-search {
    padding: 6px 12px;
    margin-bottom: 12px;
    font-size: 14px;
  }
  .sidebar-select-label {
    margin-bottom: 8px;
    font-size: 14px;
  }
  .sidebar-select {
    font-size: 14px;
  }
`;

export const TableDisplayArea = styled.div`
  overflow-y: auto;
  width: 75%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media screen and (max-width: 768px) {
    width: 100%;
  }
  .table-row {
    width: 100%;
    height: fit-content;
    padding: 12px;
    border-radius: 5px;
    background-color: #fff;
    cursor: pointer;
    &:hover {
      box-shadow: 0 4px 10px 0 rgba(93, 130, 170, 0.21);
      border: 1px solid rgba(108, 123, 138, 0.2);
    }
    .account-icon {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 5px;
    }
    .account-name {
      font-size: 16px;
      font-weight: 500;
    }
    .account-category {
      font-size: 14px;
      font-weight: 400;
      color: #7f8fa4;
      text-align: center;
    }
    .account-amount {
      font-size: 16px;
      font-weight: 500;
      text-align: right;
    }
  }
`;
