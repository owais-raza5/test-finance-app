"use client";

import { Button, Col, Divider, Flex, Menu, Row, Typography } from "antd";
import {
  ContentDisplayArea,
  MenuSidebar,
  SettingsContainerStyled,
} from "./styled";
import { RECORD_CATEGORIES } from "@/utils/constants";
import { useState } from "react";
import RecordIcon from "@/components/recordIcon";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenAddCategoryModal,
  setOpenAddSubcategoryModal,
} from "app/redux/features/records/recordsSlice";
const { Title, Text } = Typography;

const Settings = () => {
  const dispatch = useDispatch();
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const { userCategories } = useSelector((state) => state.records);

  const findSubcategory = (category) => {
    const subcategoryFromCategory = userCategories.find(
      ({ value }) => value === category
    );
    if (subcategoryFromCategory) {
      setSelectedSubcategory(subcategoryFromCategory);
    }
  };

  const items = [
    {
      key: 1,
      label: "Categories",
    },
  ];
  return (
    <SettingsContainerStyled>
      <MenuSidebar>
        <Title className="sidebar-title">Settings</Title>
        <Divider className="divider" />
        <Menu items={items} />
      </MenuSidebar>
      <ContentDisplayArea>
        <Row>
          <Col span={24} className="header">
            <Title className="header-title">Categories</Title>
            <Flex
              className="btn-wrapper"
              justify="center"
              align="center"
              gap={10}
            >
              <Button
                type="primary"
                onClick={() => dispatch(setOpenAddCategoryModal(true))}
              >
                Add category
              </Button>
              <Button
                onClick={() => dispatch(setOpenAddSubcategoryModal(true))}
              >
                Add subcategory
              </Button>
            </Flex>
          </Col>
        </Row>
        <Row className="categories-row">
          <Col span={6} className="categories-list">
            {userCategories.map(({ label, value }) => (
              <Flex
                className="list-item"
                align="center"
                gap={8}
                onClick={() => findSubcategory(value)}
                style={
                  selectedSubcategory?.value === value && {
                    borderRight: "3.5px solid #30d5c8",
                  }
                }
              >
                <RecordIcon type={value} />
                <Text>{label}</Text>
              </Flex>
            ))}
          </Col>
          <Col span={18} className="subcategory-list">
            {selectedSubcategory?.children?.map(({ label, value }) => (
              <Text className="list-item">{label}</Text>
            ))}
          </Col>
        </Row>
      </ContentDisplayArea>
    </SettingsContainerStyled>
  );
};

export default Settings;
