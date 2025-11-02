import styled from "styled-components";

export const DashboardContainerStyled = styled.div`
  width: 100%;
  min-height: calc(100vh - 5.5rem);
  display: flex;
  flex-direction: column;
  .account-display-container {
    width: 100%;
    height: fit-content;
    background-color: #fff;
    padding: 12px 24px;
    .inner-container {
      padding: 16px 0 10px;
      margin-right: auto;
      margin-left: auto;
      gap: 15px;
      width: 100%;
      max-width: 1366px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-wrap: wrap;
      gap: 10px;
    }
  }
  .graphs-display-container {
    width: 100%;
    height: fit-content;
    padding: 12px 24px;
    margin-right: auto;
    margin-left: auto;
    width: 100%;
    max-width: 1366px;
    .inner-container {
      padding: 16px 0 10px;
      width: 100%;
    }
  }
`;

export const AccountTab = styled.div`
  padding: 0.4rem 2.5rem 0.4rem 1rem;
  width: fit-content;
  height: 100%;
  border-radius: 6px;
  cursor: pointer;
  background-color: ${(props) =>
    props.background ? props.background : "#64dd17"};
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  .info-wrapper {
    display: flex;
    flex-direction: column;
    .title {
      color: #fff;
      opacity: 0.8;
      font-weight: 500;
      font-size: 14px;
    }
    .amount {
      color: #fff;
      font-size: 16px;
      font-weight: 500;
    }
  }
  .edit-tab {
    position: absolute;
    top: 0.4rem;
    right: 0.4rem;
    cursor: pointer;
    display: none;
    transition: all 0.4s ease;
  }
  &:hover {
    .edit-tab {
      display: block;
    }
  }
`;

export const AddAccountTab = styled.div`
  padding: 1rem 2.5rem;
  width: fit-content;
  height: 100%;
  border-radius: 6px;
  cursor: pointer;
  background-color: transparent;
  border: 2px dashed #7f8fa4;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #7f8fa4;
  font-size: 14px;
  font-weight: 500;
`;
