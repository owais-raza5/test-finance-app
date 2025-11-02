"use client";

import {
  Button,
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Space,
  Switch,
} from "antd";
import { EditAccountModalStyled } from "./styled";
import { ACCOUNT_COLORS, ACCOUNT_TYPES, CURRENCY } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import {
  addAccount,
  editAccount,
  EditOpenAddAccountModal,
  setOpenEditAccountModal,
} from "app/redux/features/account/accountSlice";
import { generateRandomID } from "@/utils/functions";
import { firebaseAuth } from "@/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useEffect } from "react";

const accountTypeIconStyles = {
  padding: "4px",
  backgroundColor: "#b8b8b8",
  borderRadius: "4px",
  display: "grid",
  placeItems: "center",
  color: "#fff",
};

const accountColorStyles = {
  padding: "4px 24px",
  width: "100%",
  borderRadius: "6px",
};

const EditAccountModal = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { selectedAccount, openEditAccountModal, editAccountLoader } =
    useSelector((state) => state.account);

  useEffect(() => {
    form.resetFields();
    form.setFieldsValue(selectedAccount);
  }, [selectedAccount]);

  const closeModal = () => {
    dispatch(setOpenEditAccountModal(false));
  };

  const onFinish = (values) => {
    const { accountName, labelColor, accountType, amount, currency, exclude } =
      values;
    console.log("values", values);
    dispatch(
      editAccount({
        accountId: selectedAccount?.accountId,
        accountName,
        labelColor,
        accountType,
        exclude,
        amount,
        currency,
      })
    );
    form.resetFields();
  };

  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <EditAccountModalStyled
      title="EDIT ACCOUNT"
      destroyOnClose
      footer={null}
      open={openEditAccountModal}
      onOk={closeModal}
      onCancel={closeModal}
    >
      <Divider />
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Name"
              name={"accountName"}
              rules={[{ required: true, message: "Account name is required" }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Color"
              name={"labelColor"}
              rules={[{ required: true, message: "Please select a color" }]}
            >
              <Select
                style={{
                  width: "100%",
                }}
                options={ACCOUNT_COLORS}
                optionRender={(option) => (
                  <Space>
                    <span
                      style={{
                        ...accountColorStyles,
                        backgroundColor: option.data.value,
                      }}
                    ></span>
                    {option.data.value}
                  </Space>
                )}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item
              label="Account type"
              name={"accountType"}
              rules={[{ required: true, message: "Account type is required" }]}
            >
              <Select
                style={{
                  width: "100%",
                }}
                options={ACCOUNT_TYPES}
                optionRender={(option) => (
                  <Space>
                    <span style={accountTypeIconStyles}>
                      {option.data.icon}
                    </span>
                    {option.data.label}
                  </Space>
                )}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Initial Amount"
              name={"amount"}
              rules={[
                { required: true, message: "Please enter initial amount" },
              ]}
            >
              <InputNumber
                type="number"
                min={1}
                style={{
                  width: "100%",
                }}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Currency"
              name={"currency"}
              initialValue={CURRENCY[0].value}
              rules={[{ required: true, message: "Currency is required" }]}
            >
              <Select options={CURRENCY} defaultValue={CURRENCY[0]} />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              label="Exclude from statistics"
              name={"exclude"}
              initialValue={false}
            >
              <Switch />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item>
          <Button
            type="primary"
            block
            htmlType="submit"
            loading={editAccountLoader}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </EditAccountModalStyled>
  );
};

export default EditAccountModal;
