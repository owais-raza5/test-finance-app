import styled from "styled-components";

export const ForgotPasswordContainerStyled = styled.div`
  height: fit-content;
  width: 100%;
  max-width: 500px;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  border-radius: 10px;

  .logo {
    background-color: #30d5c8;
    padding: 10px;
    border-radius: 100%;
    margin: 0 auto;
  }
  .title {
    width: 100%;
    margin: 10px 0 15px;
    text-align: center;
    font-size: 32px;
  }
  .forgot-password-link {
    color: #30d5c8;
    text-decoration: underline;
  }
  .footer-text {
    width: 100%;
    text-align: center;
    margin-top: 15px;
    .link {
      color: #30d5c8;
      font-weight: 500;
    }
  }
`;
