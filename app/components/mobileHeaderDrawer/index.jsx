"use client";

import { Typography } from "antd";
import { MobileHeaderDrawerStyled } from "./styled";
import { useRouter } from "next/navigation";
import { PAGE_URLS } from "@/utils/constants";
const { Text } = Typography;

const MobileHeaderDrawer = ({ open, setOpen }) => {
  const router = useRouter();
  return (
    <MobileHeaderDrawerStyled onClose={() => setOpen(false)} open={open}>
      <div className="header-links">
        {PAGE_URLS.map(({ title, url }) => (
          <Text className="header-link" onClick={() => router.push(url)}>
            {title}
          </Text>
        ))}
      </div>
    </MobileHeaderDrawerStyled>
  );
};

export default MobileHeaderDrawer;
