import styled from "styled-components";

export const AccountDetailsContainerStyled = styled.div`
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  max-width: 1366px;
  min-height: calc(100vh - 5.5rem);
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  @media screen and (max-width: 576px) {
    padding: 12px;
  }

  .account-details-banner {
    width: 100%;
    background-color: #fff;
    border-radius: 6px;
    .banner-header {
      padding: 15px 20px;
      display: flex;
      align-items: center;
      gap: 20px;
      border: 1px solid #e5e9ed;
      background-color: #f9f9f9;
      border-radius: 6px 6px 0 0;
    }
    .back-btn {
      padding: 5px;
      cursor: pointer;
      border-radius: 6px;
      box-shadow: 0 2px 3px 0 rgba(0, 0, 0, 0.2);
      background-color: #fff;
    }
    .banner-header-title {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
    }
    .action-btn {
      margin-left: auto;
      display: flex;
      gap: 10px;
    }
    .banner-footer-title {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
    }
    .banner-body {
      padding: 20px 70px;
      display: flex;
      align-items: center;
      gap: 30px;
      background-color: #fff;
      @media screen and (max-width: 576px) {
        padding: 20px 35px;
      }
    }
    .icon {
      width: 6rem;
      height: 6rem;
      border-radius: 10px;
      display: grid;
      place-items: center;
    }
    .details-title {
      margin: 0;
      font-size: 18px;
      color: #7f8fa4;
    }
    .details-text {
      font-size: 20px;
      font-weight: 600;
    }
    .banner-footer {
      padding: 20px 70px;
      display: flex;
      align-items: center;
      gap: 20px;
      border: 1px solid #e5e9ed;
      background-color: #f9f9f9;
      border-radius: 0 0 6px 6px;
    }
    .banner-section {
      padding: 20px 70px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      border: 1px solid #e5e9ed;
      background-color: #fff;
      border-radius: 0 0 6px 6px;
    }
    .banner-section-title {
      margin: 0 0 10px;
      font-size: 20px;
      font-weight: 500;
    }
  }
`;

export const TableDisplayArea = styled.div`
  overflow-y: auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;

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