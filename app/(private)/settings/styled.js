import styled from "styled-components";

export const SettingsContainerStyled = styled.div`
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

export const MenuSidebar = styled.div`
  height: fit-content;
  width: 250px;
  border-radius: 10px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  padding: 24px 0px 40px;
  @media screen and (max-width: 768px) {
    min-height: fit-content;
    width: 100%;
  }

  .sidebar-title {
    margin: 0;
    margin-bottom: 16px;
    font-size: 24px;
    padding-left: 20px;
  }
  .divider {
    margin: 0;
    margin-bottom: 10px;
    border: 1px solid #d9d9d9;
  }
`;

export const ContentDisplayArea = styled.div`
  overflow-y: auto;
  width: 75%;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: #fff;
  padding: 10px;
  @media screen and (max-width: 768px) {
    width: 100%;
  }
  .categories-row {
    height: 100%;
  }
  .categories-list {
    border-right: 1px solid #d9d9d9;
    padding-top: 12px;
    .list-item {
      padding: 5px;
      cursor: pointer;
      margin-right: -1.75px;
      &:hover {
        font-weight: 600;
      }
    }
  }
  .subcategory-list {
    display: flex;
    padding-top: 12px;
    flex-direction: column;
    .list-item {
      padding: 8px 15px;
      cursor: pointer;
      border-bottom: 1px solid #d9d9d9;
    }
  }
  .header {
    border-bottom: 1px solid #d9d9d9;
    padding: 15px 10px 20px;
    display: flex;
    align-items: center;
    .header-title {
      font-size: 20px;
      font-weight: 500;
      margin: 0;
    }
    .btn-wrapper {
      margin-left: auto;
    }
  }
`;
