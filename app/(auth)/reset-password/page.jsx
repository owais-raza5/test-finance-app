"use client";

import Image from "next/image";
import { ResetPasswordContainerStyled } from "./styled";
import { Button, Form, Input, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import { resetPassword } from "app/redux/features/auth/authSlice";
import { Suspense } from "react";

const { Title, Text } = Typography;

const ResetPassword = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const actionCode = searchParams.get("oobCode");
  const { resetPasswordStatus } = useSelector((state) => state.auth);

  const onFinish = async (values) => {
    console.log("Success:", values);
    const { password } = values;
    try {
      await dispatch(resetPassword({ password, actionCode, router }));
    } catch (error) {
      console.log("Failed:", error);
    }
  };
  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <ResetPasswordContainerStyled>
      <Image
        className="logo"
        src={"/assets/images/app-logo.png"}
        width={75}
        height={75}
        alt="logo"
      />
      <Title className="title">Reset Password</Title>
      <Form
        className="form"
        name="reset-password"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Please enter a password" },
            {
              min: 6,
              message: "Password length should be more than 6 characters",
            },
          ]}
        >
          <Input.Password size="large" />
        </Form.Item>
        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          hasFeedback
          dependencies={["password"]}
          rules={[
            {
              required: true,
              message: "Please confirm your password",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("Passwords do not match. Please try again.")
                );
              },
            }),
          ]}
        >
          <Input.Password size="large" />
        </Form.Item>
        <Form.Item style={{ marginTop: 20 }}>
          <Button
            loading={resetPasswordStatus}
            htmlType={"submit"}
            size="large"
            type="primary"
            block
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </ResetPasswordContainerStyled>
  );
};

export default function SuspenseBoundary() {
  return (
    <Suspense fallback={<div></div>}>
      <ResetPassword />
    </Suspense>
  );
}
