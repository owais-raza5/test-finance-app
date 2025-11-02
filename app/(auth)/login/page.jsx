"use client";

import Image from "next/image";
import { LoginContainerStyled } from "./styled";
import { Button, Divider, Form, Input, Typography } from "antd";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import {
  authSignInWithEmail,
  continueWithGoogle,
} from "app/redux/features/auth/authSlice";

const { Title, Text } = Typography;

const Login = () => {
  const { authLoader, continueWithGoogleStatus } = useSelector(
    (state) => state.auth
  );
  const router = useRouter();
  const dispatch = useDispatch();

  console.log("continueWithGoogleStatus", continueWithGoogleStatus);

  const handleContinueWithGoogle = async () => {
    try {
      await dispatch(continueWithGoogle({ router }));
    } catch (error) {
      console.log("Failed:", error);
    }
  };

  const onFinish = (values) => {
    const { email, password } = values;
    dispatch(authSignInWithEmail({ router, email, password }));
  };

  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <LoginContainerStyled>
      <Image
        className="logo"
        src={"/assets/images/app-logo.png"}
        width={75}
        height={75}
        alt="logo"
      />
      <Title className="title">Login</Title>
      <Form
        className="form"
        name="signin"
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
        <Link className="forgot-password-link" href={"/forgot-password"}>Forgot password ?</Link>
        <Form.Item style={{marginTop: 20}}>
          <Button
            loading={authLoader}
            htmlType={"submit"}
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
        Don&apos;t have an acccount?{" "}
        <Link className="link" href={"/signup"}>
          Signup
        </Link>
      </Text>
    </LoginContainerStyled>
  );
};

export default Login;
