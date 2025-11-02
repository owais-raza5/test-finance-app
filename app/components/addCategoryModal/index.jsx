"use client";

import { Button, Col, Divider, Form, Input, Row, Select, Space } from "antd";
import { AddCategoryModalStyled } from "./styled";
import { ACCOUNT_COLORS, ICONS_LIST } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addCategory, setOpenAddCategoryModal } from "app/redux/features/records/recordsSlice";
import { useAuthState } from "react-firebase-hooks/auth";
import { firebaseAuth } from "@/firebase";

const accountColorStyles = {
  padding: "4px 24px",
  width: "100%",
  borderRadius: "6px",
};

const AddCategoryModal = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [user] = useAuthState(firebaseAuth);
  const { userCategories, openAddCategoryModal, addCategoryLoader } =
    useSelector((state) => state.records);
  const closeModal = () => {
    dispatch(setOpenAddCategoryModal(false));
  };

  const onFinish = (values) => {
    console.log("values", values);
    const { label, color, icon } = values;
    const categories = [
      ...userCategories,
      {
        children: [],
        color,
        icon,
        label,
        value: label.replaceAll(" ", "-").toLowerCase(),
      },
    ];
    if (user && userCategories) {
      dispatch(
        addCategory({
          categories,
          uid: user?.uid,
        })
      );
      form.resetFields();
    }
  };

  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  return (
    <AddCategoryModalStyled
      title="ADD CATEGORY"
      footer={null}
      destroyOnClose
      open={openAddCategoryModal}
      onOk={closeModal}
      onCancel={closeModal}
    >
      <Divider />
      <Form
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              label="Name"
              name={"label"}
              rules={[{ required: true, message: "Name is required" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              label="Color"
              name={"color"}
              rules={[{ required: true, message: "Color is required" }]}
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
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              label="Icon"
              name={"icon"}
              rules={[{ required: true, message: "Icon is required" }]}
            >
              <Select
                style={{
                  width: "100%",
                }}
                options={ICONS_LIST}
                optionRender={(option) => {
                  const IconComponent = option.data.icon;
                  return (
                    <Space>
                      <IconComponent size={20} color="#000" />
                      {option.data.value}
                    </Space>
                  );
                }}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item>
              <Button
                type="primary"
                block
                htmlType="submit"
                loading={addCategoryLoader}
              >
                Submit
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </AddCategoryModalStyled>
  );
};

export default AddCategoryModal;
