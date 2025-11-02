import { Drawer } from "antd";
import styled from "styled-components";

export const MobileHeaderDrawerStyled = styled(Drawer)`
  .header-links {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    .header-link {
      font-size: 18px;
      color: #7f8fa4;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.4s ease-in-out;
      &:hover {
        color: #30d5c8;
      }
    }
  }
`;
