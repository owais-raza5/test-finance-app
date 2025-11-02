import styled from "styled-components";

export const PrivateLayoutStyled = styled.div`
  .header-inner-container {
    width: 100%;
    max-width: 1366px;
    margin-right: auto;
    margin-left: auto;
    height: 64px;
    display: flex;
    align-items: center;
    gap: 30px;
    .logo {
      border: 2px solid #30d5c8;
      border-radius: 5px;
    }
    .header-links {
      display: flex;
      align-items: center;
      gap: 20px;
      @media screen and (max-width: 768px) {
        display: none;
      }
      .header-link {
        font-size: 16px;
        color: #7f8fa4;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.4s ease-in-out;
        &:hover {
          color: #30d5c8;
        }
      }
    }
    .header-options-left {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 8px;
      .add-record-tag {
        display: flex;
        cursor: pointer;
        height: fit-content;
        justify-content: center;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        padding: 2px 10px;
        border-radius: 15px;
        font-weight: 500;
      }
      .profile {
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        .display-name {
          font-size: 16px;
          color: #354052;
          font-weight: 500;
        }
      }
      .drawer-icon {
        cursor: pointer;
        display: none;
        @media screen and (max-width: 768px) {
          display: block;
        }
        &:hover {
          color: #30d5c8;
        }
      }
    }
  }
`;
