import { Modal } from "antd";
import { LoaderCircle } from "lucide-react";
import styled from "styled-components";

export const EditRecordModalStyled = styled(Modal)`
  .tab-container {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
  }
  .upload-file-text {
    color: #031631;
    font-family: "BeVietnamPro-Bold";
    font-size: 24px;
    font-style: normal;
    line-height: normal;
  }
`;

export const UploadWrapper = styled.div`
  margin-top: 20px;
  text-align: center;

  border-radius: 4px;
  .upload-container {
    overflow-y: auto;
    width: 100%;
    height: 220px;
    border-radius: 4px 4px 0px 0px;
    border: 1px solid #757575;
    background: #f0f0f0;
    padding: 18px;
    .upload-title-text {
      color: #31426a;
      font-size: 22px;
      font-style: normal;
      line-height: normal;
      margin-block-start: 0.15em;
      margin-block-end: 0.5em;
    }
    .upload-hint-container {
      .upload-hint {
        color: #435784;
        text-align: center;
        font-size: 13px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
      }
    }
    .upload-more-btn {
      font-size: 14px;
      font-weight: 400;
      letter-spacing: 0.06rem;
      padding: 5px 20px;
      background: transparent;
      border-width: 2px;
      border-color: #c2c2c2;
      color: #0b264e;
    }
  }
`;

export const LoaderImageUpload = styled(LoaderCircle)`
  @keyframes rotating {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  animation: rotating 1s linear infinite;
`;
