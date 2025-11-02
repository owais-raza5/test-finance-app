import styled from "styled-components";

export const RecordsContainerStyled = styled.div`
  .filter-header {
    display: flex;
    flex-direction: column;
    gap: 5px;
    align-items: center;
    margin-top: 24px;
    .select-filter {
      width: 100%;
      max-width: 300px;
    }
  }

  .inner-container {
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
    @media screen and (max-width: 576px) {
      padding: 12px;
    }
  }
`;

export const FilterSidebar = styled.div`
  height: fit-content;
  width: 300px;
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
    margin-bottom: 20px;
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

  .record-row {
    gap: 12px;
  }
  .table-row {
    width: 100%;
    height: fit-content;
    padding: 12px;
    border-radius: 5px;
    background-color: #fff;
    cursor: pointer;
    border: 1px solid #fff;
    &:hover {
      box-shadow: 0 4px 10px 0 rgba(93, 130, 170, 0.21);
      border: 1px solid rgba(108, 123, 138, 0.2);
    }
    .record-icon {
      width: 35px;
      height: 35px;
      display: grid;
      place-items: center;
      border-radius: 100%;
    }
    .record-name {
      font-size: 16px;
      font-weight: 500;
    }
    .record-category {
      font-size: 14px;
      font-weight: 600;
      text-align: center;
    }
    .record-notes {
      font-size: 14px;
      font-weight: 400;
      color: #7f8fa4;
      text-align: center;
    }
    .record-amount {
      font-size: 16px;
      font-weight: 500;
      text-align: right;
    }
    .record-options {
      font-size: 14px;
      text-align: right;
      display: grid;
      place-items: center;
    }
    @media screen and (max-width: 576px) {
      .record-icon {
        width: 30px;
        height: 30px;
      }
      .record-name {
        font-size: 14px;
      }
      .record-category {
        font-size: 12px !important;
      }
      .record-notes {
        font-size: 12px;
      }
      .record-amount {
        font-size: 14px;
      }
      .record-options {
        font-size: 12px;
      }
    }
    .added-by-col {
      padding: 5px 0 15px;
      margin-bottom: 20px;
      border-bottom: 1px solid #d9d9d9;
      display: flex;
      gap: 5px;
    }
  }
  .record-date {
    font-size: 16px;
    font-weight: 700;
    margin: 0;
  }
  .record-total-amount {
    margin: 0;
    font-size: 15px;
    font-weight: 500;
    color: #7f8fa4;
    margin-left: auto;
  }
`;
