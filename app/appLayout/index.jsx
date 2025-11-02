"use client";

import { Avatar, Button, Flex, Layout, Popover, Tag, Typography } from "antd";
import { PrivateLayoutStyled } from "./styled";
import Image from "next/image";
import { ChevronDown, LogOut, Menu, Plus, Settings, User } from "lucide-react";
import MobileHeaderDrawer from "../components/mobileHeaderDrawer";
import { useState } from "react";
import { PAGE_URLS } from "../utils/constants";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "app/redux/features/auth/authSlice";
import { setOpenAddRecordModal } from "app/redux/features/records/recordsSlice";

const { Header, Content } = Layout;
const { Text } = Typography;

const AppLayout = ({ children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { userData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const popoverContent = (
    <Flex vertical gap={1}>
      <Button
        type="text"
        icon={<Settings size={18} />}
        onClick={() => router.push("/settings")}
      >
        Settings
      </Button>
      <Button
        type="text"
        danger
        onClick={() => dispatch(logoutUser({ router }))}
        icon={<LogOut size={18} />}
      >
        Logout
      </Button>
    </Flex>
  );

  return (
    <PrivateLayoutStyled>
      <Layout>
        <Header
          style={{
            backgroundColor: "#fff",
            padding: "12px 24px",
            borderBottom: "1px solid #e5e9ed",
            height: "5.5rem",
          }}
        >
          <div className="header-inner-container">
            <Image
              className="logo"
              src={"/assets/images/app-logo.png"}
              width={42}
              height={42}
              alt="logo"
            />
            <div className="header-links">
              {PAGE_URLS.map(({ title, url }, index) => (
                <Text
                  key={index}
                  className="header-link"
                  onClick={() => router.push(url)}
                >
                  {title}
                </Text>
              ))}
            </div>
            <div className="header-options-left">
              <Tag
                className="add-record-tag"
                icon={<Plus size={16} />}
                color="#30d5c8"
                onClick={() => dispatch(setOpenAddRecordModal(true))}
              >
                Record
              </Tag>
              <Popover content={popoverContent}>
                <div className="profile">
                  <Avatar size={33} icon={<User size={18} />} />
                  <Text className="display-name">
                    {userData?.displayName || "User"}
                  </Text>
                  <ChevronDown size={14} />
                </div>
              </Popover>
              <Menu
                size={24}
                className="drawer-icon"
                onClick={() => setDrawerOpen(true)}
              />
            </div>
          </div>
        </Header>
        <Content
          style={{
            minHeight: "calc(100vh - 5.5rem)",
            background: "#0000000d",
          }}
        >
          {children}
        </Content>
      </Layout>
      <MobileHeaderDrawer open={drawerOpen} setOpen={setDrawerOpen} />
    </PrivateLayoutStyled>
  );
};

export default AppLayout;
