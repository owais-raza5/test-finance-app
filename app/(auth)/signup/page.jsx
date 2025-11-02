"use client";

import Image from "next/image";
import { SignupContainerStyled } from "./styled";
import { Button, Divider, Form, Input, Typography } from "antd";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { signupViaPassword } from "app/redux/features/auth/authSlice";

const { Title, Text } = Typography;

const Signup = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { signupViaPasswordStatus, continueWithGoogleStatus } = useSelector(
    (state) => state.auth
  );

  console.log("continueWithGoogleStatus", continueWithGoogleStatus);

  const handleContinueWithGoogle = async () => {
    try {
      await dispatch(continueWithGoogle({ router }));
    } catch (error) {
      console.log("Failed:", error);
    }
  };

  const onFinish = async (values) => {
    console.log("Success:", values);
    const { displayName, email, password } = values;
    try {
      await dispatch(
        signupViaPassword({
          displayName,
          email,
          password,
          router,
        })
      );
    } catch (error) {
      console.log("Failed:", error);
    }
  };
  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <SignupContainerStyled>
      <Image
        className="logo"
        src={"/assets/images/app-logo.png"}
        width={75}
        height={75}
        alt="logo"
      />
      <Title className="title">Signup</Title>
      <Form
        className="form"
        name="signup"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="Username"
          name="displayName"
          rules={[{ required: true, message: "Please enter your username" }]}
        >
          <Input size="large" />
        </Form.Item>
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
        <Form.Item>
          <Button
            loading={signupViaPasswordStatus}
            htmlType="submit"
            size="large"
            type="primary"
            block
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
      <Divider style={{ marginTop: 0 }}>OR</Divider>
      <Button
        size="large"
        block
        icon={
          <Image
            src={"/assets/svgs/google-logo.svg"}
            width={20}
            height={20}
            alt="google"
          />
        }
        onClick={handleContinueWithGoogle}
        loading={continueWithGoogleStatus}
      >
        Continue with Google
      </Button>
      <Text className="footer-text">
        Already have an acccount?{" "}
        <Link className="link" href={"/login"}>
          Login
        </Link>
      </Text>
    </SignupContainerStyled>
  );
};

export default Signup;
