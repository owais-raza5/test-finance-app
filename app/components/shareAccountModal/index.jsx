import React from "react";
import { ShareAccountModalStyled } from "./styled";
import { Button, Form, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  addSharedAccount,
  setOpenShareAccountModal,
} from "app/redux/features/account/accountSlice";

function ShareAccountModal() {
  const dispatch = useDispatch();
  const { allUsers } = useSelector((state) => state.auth);
  const { openShareAccountModal, selectedAccount, shareAccountLoader } =
    useSelector((state) => state.account);

  const closeModal = () => {
    dispatch(setOpenShareAccountModal(false));
  };

  const onFinish = ({ email }) => {
    // console.log("email", email);
    // console.log("selectedAccount", selectedAccount?.accountId);
    const userUid = allUsers.find((e) => e.email === email)?.uid;
    dispatch(
      addSharedAccount({ uid: userUid, accountId: selectedAccount?.accountId })
    );
    closeModal();
  };

  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <ShareAccountModalStyled
      title="SHARE ACCOUNT"
      destroyOnClose
      footer={null}
      open={openShareAccountModal}
      onOk={closeModal}
      onCancel={closeModal}
    >
      <Form
        layout="vertical"
        name="shareAccount"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item
          label="Enter email of the user you want to share your account with"
          name={"email"}
          required="true"
          rules={[
            {
              type: "email",
              message: `Please enter a valid email address`,
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value?.trim()) {
                  return Promise.reject(
                    new Error("Please enter their email address")
                  );
                }
                const checkIfEmailPresent = allUsers.find(
                  ({ email }) => email === value
                )?.email;

                if (checkIfEmailPresent) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("User does not exist"));
              },
            }),
          ]}
        >
          <Input placeholder="abc@xyz.com" />
        </Form.Item>
        <Form.Item>
          <Button
            loading={shareAccountLoader}
            type="primary"
            htmlType="submit"
            block
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </ShareAccountModalStyled>
  );
}

export default ShareAccountModal;
