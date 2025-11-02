"use client";

import { Button, Col, Divider, Form, Input, Row, Select, Space } from "antd";
import { AddSubcategoryModalStyled } from "./styled";
import { ACCOUNT_COLORS, ICONS_LIST } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import {
  addCategory,
  addSubcategory,
  setOpenAddSubcategoryModal,
} from "app/redux/features/records/recordsSlice";
import { useAuthState } from "react-firebase-hooks/auth";
import { firebaseAuth } from "@/firebase";

const accountColorStyles = {
  padding: "4px 24px",
  width: "100%",
  borderRadius: "6px",
};

const AddSubcategoryModal = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [user] = useAuthState(firebaseAuth);
  const { userCategories, openAddSubcategoryModal, addSubcategoryLoader } =
    useSelector((state) => state.records);
  const closeModal = () => {
    dispatch(setOpenAddSubcategoryModal(false));
  };

  const onFinish = (values) => {
    console.log("values", values);
    const { label, category } = values;
    let categories = [...userCategories];
    let categoryIndex = categories.findIndex(({ value }) => value === category);
    let categoryData = categories.find(({ value }) => value === category);
    categories[categoryIndex] = {
      ...categoryData,
      children: [
        ...categoryData.children,
        { label, value: label.replaceAll(" ", "-").toLowerCase() },
      ],
    };

    if (user && userCategories) {
      dispatch(
        addSubcategory({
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
    <AddSubcategoryModalStyled
      title="ADD SUBCATEGORY"
      destroyOnClose
      footer={null}
      open={openAddSubcategoryModal}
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
              label="Category"
              name={"category"}
              rules={[{ required: true, message: "Category is required" }]}
            >
              <Select options={userCategories} />
            </Form.Item>
          </Col>
        </Row>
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
        <Row>
          <Col span={24}>
            <Form.Item>
              <Button
                type="primary"
                block
                htmlType="submit"
                loading={addSubcategoryLoader}
              >
                Submit
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </AddSubcategoryModalStyled>
  );
};

export default AddSubcategoryModal;
