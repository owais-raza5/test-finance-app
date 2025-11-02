"use client";

import {
  Button,
  Cascader,
  Col,
  DatePicker,
  Divider,
  Form,
  Input,
  InputNumber,
  Radio,
  Row,
  Select,
  Space,
  Upload,
} from "antd";
import {
  EditRecordModalStyled,
  LoaderImageUpload,
  UploadWrapper,
} from "./styled";
import { useDispatch, useSelector } from "react-redux";
import { AccountIcon } from "../accountIcon";
import { useEffect, useState } from "react";
import { CURRENCY, RECORD_CATEGORIES } from "@/utils/constants";
import dayjs from "dayjs";
import { firebaseAuth } from "@/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import {
  addFilesinfireStoreSlice,
  addRecord,
  editRecord,
  setOpenEditRecordModal,
} from "app/redux/features/records/recordsSlice";
import { generateRandomID } from "@/utils/functions";
import Image from "next/image";
const { TextArea } = Input;

const accountColorStyles = {
  padding: "2px 6px",
  borderRadius: "6px",
  display: "grid",
  placeItems: "center",
};

const EditRecordModal = () => {
  const { allAccounts } = useSelector((state) => state.account);
  const [selectedMode, setSelectedMode] = useState("Income");
  // const [fileList, setFileList] = useState([]);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [user] = useAuthState(firebaseAuth);
  const {
    openEditRecordModal,
    userCategories,
    selectedRecord,
    editRecordLoader,
  } = useSelector((state) => state.records);

  useEffect(() => {
    // if (selectedRecord && selectedRecord.images) {
    //   const imagefileList = selectedRecord.images.map((url, index) => ({
    //     uid: `rc-upload-${Date.now()}-${index}`,
    //     name: `image-${Date.now()}-${index}.png`,
    //     status: "done",
    //     url: url,
    //   }));

    //   setFileList(imagefileList);
    // }

    console.log("selectedRecord", selectedRecord);
    form.resetFields();
    form.setFieldsValue({
      ...selectedRecord,
      date: dayjs(selectedRecord?.date?.toDate()),
      amount: Math.abs(selectedRecord?.amount),
    });
    setSelectedMode(selectedRecord?.transactionType);
  }, [selectedRecord]);

  const accountOptions = allAccounts.map(
    ({ accountName, accountId, labelColor, accountType }) => ({
      label: (
        <Space>
          <span
            style={{
              ...accountColorStyles,
              backgroundColor: labelColor,
            }}
          >
            <AccountIcon type={accountType} size={18} color="#fff" />
          </span>
          {accountName}
        </Space>
      ),
      value: accountId,
      color: labelColor,
      accountType: accountType,
    })
  );

  // const handleChange = (info) => {
  //   console.log("info", info);
  //   let newFileList = [...info.fileList];

  //   // Read from response and show file link
  //   newFileList = newFileList.map((file) => {
  //     if (file.response) {
  //       file.url = file.response.url;
  //     }
  //     return file;
  //   });
  //   setFileList(newFileList);
  // };

  // const customIconRender = (file) => {
  //   if (file.status === "uploading") {
  //     return <LoaderImageUpload size={10} color="#a0a0a0" />;
  //   }
  //   if (file.status === "done") {
  //     return (
  //       <Image
  //         src="/assets/svgs/green-marks.svg"
  //         alt="done"
  //         width={18}
  //         height={18}
  //       />
  //     );
  //   }
  //   return null; // No icon displayed for other states
  // };

  // const props = {
  //   onChange: handleChange,
  //   multiple: true,

  //   onRemove: (file) => {
  //     const index = fileList.indexOf(file);
  //     const newFileList = fileList.slice();
  //     newFileList.splice(index, 1);
  //     setFileList(newFileList);
  //   },
  //   beforeUpload: (file) => {
  //     console.log(file.type);
  //     setFileList([...fileList, file]);
  //     return false;
  //   },
  //   progress: {
  //     strokeColor: {
  //       "0%": "#42B154",
  //       "100%": "#42B154",
  //     },
  //     strokeWidth: 6,
  //   },
  //   showUploadList: {
  //     showDownloadIcon: false,
  //     showRemoveIcon: true,
  //     removeIcon: (
  //       <Image
  //         src="/assets/svgs/cross-marks.svg"
  //         alt="done"
  //         width={12}
  //         height={12}
  //       />
  //     ),
  //   },
  //   iconRender: customIconRender,
  //   fileList,
  // };

  const onFinish = (values) => {
    console.log("values", values);
    const { accountId, amount, currency, category, date, payee, notes } =
      values;
    let recordData = {
      accountId: accountId.value || selectedRecord?.accountId,
      amount: selectedMode === "Income" ? amount : Number(`-${amount}`),
      currency,
      category,
      date: dayjs(date).toDate(),
      payee,
      notes,
      transactionType: selectedMode,
    };
    console.log("recordData", recordData);

    const formData = new FormData();

    // fileList.forEach((file) => {
    //   file.status = "done"; // Add status property to file
    //   formData.append("files[]", file);
    // });

    // if (fileList.length > 0) {
      dispatch(
        addFilesinfireStoreSlice({
          // fileList,
          // setFileList,
          recordData,
          recordId: selectedRecord?.recordId,
          type: "edit",
        })
      );
      form.resetFields();
      // setFileList([]);
    // } else {
    //   message.warning("No images uploaded");
    // }
  };

  const onFinishFailed = (error) => {
    console.log("Failed:", error);
  };

  const closeModal = () => {
    dispatch(setOpenEditRecordModal(false));
  };

  return (
    <EditRecordModalStyled
      title="Edit RECORD"
      destroyOnClose
      footer={null}
      open={openEditRecordModal}
      onOk={closeModal}
      onCancel={closeModal}
    >
      <Divider />
      <Row>
        <Col span={24} className="tab-container">
          <Radio.Group
            options={[
              { label: "Income", value: "Income" },
              { label: "Expense", value: "Expense" },
            ]}
            value={selectedMode}
            onChange={(e) => setSelectedMode(e.target.value)}
            optionType="button"
            buttonStyle="solid"
          />
        </Col>
      </Row>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Row>
          <Col span={24}>
            <Form.Item
              label="Account"
              name={"accountId"}
              rules={[{ required: true, message: "Account is required" }]}
            >
              <Select
                options={accountOptions}
                labelInValue
                optionLabelProp="label"
                dropdownRender={(menu) => <div>{menu}</div>}
                style={{ width: "100%" }}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Amount"
              name={"amount"}
              rules={[{ required: true, message: "Amount is required" }]}
            >
              <InputNumber
                addonBefore={selectedMode === "Income" ? "+" : "-"}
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
          <Col span={12}>
            <Form.Item
              label="Category"
              name={"category"}
              rules={[{ required: true, message: "Category is required" }]}
            >
              <Cascader
                options={userCategories}
                showSearch={{
                  filter: (inputValue, path) =>
                    path.some(
                      (option) =>
                        option.label
                          .toLowerCase()
                          .indexOf(inputValue.toLowerCase()) > -1
                    ),
                }}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Date & Time"
              name={"date"}
              rules={[{ required: true, message: "Date and Time is required" }]}
            >
              <DatePicker
                showTime
                style={{
                  width: "100%",
                }}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item label="Payee" initialValue={""} name={"payee"}>
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item label="Notes" initialValue={""} name={"notes"}>
              <TextArea rows={3} />
            </Form.Item>
          </Col>
        </Row>
        {/* <Row>
          <Col span={24}>
            <Form.Item className="upload" label="Upload images">
              <UploadWrapper>
                <div className="upload-container">
                  <Upload {...props}>
                    {fileList &&
                      Array.isArray(fileList) &&
                      fileList.length > 0 &&
                      fileList.length < 20 && (
                        <Button type="dashed">
                          Upload more files
                        </Button>
                      )}
                    {fileList &&
                      Array.isArray(fileList) &&
                      fileList.length === 0 && (
                        <>
                          <p className="upload-title-text">
                            Upload single or multiple files
                          </p>
                          <p className="upload-drag-icon">
                            <Image
                              src="/assets/images/upload.png"
                              width={75}
                              height={73}
                              alt="icon"
                            />
                          </p>
                          <div className="upload-hint-container">
                            <div className="upload-hint">.png, .jpg, .jpeg</div>
                            <div className="upload-hint">
                              select files a once
                            </div>
                          </div>
                        </>
                      )}
                  </Upload>
                </div>
              </UploadWrapper>
            </Form.Item>
          </Col>
        </Row> */}
        <Row>
          <Col span={24}>
            <Form.Item>
              <Button
                type="primary"
                loading={editRecordLoader}
                block
                htmlType="submit"
              >
                Submit
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </EditRecordModalStyled>
  );
};

export default EditRecordModal;
