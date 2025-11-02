"use client";

import Image from "next/image";
import { ForgotPasswordContainerStyled } from "./styled";
import { Button, Divider, Form, Input, Typography } from "antd";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { userForgotPassword } from "app/redux/features/auth/authSlice";

const { Title, Text } = Typography;

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { userForgotPasswordStatus } = useSelector((state) => state.auth);

  const onFinish = async (values) => {
    console.log("Success:", values);
    const { email } = values;
    try {
      await dispatch(userForgotPassword({ email }));
    } catch (error) {
      console.log("Failed:", error);
    }
  };
  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <ForgotPasswordContainerStyled>
      <Image
        className="logo"
        src={"/assets/images/app-logo.png"}
        width={75}
        height={75}
        alt="logo"
      />
      <Title className="title">Forgot Password</Title>
      <Form
        className="form"
        name="forgot-password"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            {
              pattern: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: "Please enter a valid email",
            },
          ]}
        >
          <Input size="large" />
        </Form.Item>
        <Form.Item style={{ marginTop: 20 }}>
          <Button
            loading={userForgotPasswordStatus}
            htmlType={"submit"}
            size="large"
            type="primary"
            block
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </ForgotPasswordContainerStyled>
  );
};

export default ForgotPassword;
